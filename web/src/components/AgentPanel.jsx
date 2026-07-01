import { useState } from "react";
import { spawnRipple } from "../lib/ripple.js";
import { STRINGS } from "../strings.js";

const t = STRINGS.agentPanel;

export default function AgentPanel({ hidden, apiKey, setApiKey, model, onOpenModelPicker }) {
  const [showKey, setShowKey] = useState(false);

  return (
    <section className="tabpanel" role="tabpanel" hidden={hidden}>
      <p className="tabpanel__intro">{t.intro}</p>

      <div className="field">
        <label htmlFor="apiKey">{t.apiKeyLabel}</label>
        <div className="input-with-action">
          <input
            id="apiKey"
            type={showKey ? "text" : "password"}
            placeholder={t.apiKeyPlaceholder}
            autoComplete="off"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
          />
          <button
            type="button"
            className="icon-btn ripple-surface"
            title={t.toggleKeyTitle}
            onMouseDown={spawnRipple}
            onClick={() => setShowKey((v) => !v)}
          >
            👁
          </button>
        </div>
        <span className="field__hint">{t.apiKeyHint}</span>
      </div>

      <div className="field">
        <label>{t.modelLabel}</label>
        <button
          type="button"
          className="model-picker ripple-surface"
          onMouseDown={spawnRipple}
          onClick={onOpenModelPicker}
        >
          <span>{model || t.modelPlaceholder}</span>
          <span className="model-picker__chevron">▾</span>
        </button>
        <span className="field__hint">{t.modelHint}</span>
      </div>
    </section>
  );
}
