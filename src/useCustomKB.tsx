import { useEffect, useRef, useState } from "react";
import { listItemCss } from "../helper/btnStyle";
import CustomKeyboard from "./customkeyboard";
import { useMCtx } from "./useMachineBulk";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";

import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

function SortableItem({ id, children }: any) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    touchAction: "none", // ← IMPORTANT for mobile/tablet
    cursor: "grab", // ← You will FEEL the drag
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
}

export function useCustomKB() {
  const [isComposing, setIsComposing] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");

  const handleInputChange = (value: string) => {
    setSearch(value);
  };

  const handleInputFocus = () => {
    setShowKeyboard(true);
    inputRef.current?.blur();
  };

  return {
    handleInputChange,
    handleInputFocus,
    search,
    showKeyboard,
    isComposing,
    inputRef,
    setShowKeyboard,
    setIsComposing,
    setSearch,
  };
}

export function SearchInput({
  handleInputFocus,
  search,
  isComposing,
  setIsComposing,
  setSearch,
  placeholder,
  setShowKeyboard,
  showKeyboard,
  handleInputChange,
  toggle = () => {},
}: any) {
  return (
    <div>
      <input
        type="text"
        placeholder={placeholder}
        value={search}
        onFocus={handleInputFocus}
        onChange={(e) => {
          if (!isComposing) setSearch(e.target.value);
        }}
        onCompositionStart={() => setIsComposing(true)}
        onCompositionEnd={(e) => {
          setIsComposing(false);
          setSearch((e.target as HTMLInputElement).value);
        }}
        style={{
          width: "80%",
          padding: "6px 10px",
          marginBottom: "0.75rem",
          boxSizing: "border-box",
          border: "1px solid #555",
          borderRadius: "4px",
          fontSize: "0.9rem",
        }}
      />
      <button
        style={{
          width: "20%",
          padding: "6px 10px",
          marginBottom: "0.75rem",
          boxSizing: "border-box",
          border: "1px solid #555",
          borderRadius: "4px",
          fontSize: "0.9rem",
        }}
        onClick={toggle}
      >
        All
      </button>
      <CustomKeyboard
        defaultLayout="hiragana"
        isVisible={showKeyboard}
        onInputChange={handleInputChange}
        onClose={() => setShowKeyboard(false)}
      />
    </div>
  );
}

export function SearchOutput({
  array,
  search,
  sort,
  filter = ["employee_number", "worker_name", "furigana"],
  onclick,
}: {
  array: any[];
  search: string;
  sort: string;
  filter?: string[];
  onclick: (e: any) => void;
}) {
  const searchTerm = search.toLowerCase();
  const filteredWwkr = array
    .filter((item) =>
      filter.some((key) => {
        const value = item[key];
        return value !== "" && value !== null && value !== undefined;
      }),
    )
    .filter((item) =>
      filter.some((key) =>
        item[key]?.toString().toLowerCase().includes(searchTerm),
      ),
    )
    .sort((a, b) => a[sort]?.toString().localeCompare(b[sort]?.toString()));

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "10px",
        backgroundColor: "#f9f9f9",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {filteredWwkr.map((item, i) => (
        <div style={{ ...listItemCss }} key={i} onClick={() => onclick(item)}>
          {item[sort]}
        </div>
      ))}
    </div>
  );
}

export function SearchOutputM({ search }: any) {
  const {
    removeMachine,
    addMachine,
    selected,
    setSelected,
    filteredWwkr,
    getKey,
    sort,
    setSearch,
    defaultselected,
  } = useMCtx();

  useEffect(() => {
    setSearch(search);
  }, [search, setSearch]);
  useEffect(() => {
    if (defaultselected?.length > 0 && selected.length === 0) {
      setSelected(defaultselected);
    }
      // OPTIONAL: If you want to CLEAR selections when leaving the page:
    return () => setSelected([]); 
  }, [defaultselected, setSelected]); // Add defaultselected as a dependency

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
  );

  function handleDragEnd(event: any) {
    const { active, over } = event;
    if (!over) return;

    if (active.id !== over.id) {
      const oldIndex = selected.findIndex((i: any) => getKey(i) === active.id);
      const newIndex = selected.findIndex((i: any) => getKey(i) === over.id);

      setSelected((items: any[]) => arrayMove(items, oldIndex, newIndex));
    }
  }

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={selected.map((item: any) => getKey(item))}
          strategy={verticalListSortingStrategy}
        >
          <div
            style={{
              backgroundColor: "#eef5ff",
              borderRadius: "8px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "8px",
              padding: "8px",
            }}
          >
            {selected.map((item: any, index: any) => (
              <SortableItem key={getKey(item)} id={getKey(item)}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    border: "1px solid #ff0000",
                    borderRadius: "6px",
                    background: "white",
                    padding: "6px",
                  }}
                >
                  <div style={{ width: "24px", textAlign: "center" }}>
                    {index + 1}.
                  </div>

                  <div style={{ flex: 1 }}>{item[sort]}</div>

                  <button onClick={() => removeMachine(item)}>⌫</button>
                </div>
              </SortableItem>
            ))}
          </div>
        </SortableContext>
      </DndContext>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "6px",
          marginTop: "12px",
        }}
      >
        {filteredWwkr.map((item: any) => {
          const isSelected = selected.some(
            (s: any) => getKey(s) === getKey(item),
          );

          return (
            <div
              key={getKey(item)}
              onClick={() => addMachine(item)}
              style={{
                ...listItemCss,
                border: isSelected ? "2px solid blue" : "1px solid gray",
                backgroundColor: isSelected ? "#e6f0ff" : "white",
              }}
            >
              {item[sort]}
            </div>
          );
        })}
      </div>
    </div>
  );
}
