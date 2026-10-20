import type { ReactNode } from "react";

// template.tsx remounts on every navigation, so the enter animation replays
// for each route change while keeping the layout (and nav) stable.
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
