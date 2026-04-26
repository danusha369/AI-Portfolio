import React from "react";

const baseStyles =
  "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 disabled:pointer-events-none disabled:opacity-50";

const variantStyles = {
  default: "bg-slate-900 text-white",
  outline: "border border-current bg-transparent",
};

export function Button({ className = "", variant = "default", type = "button", ...props }) {
  const resolvedVariant = variantStyles[variant] || variantStyles.default;
  return <button type={type} className={`${baseStyles} ${resolvedVariant} ${className}`.trim()} {...props} />;
}
