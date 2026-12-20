import { Action } from "@/components/Common";
export default function Missing() {
  return (
    <div className="wrap story">
      <span className="eyebrow">404</span>
      <div>
        <h1>Page not found</h1>
        <Action href="/" style="dark">
          Back to overview
        </Action>
      </div>
    </div>
  );
}
