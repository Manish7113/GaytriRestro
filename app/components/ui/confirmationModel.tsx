"use client";

import { motion } from "framer-motion";
import { X, Trash2 } from "lucide-react";

export default function DeleteConfirmModal({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/40 backdrop-blur-sm">
      {/* Modal Box */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="
          w-[420px]
          rounded-2xl
          p-7
          shadow-xl
          bg-white
          text-gray-800
        "
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-semibold text-gray-900">Delete Bill</h2>
          <button onClick={onClose}>
            <X className="w-5 h-5 text-gray-500 hover:text-gray-700" />
          </button>
        </div>

        {/* Message */}
        <p className="mt-2 text-[15px] text-gray-700 leading-relaxed">
          Are you sure you want to delete this bill? This process is permanent
          and cannot be undone. Please confirm your action.
        </p>

        {/* Buttons */}
        <div className="flex justify-end gap-4 mt-8">
          {/* Cancel */}
          <button
            onClick={onClose}
            className="
              px-5 py-2.5
              rounded-lg
              bg-gray-200
              text-gray-800
              hover:bg-gray-300
              transition
            "
          >
            Cancel
          </button>

          {/* Delete */}
          <button
            onClick={onConfirm}
            className="
              px-5 py-2.5
              rounded-lg
              bg-orange-500
              text-white
              flex items-center gap-2
              hover:bg-orange-600
              transition
            "
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      </motion.div>
    </div>
  );
}
