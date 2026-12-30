import { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { EXAMPLE_REQUEST, Workspace } from "./components/Workspace";

type View = "landing" | "workspace";

export default function App() {
  const [view, setView] = useState<View>("landing");
  const [initialText, setInitialText] = useState("");
  const [isExample, setIsExample] = useState(false);

  const handleStartAnalyzing = () => {
    setInitialText("");
    setIsExample(false);
    setView("workspace");
  };

  const handleTryExample = () => {
    setInitialText(EXAMPLE_REQUEST);
    setIsExample(true);
    setView("workspace");
  };

  if (view === "workspace") {
    return (
      <Workspace
        key={`${initialText}-${isExample}`}
        initialText={initialText}
        isExampleInitial={isExample}
        onBackToLanding={() => setView("landing")}
      />
    );
  }

  return (
    <LandingPage
      onStartAnalyzing={handleStartAnalyzing}
      onTryExample={handleTryExample}
    />
  );
}
