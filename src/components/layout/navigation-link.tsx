import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

type NavigationLinkProps = {
  href: string;
  label: string;
  className?: string;
  active?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  onPreview?: () => void;
  children?: ReactNode;
};

export function NavigationLink({ href, label, className = "", active = false, onClick, onPreview, children }: NavigationLinkProps) {
  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={className}
      data-menu-link=""
      href={href}
      onClick={onClick}
      onFocus={onPreview}
      onMouseEnter={onPreview}
    >
      {children ?? label}
    </Link>
  );
}
