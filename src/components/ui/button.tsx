import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const Button: React.FC<ButtonProps> = ({
  className,
  variant = "primary",
  ...props
}) => {
  const baseStyles = "px-4 py-2 font-medium rounded-xl transition-all";

  const variantStyles: Record<Variant, React.CSSProperties> = {
    primary: {
      background: "linear-gradient(90deg, #00A79D 0%, #069B6C 100%)",
      color: "#fff",
    },
    secondary: {},
    outline: {},
  };

  return (
    <button
      className={cn(baseStyles, className)}
      style={variantStyles[variant]}
      {...props}
    />
  );
};

export default Button;
