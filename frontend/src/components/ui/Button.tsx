import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";

type ButtonVariant = "forest" | "aqua" | "mint" | "black" | "outline" | "outline-dark";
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
  forest:
    "bg-forest text-white border border-forest hover:bg-forest-900 hover:border-forest-900 shadow-sm hover:shadow-brand focus-visible:ring-2 focus-visible:ring-teal",
  black:
    "bg-forest text-white border border-forest hover:bg-forest-900 hover:border-forest-900 shadow-sm hover:shadow-brand focus-visible:ring-2 focus-visible:ring-teal",
  aqua:
    "bg-aqua-pill text-forest-950 border border-aqua-pill hover:bg-[#7AF2E8] hover:border-[#7AF2E8] shadow-sm focus-visible:ring-2 focus-visible:ring-aqua",
  mint:
    "bg-aqua-pill text-forest-950 border border-aqua-pill hover:bg-[#7AF2E8] hover:border-[#7AF2E8] shadow-sm focus-visible:ring-2 focus-visible:ring-aqua",
  outline:
    "bg-white text-forest border-2 border-forest/20 hover:border-forest hover:bg-forest hover:text-white focus-visible:ring-2 focus-visible:ring-forest",
  "outline-dark":
    "bg-white/10 text-white border border-white/25 hover:border-aqua-pill hover:bg-aqua-pill hover:text-forest-950 focus-visible:ring-2 focus-visible:ring-aqua-pill",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-sm sm:text-[15px]",
};

export const Button: React.FC<ButtonProps> = ({
  variant = "forest",
  size = "md",
  arrow = "none",
  className = "",
  children,
  ...rest
}) => {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold tracking-tight transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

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
