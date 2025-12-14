interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export default function Modal({ open, onClose, title, children }: ModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50
      animate-fadeIn"
    >
      <div
        className="w-full max-w-lg p-6 rounded-3xl shadow-2xl
        bg-white/70 backdrop-blur-xl
        border border-orange-300/40
        animate-scaleIn space-y-5"
      >
        {/* Header */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">{title}</h2>

          <button
            onClick={onClose}
            className="text-gray-600 hover:text-orange-500 transition text-xl font-bold"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="text-gray-700">{children}</div>
      </div>
    </div>
  );
}
