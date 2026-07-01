export const MODELS = [
  { id: "gpt-oss:20b", desc: "Быстрая, лёгкая модель для простых правок" },
  { id: "gpt-oss:120b", desc: "Мощная модель для сложных текстов" },
  { id: "qwen3:32b", desc: "Хорошо работает с русским языком" },
  { id: "qwen3-coder:480b", desc: "Крупная модель, максимальное качество" },
  { id: "llama3.1:8b", desc: "Универсальная модель среднего размера" },
  { id: "gemma3:27b", desc: "Модель от Google, баланс скорости и качества" },
  { id: "deepseek-v3.1:671b", desc: "Очень крупная модель, высокое качество" },
];

export const AGENT_OPTIONS = [
  { key: "spelling_agent", label: "Орфография" },
  { key: "full_redactor_agent", label: "Полное исправление" },
];

export const AGENT_HINTS = {
  spelling_agent: "Исправит только опечатки и ошибки написания",
  full_redactor_agent: "Исправит ошибки и улучшит стиль текста",
};
