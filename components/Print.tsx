"use client";
import { Arrow } from "./Common";
export default function Print() {
  return (
    <button className="action dark" onClick={() => window.print()}>
      Print or save PDF <Arrow direction="down" />
    </button>
  );
}
