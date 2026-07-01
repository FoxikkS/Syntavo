import { useEffect } from "react";
import { spawnRipple } from "../lib/ripple.js";
import { STRINGS } from "../strings.js";

const t = STRINGS.confirmReplace;

export default function ConfirmReplaceModal({ open, onConfirm, onDecline, onDismiss }) {
  useEffect(() => {
    if (!open) return;

    function onKeyDown(e) {
      if (e.key === "Escape") onDismiss();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onDismiss]);

  if (!open) return null;

  return (
    <div
      className="overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onDismiss();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="confirmReplaceTitle">
        <div className="modal__header">
          <h3 id="confirmReplaceTitle">{t.title}</h3>
        </div>

        <div className="modal__body">
          <p className="tabpanel__intro">{t.body}</p>

          <div className="workspace__actions">
            <button
              type="button"
              className="btn btn--primary ripple-surface"
              onMouseDown={spawnRipple}
              onClick={onConfirm}
            >
              {t.yes}
            </button>
            <button
              type="button"
              className="btn btn--ghost ripple-surface"
              onMouseDown={spawnRipple}
              onClick={onDecline}
            >
              {t.no}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
