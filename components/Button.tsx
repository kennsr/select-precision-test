// Button - Reusable button component with single responsibility
type ButtonProps = {
  onClick: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

const Button = ({
  onClick,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) => {
  const baseStyles =
    "w-full font-normal text-sm py-[11px] transition-colors shrink-0";
  const variantStyles =
    variant === "primary"
      ? "bg-yellow-400 hover:bg-yellow-500 text-gray-800 rounded-sm"
      : "";

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
