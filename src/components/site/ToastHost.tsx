"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useToast } from "@/components/providers/StoreProvider";

export default function ToastHost() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex flex-col items-center gap-2 px-4">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-auto flex max-w-sm items-center gap-3 rounded-md px-5 py-3 text-xs uppercase tracking-[0.18em] shadow-boutique ${
              toast.tone === "error" ? "bg-espresso text-cream" : "bg-chocolate text-cream"
            }`}
          >
            {toast.tone === "error" ? (
              <X className="h-3.5 w-3.5 shrink-0 text-blush" strokeWidth={2} />
            ) : (
              <Check className="h-3.5 w-3.5 shrink-0 text-blush" strokeWidth={2} />
            )}
            <span className="leading-relaxed">{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
