import { useRef, useState } from "react";
import { redact } from "../api.js";
import { spawnRipple } from "../lib/ripple.js";
import { highlightDiff } from "../lib/highlightDiff.jsx";
import { travelBlob } from "../lib/travelBlob.js";
import AgentPickerModal from "./AgentPickerModal.jsx";
import ConfirmReplaceModal from "./ConfirmReplaceModal.jsx";
import { AGENT_OPTIONS } from "../constants.js";
import { STRINGS } from "../strings.js";

const t = STRINGS.textPanel;
const AGENT_LABELS = Object.fromEntries(AGENT_OPTIONS.map((a) => [a.key, a.label]));

export default function TextPanel({ hidden, apiKey, model, agent, setAgent }) {
  const [text, setText] = useState("");
  const [output, setOutput] = useState("");
  const [submittedText, setSubmittedText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [resultKey, setResultKey] = useState(0);
  const [agentPickerOpen, setAgentPickerOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [textPulse, setTextPulse] = useState(false);

  const textareaRef = useRef(null);
  const outputBoxRef = useRef(null);

  async function runGenerate(sourceText) {
    setLoading(true);
    try {
      const answer = await redact({ text: sourceText, apiKey, model, agent });
      setOutput(answer);
      setSubmittedText(sourceText);
      setResultKey((k) => k + 1);
    } catch (err) {
      setError(err.message || t.errorNetwork);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmitClick() {
    setError("");

    const trimmed = text.trim();
    if (!trimmed) return setError(t.errorEmptyText);
    if (!apiKey) return setError(t.errorNoApiKey);
    if (!model) return setError(t.errorNoModel);

    if (output) {
      setConfirmOpen(true);
      return;
    }

    runGenerate(trimmed);
  }

  function handleConfirmYes() {
    setConfirmOpen(false);
    const previousOutput = output;

    travelBlob(outputBoxRef.current, textareaRef.current, () => {
      setText(previousOutput);
      setOutput("");
      setTextPulse(true);
      runGenerate(previousOutput);
    });
  }

  function handleConfirmNo() {
    setConfirmOpen(false);
    runGenerate(text.trim());
  }

  function handleConfirmDismiss() {
    setConfirmOpen(false);
  }

  function handleClear() {
    setText("");
    setOutput("");
    setSubmittedText("");
    setError("");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  return (
    <>
      <section className="tabpanel tabpanel--split" role="tabpanel" hidden={hidden}>
        <div className="split split--left">
          <div className="field field--compact">
            <label>{t.agentLabel}</label>
            <button
              type="button"
              className="model-picker ripple-surface"
              onMouseDown={spawnRipple}
              onClick={() => setAgentPickerOpen(true)}
            >
              <span>{AGENT_LABELS[agent] || t.agentPlaceholder}</span>
              <span className="model-picker__chevron">▾</span>
            </button>
          </div>

          <div className="workspace__block">
            <div className="workspace__block-header">
              <label htmlFor="inputText">{t.sourceLabel}</label>
              <span className="char-count">
                {text.length} {t.charCountSuffix}
              </span>
            </div>
            <textarea
              id="inputText"
              ref={textareaRef}
              className={textPulse ? "textarea-pulse" : undefined}
              placeholder={t.textareaPlaceholder}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onAnimationEnd={() => setTextPulse(false)}
            />
          </div>

          {error && <div className="banner banner--error">{error}</div>}

          <div className="workspace__actions">
            <button
              type="button"
              className="btn btn--primary ripple-surface"
              onMouseDown={spawnRipple}
              onClick={handleSubmitClick}
              disabled={loading}
            >
              <span>{loading ? t.submitting : t.submit}</span>
              {loading && <span className="spinner"></span>}
            </button>
            <button
              type="button"
              className="btn btn--ghost ripple-surface"
              onMouseDown={spawnRipple}
              onClick={handleClear}
            >
              {t.clear}
            </button>
          </div>
        </div>

        <div className="split split--right">
          <div className="workspace__block">
            <div className="workspace__block-header">
              <label>{t.resultLabel}</label>
              {output && (
                <button
                  type="button"
                  className="link-btn ripple-surface"
                  onMouseDown={spawnRipple}
                  onClick={handleCopy}
                >
                  {copied ? t.copied : t.copy}
                </button>
              )}
            </div>
            <div
              ref={outputBoxRef}
              key={resultKey}
              className={`output-box${output ? "" : " output-box--empty"}`}
            >
              {output ? highlightDiff(submittedText, output) : t.resultPlaceholder}
            </div>
          </div>
        </div>
      </section>

      <AgentPickerModal
        open={agentPickerOpen}
        currentAgent={agent}
        onSelect={setAgent}
        onClose={() => setAgentPickerOpen(false)}
      />

      <ConfirmReplaceModal
        open={confirmOpen}
        onConfirm={handleConfirmYes}
        onDecline={handleConfirmNo}
        onDismiss={handleConfirmDismiss}
      />
    </>
  );
}
