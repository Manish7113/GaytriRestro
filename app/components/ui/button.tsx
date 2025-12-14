interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "glass" | "orange";
}

export default function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "px-5 py-2 rounded-xl font-semibold shadow hover:opacity-90 transition";

  const styles: Record<string, string> = {
    primary: "bg-orange-400 text-white",

    secondary:
      "bg-gray-200 text-gray-800 hover:bg-gray-300 border border-gray-300",

    danger: "bg-red-600 text-white hover:bg-red-700 border border-red-700/40",

    glass:
      "bg-white/20 text-gray-800 border border-white/30 hover:bg-white/30 backdrop-blur-xl",

    orange:
      "bg-gradient-to-br from-[#F47B20] via-[#f68d3a] to-[#f8a457] text-white border border-orange-300/40 hover:opacity-90",
  };

  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...props} />
  );
}
