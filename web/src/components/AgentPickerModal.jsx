import { useEffect } from "react";
import { AGENT_OPTIONS } from "../constants.js";
import { spawnRipple } from "../lib/ripple.js";
import { STRINGS } from "../strings.js";

const t = STRINGS.agentPicker;

export default function AgentPickerModal({ open, currentAgent, onSelect, onClose }) {
  useEffect(() => {
    if (!open) return;

    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function selectAndClose(key) {
    onSelect(key);
    onClose();
  }

  return (
    <div
      className="overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="agentModalTitle">
        <div className="modal__header">
          <h3 id="agentModalTitle">{t.title}</h3>
          <button
            type="button"
            className="icon-btn ripple-surface"
            title={t.close}
            onMouseDown={spawnRipple}
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="modal__body">
          <div className="model-list">
            {AGENT_OPTIONS.map((a, i) => (
              <button
                key={a.key}
                type="button"
                style={{ animationDelay: `${i * 35}ms` }}
                className={`model-option ripple-surface${a.key === currentAgent ? " is-selected" : ""}`}
                onMouseDown={spawnRipple}
                onClick={() => selectAndClose(a.key)}
              >
                <span className="model-option__name">{a.label}</span>
                <span className="model-option__desc">{a.desc}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
