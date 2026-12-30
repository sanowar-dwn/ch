import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";

type ButtonVariant = "mint" | "black" | "outline" | "outline-dark";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: "right" | "up-right" | "none";
  className?: string;
  children: React.ReactNode;
}

interface ButtonAsLink extends BaseProps {
  to: string;
  onClick?: () => void;
  type?: never;
  disabled?: never;
}

interface ButtonAsButton extends BaseProps {
  to?: undefined;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const variantStyles: Record<ButtonVariant, string> = {
  mint:
    "bg-mint text-black border border-mint hover:bg-black hover:text-mint hover:border-black focus-visible:ring-2 focus-visible:ring-black",
  black:
    "bg-black text-white border border-black hover:bg-ink-800 hover:border-ink-800 focus-visible:ring-2 focus-visible:ring-mint",
  outline:
    "bg-transparent text-black border border-black hover:bg-black hover:text-white focus-visible:ring-2 focus-visible:ring-black",
  "outline-dark":
    "bg-transparent text-white border border-white/30 hover:border-mint hover:text-mint focus-visible:ring-2 focus-visible:ring-mint",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs tracking-wide",
  md: "px-6 py-3.5 text-sm tracking-wide",
  lg: "px-7 py-4 text-sm tracking-wide",
};

export const Button: React.FC<ButtonProps> = ({
  variant = "black",
  size = "md",
  arrow = "none",
  className = "",
  children,
  ...rest
}) => {
  const classes = `group inline-flex items-center justify-center gap-2.5 font-display font-medium transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  const icon =
    arrow === "right" ? (
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    ) : arrow === "up-right" ? (
      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    ) : null;

  if ("to" in rest && rest.to !== undefined) {
    return (
      <Link to={rest.to} onClick={rest.onClick} className={classes}>
        <span>{children}</span>
        {icon}
      </Link>
    );
  }

  return (
    <button
      type={rest.type || "button"}
      onClick={rest.onClick}
      disabled={rest.disabled}
      className={classes}
    >
      <span>{children}</span>
      {icon}
    </button>
  );
};
