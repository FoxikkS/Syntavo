import { useEffect, useState } from "react";
import { MODELS } from "../constants.js";

export default function ModelPickerModal({ open, currentModel, onSelect, onClose }) {
  const [custom, setCustom] = useState("");

  useEffect(() => {
    if (!open) return;
    setCustom("");

    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function selectAndClose(id) {
    onSelect(id);
    onClose();
  }

  return (
    <div
      className="overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modelModalTitle">
        <div className="modal__header">
          <h3 id="modelModalTitle">Выбор модели</h3>
          <button type="button" className="icon-btn" title="Закрыть" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal__body">
          <div className="model-list">
            {MODELS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`model-option${m.id === currentModel ? " is-selected" : ""}`}
                onClick={() => selectAndClose(m.id)}
              >
                <span className="model-option__name">{m.id}</span>
                <span className="model-option__desc">{m.desc}</span>
              </button>
            ))}
          </div>

          <div className="model-custom">
            <label htmlFor="customModelInput">Своя модель</label>
            <div className="input-with-action">
              <input
                id="customModelInput"
                type="text"
                placeholder="например: llama3.1:8b"
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
              />
              <button
                type="button"
                className="btn btn--primary btn--small"
                onClick={() => {
                  const value = custom.trim();
                  if (value) selectAndClose(value);
                }}
              >
                Выбрать
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
