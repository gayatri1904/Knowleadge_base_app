import React from "react";
import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";
import KnowledgeBasePage from "./components/knowledge-base/KnowledgeBasePage";

const App = () => {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Top Navigation */}
      <Header />

      {/* Body: Sidebar + Main */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeItem="Knowledge Base" />
        <KnowledgeBasePage />
      </div>
    </div>
  );
};

export default App;
