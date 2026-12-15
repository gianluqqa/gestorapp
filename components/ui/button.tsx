import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger";
}

export function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  const baseStyles =
    "px-4 py-2 rounded-sm text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1";
  const variants = {
    primary:
      "bg-yellow-100 text-black hover:bg-yellow-200 focus:ring-yellow-200",
    secondary:
      "bg-neutral-100 text-black hover:bg-neutral-200 focus:ring-neutral-300",
    outline:
      "border border-neutral-300 text-neutral-800 hover:bg-neutral-50 focus:ring-neutral-300",
    danger:
      "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
