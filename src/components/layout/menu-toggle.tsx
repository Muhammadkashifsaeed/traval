import type { RefObject } from "react";

type MenuToggleProps = { open: boolean; onClick: () => void; buttonRef?: RefObject<HTMLButtonElement | null> };

export function MenuToggle({ open, onClick, buttonRef }: MenuToggleProps) {
  return (
    <button
      aria-controls="cinematic-menu"
      aria-expanded={open}
      aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      className="menu-toggle"
      onClick={onClick}
      ref={buttonRef}
      type="button"
    >
      <span className="menu-toggle-lines" aria-hidden="true"><span /><span /></span>
      <span className="menu-toggle-label">{open ? "Close" : "Menu"}</span>
    </button>
  );
}
