import type { RefObject } from "react";
import { MenuToggle } from "@/components/layout/menu-toggle";

type MobileNavigationProps = { open: boolean; onToggle: () => void; buttonRef: RefObject<HTMLButtonElement | null> };

export function MobileNavigation({ open, onToggle, buttonRef }: MobileNavigationProps) {
  return <div className="mobile-navigation"><MenuToggle buttonRef={buttonRef} open={open} onClick={onToggle} /></div>;
}
