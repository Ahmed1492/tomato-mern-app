import { useEffect } from "react";

// Keyboard and focus behaviour for a popup: Escape closes it, Tab stays inside,
// the page behind does not scroll, and focus returns to where it was.
export const useDialog = (dialogRef, initialFocusRef, onClose) => {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll("button:not(:disabled), input:not(:disabled), a[href]");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [dialogRef, onClose]);

  useEffect(() => {
    const opener = document.activeElement;
    document.body.style.overflow = "hidden";
    initialFocusRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = "";
      opener?.focus?.({ preventScroll: true });
    };
  }, [initialFocusRef]);
};
