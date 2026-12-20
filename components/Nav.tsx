"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Arrow, Mark } from "./Common";

export function Nav({ links }: { links: string[][] }) {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const items = links.map(([path, title]) => (
    <Link
      prefetch={false}
      key={path}
      href={path}
      aria-current={pathname === path ? "page" : undefined}
    >
      {title}
    </Link>
  ));
  const brief = (
    <Link prefetch={false} className="briefLink" href="/brief">
      Research brief <Arrow direction="diagonal" />
    </Link>
  );
  function close() {
    if (menu.current) menu.current.open = false;
  }
  return (
    <header
      className={pathname === "/" ? "homeHead" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape" && menu.current?.open) {
          close();
          menu.current.querySelector("summary")?.focus();
        }
      }}
    >
      <div className="wrap mast">
        <Link prefetch={false} className="logo" onClick={close} href="/">
          <Mark />
          Poseidon’s Trident
        </Link>
        <nav className="wide" aria-label="Main">
          {items}
        </nav>
        {brief}
        <details ref={menu} className="compact" key={pathname}>
          <summary>
            Menu <span aria-hidden="true" />
          </summary>
          <nav aria-label="Main" onClick={close}>
            {items}
            <Link prefetch={false} href="/references">
              Sources
            </Link>
            {brief}
          </nav>
        </details>
      </div>
    </header>
  );
}
