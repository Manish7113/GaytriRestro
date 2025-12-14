interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export default function Checkbox({
  label,
  className = "",
  ...props
}: CheckboxProps) {
  return (
    <label className="flex items-center gap-3 cursor-pointer select-none">
      <input
        type="checkbox"
        {...props}
        className={`h-5 w-5 rounded-md border-2 border-orange-400 text-orange-500 
        focus:ring-orange-300 focus:ring-offset-0 focus:outline-none 
        cursor-pointer transition checked:bg-orange-400 checked:border-orange-400 ${className}`}
      />

      <span className="text-sm text-gray-700">{label}</span>
    </label>
  );
}
