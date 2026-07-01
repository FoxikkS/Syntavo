import { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import AgentPanel from "./components/AgentPanel.jsx";
import TextPanel from "./components/TextPanel.jsx";
import ModelPickerModal from "./components/ModelPickerModal.jsx";
import { useLocalStorage } from "./hooks/useLocalStorage.js";

export default function App() {
  const [activeTab, setActiveTab] = useState("agent");
  const [apiKey, setApiKey] = useLocalStorage("aiagent_apiKey", "");
  const [model, setModel] = useLocalStorage("aiagent_model", "");
  const [agent, setAgent] = useLocalStorage("aiagent_agent", "spelling_agent");
  const [modelPickerOpen, setModelPickerOpen] = useState(false);

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__title">
          <span className="app__logo">
            <span className="app__logo-mark">S</span>
          </span>
          <div>
            <h1>
              Syntavo<span className="app__title-dot">.</span>
            </h1>
            <p>Приводит текст в порядок — орфография и стиль за секунды</p>
          </div>
        </div>
      </header>

      <main className="shell">
        <Sidebar active={activeTab} onChange={setActiveTab} />

        <div className="tabcontent">
          <AgentPanel
            hidden={activeTab !== "agent"}
            apiKey={apiKey}
            setApiKey={setApiKey}
            model={model}
            agent={agent}
            setAgent={setAgent}
            onOpenModelPicker={() => setModelPickerOpen(true)}
          />
          <TextPanel hidden={activeTab !== "text"} apiKey={apiKey} model={model} agent={agent} />
        </div>
      </main>

      <ModelPickerModal
        open={modelPickerOpen}
        currentModel={model}
        onSelect={setModel}
        onClose={() => setModelPickerOpen(false)}
      />
    </div>
  );
}
