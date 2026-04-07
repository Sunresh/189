import React, { useEffect, useRef, type CSSProperties } from "react";
import { createPortal } from "react-dom";

interface ViewModalProps {
  title: React.ReactNode;
  body: React.ReactNode;
  footer?: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
  closeOnOverlayClick?: boolean;
}

/* ---------------- GLOBAL MODAL MANAGER ---------------- */

let openModalCount = 0;

const lockBodyScroll = () => {
  if (openModalCount === 0) {
    document.body.style.overflow = "hidden";
  }
  openModalCount++;
};

const unlockBodyScroll = () => {
  openModalCount = Math.max(0, openModalCount - 1);
  if (openModalCount === 0) {
    document.body.style.overflow = "";
  }
};

const overlayStyles: CSSProperties = {
  position: "fixed",
  inset: 0,
  zIndex: 9999, // higher for stacking
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "rgba(0, 0, 0, 0.6)",
  backdropFilter: "blur(4px)",
};

const modalStyles: CSSProperties = {
  position: "relative",
  minWidth: "90vw",
  width: "90vw",
  maxWidth: "90vw",
  backgroundColor: "#ffffff",
  borderRadius: "1rem",
  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
  minHeight: "90dvh",
  maxHeight: "90dvh",
  height: "90dvh",
  display: "flex",
  flexDirection: "column",
};

const headerStyles: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "1rem",
  borderBottom: "1px solid #0055ff",
  background: "#a4e0b2",
};

const titleStyles: CSSProperties = {
  fontSize: "1.125rem",
  fontWeight: 600,
  color: "#431c1c",
};

const closeButtonStyles: CSSProperties = {
  padding: "1.0rem 3.5rem",
  borderRadius: "0.5rem",
  background: "#ff0000",
  border: "none",
  cursor: "pointer",
  color: "#ffffff",
};

const bodyStyles: CSSProperties = {
  padding: "1rem 1.5rem",
  overflowY: "auto",
  flex: 1,
};

const footerStyles: CSSProperties = {
  padding: "1rem 1.5rem",
  borderTop: "1px solid #e5e7eb",
  backgroundColor: "#f9fafb",
};

/* Inject keyframes once */
const injectStyles = () => {
  if (document.getElementById("modal-styles")) return;

  const styleSheet = document.createElement("style");
  styleSheet.id = "modal-styles";
  styleSheet.textContent = `
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes zoomIn {
        from { opacity: 0; transform: scale(0.95); }
        to { opacity: 1; transform: scale(1); }
      }
    `;
  document.head.appendChild(styleSheet);
};

export function ViewModal({
  title,
  body,
  footer,
  isOpen,
  onClose,
  closeOnOverlayClick = true,
}: ViewModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    injectStyles();
  }, []);

  /* ----------- FIXED GLOBAL BODY LOCK ----------- */

  useEffect(() => {
    if (isOpen) {
      lockBodyScroll();
    }

    return () => {
      if (isOpen) {
        unlockBodyScroll();
      }
    };
  }, [isOpen]);

  /* --------------------------------------------- */

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
      return () => window.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen, onClose]);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!closeOnOverlayClick) return;
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div ref={overlayRef} onClick={handleOverlayClick} style={overlayStyles}>
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        style={{ ...modalStyles }}
      >
        <div style={headerStyles}>
          <div style={titleStyles}>{title}</div>
          <button
            onClick={onClose}
            style={closeButtonStyles}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div style={bodyStyles}>{body}</div>

        {footer && <div style={footerStyles}>{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}

/* ---------------- HOOK ---------------- */

export function useModal(initialState = false) {
  const [isOpen, setIsOpen] = React.useState(initialState);

  return {
    isOpen,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
    toggle: () => setIsOpen((prev) => !prev),
  };
}
