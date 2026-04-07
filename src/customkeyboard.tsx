import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  UI,
  japaneseVarieties,
  kanjiVarieties,
  getKanjiForHiragana,
} from "./dictionary";
import { loadPosition, savePosition } from "../npmlib/index";

interface CustomKeyboardProps {
  initialValue?: string;
  isVisible: boolean;
  onInputChange: (value: string) => void;
  onClose?: () => void;
  defaultLayout?: KeyboardLayout;
}

type KeyboardLayout = "letters" | "numbers" | "hiragana";

const CustomKeyboard: React.FC<CustomKeyboardProps> = ({
  initialValue = "",
  defaultLayout,
  isVisible,
  onInputChange,
  onClose,
}) => {
  const [currentLayout, setCurrentLayout] = useState<KeyboardLayout>(
    defaultLayout ?? "letters",
  );
  const [showVariationsModal, setShowVariationsModal] = useState(false);
  const [selectedChar, setSelectedChar] = useState("");
  const [currentInput, setCurrentInput] = useState(initialValue);
  const [variations, setVariations] = useState<{
    kana: string[];
    kanji: string[];
  }>({ kana: [], kanji: [] });

  const [position, setPosition] = useState({ x: 100, y: 100 });
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (isVisible) {
      setCurrentInput(initialValue ?? "");
    }
  }, [isVisible]);
  // const [keyboardSize, setKeyboardSize] = useState({ width: 0, height: 0 });
  const keyboardRef = useRef<HTMLDivElement>(null);
  const isMounted = useRef(true);
  const saveTimeoutRef = useRef<any | null>(null);

  // Load saved position once on mount
  useEffect(() => {
    isMounted.current = true;

    loadPosition().then((saved) => {
      if (!isMounted.current) return;
      if (saved) {
        setPosition(saved);
      } else {
        // fallback - center roughly (will be corrected after first render)
        if (typeof window !== "undefined") {
          setPosition({
            x: window.innerWidth / 2 - 400,
            y: window.innerHeight / 2 - 200,
          });
        }
      }
    });

    return () => {
      isMounted.current = false;
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    };
  }, []);

  // Measure real size after render
  useEffect(() => {
    if (!keyboardRef.current || !isVisible) return;

    const updateSize = () => {
      if (keyboardRef.current) {
        // const rect = keyboardRef.current.getBoundingClientRect();
        // setKeyboardSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    // Also update after short delay (fonts, layout shifts)
    const timer = setTimeout(updateSize, 300);
    return () => clearTimeout(timer);
  }, [isVisible, currentLayout]);

  // Throttled save during long drag
  const throttledSavePosition = useCallback((x: number, y: number) => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);

    saveTimeoutRef.current = setTimeout(() => {
      savePosition(x, y).catch(console.error);
    }, 800);
  }, []);

  // Drag handlers
  const startDrag = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      setDragging(true);
      setOffset({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      });
    },
    [position],
  );

  const onDrag = useCallback(
    (e: MouseEvent) => {
      if (!dragging) return;
      e.preventDefault();

      const newPos = {
        x: e.clientX - offset.x,
        y: e.clientY - offset.y,
      };

      setPosition(newPos);
      throttledSavePosition(newPos.x, newPos.y);
    },
    [dragging, offset, throttledSavePosition],
  );

  const stopDrag = useCallback(() => {
    if (!dragging) return;
    setDragging(false);
    // Final save - most important one
    savePosition(position.x, position.y).catch(console.error);
  }, [dragging, position]);

  // Global mouse events
  useEffect(() => {
    if (!dragging) return;

    window.addEventListener("mousemove", onDrag);
    window.addEventListener("mouseup", stopDrag);
    window.addEventListener("mouseleave", stopDrag); // important for sudden tab switch

    return () => {
      window.removeEventListener("mousemove", onDrag);
      window.removeEventListener("mouseup", stopDrag);
      window.removeEventListener("mouseleave", stopDrag);
    };
  }, [dragging, onDrag, stopDrag]);

  // Prevent position reset on window resize
  // (only center on first load when there's no saved position)

  const handleKeyPress = (key: string) => {
    if (key === "Backspace" || key === "⌫") {
      const newValue = currentInput.slice(0, -1);
      setCurrentInput(newValue);
      onInputChange(newValue);
    } else if (key === "Clear" || key === "🗑") {
      setCurrentInput("");
      onInputChange("");
    } else if (key === "Space" || key === " ") {
      const newValue = currentInput + " ";
      setCurrentInput(newValue);
      onInputChange(newValue);
    } else if (currentLayout === "hiragana") {
      const kanaVariations = japaneseVarieties[key] || [key];
      const kanjiOptions = getKanjiForHiragana(key);
      if (kanaVariations.length > 1 || kanjiOptions.length > 0) {
        setSelectedChar(key);
        setVariations({ kana: kanaVariations, kanji: kanjiOptions });
        setShowVariationsModal(true);
      } else {
        const newValue = currentInput + key;
        setCurrentInput(newValue);
        onInputChange(newValue);
      }
    } else {
      const newValue = currentInput + key;
      setCurrentInput(newValue);
      onInputChange(newValue);
    }
  };

  const handleVariationSelect = (variation: string) => {
    const newValue = currentInput + variation;
    setCurrentInput(newValue);
    onInputChange(newValue);
    setShowVariationsModal(false);
    setVariations({ kana: [], kanji: [] });
    setSelectedChar("");
  };

  const toggleLayout = (layout: KeyboardLayout) => {
    setCurrentLayout(layout);
  };

  if (!isVisible) return null;

  return (
    <div
      ref={keyboardRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        transform: `translate(${position.x}px, ${position.y}px)`,
        background: "#f5f5f5",
        border: "1px solid #ddd",
        borderRadius: "12px",
        overflow: "hidden",
        zIndex: 999999,
        boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        maxWidth: "90vw",
        maxHeight: "80vh",
        userSelect: "none",
      }}
    >
      {/* Drag handle */}
      <div
        onMouseDown={startDrag}
        style={{
          position: "absolute",
          top: "8px",
          left: "8px",
          cursor: dragging ? "grabbing" : "grab",
          fontSize: "20px",
          padding: "4px 12px",
          background: dragging ? "#ccc" : "#ddd",
          borderRadius: "6px",
          zIndex: 10,
        }}
      >
        ☰
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        style={{
          position: "absolute",
          top: "8px",
          right: "8px",
          background: "transparent",
          border: "none",
          fontSize: "24px",
          cursor: "pointer",
          color: "#666",
          padding: "4px",
          borderRadius: "50%",
          zIndex: 10,
        }}
        aria-label="Close keyboard"
      >
        ✕
      </button>

      <div
        style={{
          background: "white",
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "12px",
          margin: "48px 20px 16px",
          fontSize: "18px",
          minHeight: "48px",
          textAlign: "center",
          wordBreak: "break-all",
        }}
      >
        {currentInput || " "}
      </div>

      {/* Layout switcher */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          margin: "0 20px 16px",
        }}
      >
        {(["letters", "numbers", "hiragana"] as const).map((layout) => (
          <button
            key={layout}
            onClick={() => toggleLayout(layout)}
            style={{
              padding: "8px 20px",
              borderRadius: "20px",
              border: "none",
              backgroundColor: currentLayout === layout ? "#007bff" : "#e0e0e0",
              color: currentLayout === layout ? "white" : "#333",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            {layout === "letters" ? "ABC" : layout === "numbers" ? "123" : "あ"}
          </button>
        ))}
      </div>

      {/* Keyboard grid - unchanged logic */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(8, 1fr)",
          gap: "8px",
          maxWidth: "800px",
          margin: "0 auto 24px",
          padding: "0 20px",
        }}
      >
        {UI[currentLayout].map((row, rowIndex) =>
          row.map((key, keyIndex) => {
            const isSpecial =
              key === "Clear" || key === "Backspace" || key === "Space";
            const hasVariations =
              currentLayout === "hiragana" &&
              (japaneseVarieties[key]?.length > 1 ||
                kanjiVarieties[key]?.length > 0);

            return (
              <button
                key={`${rowIndex}-${keyIndex}`}
                onClick={() => handleKeyPress(key)}
                style={{
                  padding: isSpecial ? "12px 4px" : "12px 8px",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  backgroundColor: isSpecial
                    ? key === "Space"
                      ? "#28a745"
                      : "#ffc107"
                    : "#ffffff",
                  color: isSpecial
                    ? key === "Space"
                      ? "white"
                      : "#000"
                    : "#333",
                  cursor: "pointer",
                  fontSize: key.length > 1 ? "14px" : "18px",
                  fontWeight: "bold",
                  gridColumn: key === "Space" ? "span 4" : "span 1",
                  position: "relative",
                }}
              >
                {key === "Space" ? "␣" : key}
                {hasVariations && (
                  <span
                    style={{
                      position: "absolute",
                      top: "4px",
                      right: "4px",
                      fontSize: "10px",
                      color: "#888",
                    }}
                  >
                    ▼
                  </span>
                )}
              </button>
            );
          }),
        )}
      </div>

      {/* Variations Modal */}
      {showVariationsModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2000000,
          }}
          onClick={() => setShowVariationsModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "24px",
              maxWidth: "90%",
              maxHeight: "80vh",
              overflowY: "auto",
              boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
            }}
          >
            <h3 style={{ margin: "0 0 16px", textAlign: "center" }}>
              Select variation for "{selectedChar}"
            </h3>

            {variations.kana.length > 0 && (
              <>
                <h4 style={{ margin: "0 0 12px", color: "#555" }}>Kana</h4>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(5, 1fr)",
                    gap: "12px",
                    marginBottom: "24px",
                  }}
                >
                  {variations.kana.map((v, i) => (
                    <button
                      key={i}
                      onClick={() => handleVariationSelect(v)}
                      style={{
                        padding: "16px",
                        border: "2px solid #007bff",
                        borderRadius: "8px",
                        background: "#f8f9fa",
                        fontSize: "24px",
                        cursor: "pointer",
                      }}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </>
            )}

            {variations.kanji.length > 0 && (
              <>
                <h4 style={{ margin: "0 0 12px", color: "#555" }}>Kanji</h4>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(5, 1fr)",
                    gap: "12px",
                    marginBottom: "24px",
                  }}
                >
                  {variations.kanji.map((v, i) => (
                    <button
                      key={i}
                      onClick={() => handleVariationSelect(v)}
                      style={{
                        padding: "16px",
                        border: "2px solid #28a745",
                        borderRadius: "8px",
                        background: "#f8f9fa",
                        fontSize: "24px",
                        cursor: "pointer",
                      }}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </>
            )}

            <button
              onClick={() => setShowVariationsModal(false)}
              style={{
                width: "100%",
                padding: "12px",
                background: "#6c757d",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomKeyboard;
