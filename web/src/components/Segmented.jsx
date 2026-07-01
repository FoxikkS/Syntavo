import { useIndicator } from "../hooks/useIndicator.js";
import { AGENT_OPTIONS } from "../constants.js";

export default function Segmented({ value, onChange }) {
  const { indicatorRef, registerItem } = useIndicator(value, "x");

  return (
    <div className="segmented">
      <span className="segmented__indicator" ref={indicatorRef}></span>
      {AGENT_OPTIONS.map((opt) => (
        <button
          key={opt.key}
          type="button"
          ref={registerItem(opt.key)}
          className={`segmented__option${value === opt.key ? " is-active" : ""}`}
          onClick={() => onChange(opt.key)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
