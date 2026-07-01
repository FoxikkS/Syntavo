import { useIndicator } from "../hooks/useIndicator.js";

const TABS = [
  { key: "agent", icon: "⚙", label: "Агент" },
  { key: "text", icon: "✎", label: "Текст" },
];

export default function Sidebar({ active, onChange }) {
  const { indicatorRef, registerItem } = useIndicator(active, "y");

  return (
    <nav className="sidebar" role="tablist">
      <span className="tab__indicator" ref={indicatorRef}></span>
      {TABS.map((tab) => (
        <button
          key={tab.key}
          type="button"
          ref={registerItem(tab.key)}
          className={`tab${active === tab.key ? " is-active" : ""}`}
          role="tab"
          aria-selected={active === tab.key}
          onClick={() => onChange(tab.key)}
        >
          <span className="tab__icon">{tab.icon}</span>
          <span className="tab__label">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
