interface RadioGroupProps {
  label?: string;
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
}

export default function RadioGroup({
  label,
  options,
  value,
  onChange,
}: RadioGroupProps) {
  return (
    <div className="flex flex-col gap-2">
      {label && <p className="text-sm font-semibold text-gray-700">{label}</p>}

      <div className="flex items-center gap-6 flex-wrap">
        {options.map((opt) => (
          <label
            key={opt.value}
            className="flex items-center gap-3 cursor-pointer px-3 py-2
            rounded-xl bg-white/60 backdrop-blur-md border border-orange-200/40
            hover:bg-white/80 transition shadow-sm"
          >
            {/* Custom Styled Radio */}
            <input
              type="radio"
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              className="
                h-4 w-4 appearance-none rounded-full border border-orange-300
                checked:bg-orange-400 checked:border-orange-500
                transition-all
                focus:ring-2 focus:ring-orange-300
              "
            />

            <span className="text-sm text-gray-700">{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
