interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export default function Input({ label, className, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-sm font-medium text-gray-700">{label}</label>
      )}

      <input
        {...props}
        className={`px-4 py-2.5 rounded-xl w-full
          bg-white/70 backdrop-blur-sm
          border border-orange-300/40
          text-gray-700 shadow-sm
          focus:outline-none
          focus:ring-2 focus:ring-orange-300/60
          focus:border-orange-400
          placeholder:text-gray-400
          transition-all
          ${className}`}
      />
    </div>
  );
}
