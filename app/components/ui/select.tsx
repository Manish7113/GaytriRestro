interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  placeHolder?: string;
  options: { label: string; value: any }[];
}

export default function Select({
  label,
  options,
  placeHolder,
  className = "",
  ...props
}: SelectProps) {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-sm font-medium text-gray-700 drop-shadow-sm">
          {label}
        </label>
      )}

      <div
        className={`
          rounded-2xl
          backdrop-blur-2xl
          bg-white/30 
          
          /* 🔥 STRONG HIGHLIGHT SHADOW */
          shadow-[0_8px_25px_rgba(0,0,0,0.08),_0_0_25px_rgba(255,255,255,0.6)]
          
          /* 🩶 Soft border for glass edge */
          border border-white/50
          
          overflow-hidden
          transition-all
          duration-300
        `}
      >
        <select
          className={`
            w-full 
            px-4 
            py-2.5 
            rounded-2xl 
            bg-transparent 
            text-gray-800 
            outline-none 
            transition 
            
            /* Glow on focus */
            focus:ring-2 
            focus:ring-pink-200 
            focus:bg-white/40 

            ${className}
          `}
          {...props}
        >
          <option value="" disabled>
            {placeHolder ? placeHolder : label}
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value} className="text-gray-900">
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
