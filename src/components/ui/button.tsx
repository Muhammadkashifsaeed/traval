import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type ButtonStyle = "primary" | "quiet";
type ButtonClassProps = { variant?: ButtonStyle; className?: string };

const variants: Record<ButtonStyle, string> = {
  primary: "bg-champagne text-ink hover:bg-ivory",
  quiet: "border border-ivory/35 text-ivory hover:border-champagne hover:text-champagne",
};

export function Button({ variant = "primary", className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & ButtonClassProps) {
  return <button type="button" className={`inline-flex min-h-12 items-center justify-center rounded-sm px-6 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne ${variants[variant]} ${className}`} {...props} />;
}

export function ButtonLink({ variant = "primary", className = "", ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & ButtonClassProps) {
  return <a className={`inline-flex min-h-12 items-center justify-center rounded-sm px-6 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne ${variants[variant]} ${className}`} {...props} />;
}
