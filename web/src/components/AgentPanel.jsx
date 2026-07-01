import { useState } from "react";
import Segmented from "./Segmented.jsx";
import { AGENT_HINTS } from "../constants.js";

export default function AgentPanel({ hidden, apiKey, setApiKey, model, agent, setAgent, onOpenModelPicker }) {
  const [showKey, setShowKey] = useState(false);

  return (
    <section className="tabpanel" role="tabpanel" hidden={hidden}>
      <div className="field">
        <label htmlFor="apiKey">API ключ</label>
        <div className="input-with-action">
          <input
            id="apiKey"
            type={showKey ? "text" : "password"}
            placeholder="Вставьте ваш API ключ"
            autoComplete="off"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
          />
          <button
            type="button"
            className="icon-btn"
            title="Показать/скрыть ключ"
            onClick={() => setShowKey((v) => !v)}
          >
            👁
          </button>
        </div>
        <span className="field__hint">Хранится только локально, в этом браузере</span>
      </div>

      <div className="field">
        <label>Модель</label>
        <button type="button" className="model-picker" onClick={onOpenModelPicker}>
          <span>{model || "Выбрать модель"}</span>
          <span className="model-picker__chevron">▾</span>
        </button>
      </div>

      <div className="field">
        <label>Режим агента</label>
        <Segmented value={agent} onChange={setAgent} />
        <span className="field__hint">{AGENT_HINTS[agent]}</span>
      </div>
    </section>
  );
}
