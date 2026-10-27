import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { X } from "lucide-react";

// Bottom sheet on phones (swipe down to close), centered dialog on desktop
export default function Sheet({ open, onClose, title, label, children }) {
  // Swipe-to-close only starts from the handle/header, so scrolling inside never fights it
  const drag = useDragControls();
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center md:items-center md:p-6">
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={typeof title === "string" ? title : label}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
            drag="y"
            dragControls={drag}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => info.offset.y > 100 && onClose()}
            className="relative max-h-[88vh] w-full overflow-y-auto rounded-t-3xl border border-line bg-surface p-5 pb-safe md:max-w-lg md:rounded-3xl"
          >
            <div onPointerDown={(e) => drag.start(e)} className="touch-none">
              <span className="mx-auto mb-4 block h-1.5 w-12 rounded-full bg-white/20 md:hidden" />
            </div>
            <div onPointerDown={(e) => e.target.closest("button") || drag.start(e)} className="mb-4 flex items-center justify-between gap-3">
              {typeof title === "string" ? (title ? <h2 className="font-display text-xl font-bold">{title}</h2> : <span />) : title}
              <button onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-surface-2"><X size={17} /></button>
            </div>
            <div className="pb-4">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
