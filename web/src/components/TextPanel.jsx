import { useState } from "react";
import { redact } from "../api.js";

export default function TextPanel({ hidden, apiKey, model, agent }) {
  const [text, setText] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleSubmit() {
    setError("");

    const trimmed = text.trim();
    if (!trimmed) return setError("Введите текст для обработки.");
    if (!apiKey) return setError("Укажите API ключ.");
    if (!model) return setError("Выберите модель.");

    setLoading(true);
    try {
      const answer = await redact({ text: trimmed, apiKey, model, agent });
      setOutput(answer);
    } catch (err) {
      setError(err.message || "Не удалось связаться с сервером.");
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setText("");
    setOutput("");
    setError("");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard API unavailable, ignore */
    }
  }

  return (
    <section className="tabpanel tabpanel--split" role="tabpanel" hidden={hidden}>
      <div className="split split--left">
        <div className="workspace__block">
          <div className="workspace__block-header">
            <label htmlFor="inputText">Исходный текст</label>
            <span className="char-count">{text.length} символов</span>
          </div>
          <textarea
            id="inputText"
            placeholder="Вставьте или введите текст, который нужно проверить..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        {error && <div className="banner banner--error">{error}</div>}

        <div className="workspace__actions">
          <button type="button" className="btn btn--primary" onClick={handleSubmit} disabled={loading}>
            <span>{loading ? "Обработка..." : "Отправить"}</span>
            {loading && <span className="spinner"></span>}
          </button>
          <button type="button" className="btn btn--ghost" onClick={handleClear}>
            Очистить
          </button>
        </div>
      </div>

      <div className="split split--right">
        <div className="workspace__block">
          <div className="workspace__block-header">
            <label>Результат</label>
            {output && (
              <button type="button" className="link-btn" onClick={handleCopy}>
                {copied ? "Скопировано!" : "Скопировать"}
              </button>
            )}
          </div>
          <div className={`output-box${output ? "" : " output-box--empty"}`}>
            {output || "Здесь появится обработанный текст"}
          </div>
        </div>
      </div>
    </section>
  );
}
