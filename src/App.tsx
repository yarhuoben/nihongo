import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import BottomNav from "@/components/BottomNav";
import SiteHeader from "@/components/SiteHeader";
import CoursePage from "@/src/pages/CoursePage";
import HomePage from "@/src/pages/HomePage";
import KanaPage from "@/src/pages/KanaPage";
import NotFoundPage from "@/src/pages/NotFoundPage";
import PracticePage from "@/src/pages/PracticePage";

function useBaEffects() {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "module";
    script.src = "/ba/ba-effects-upstream.js";
    script.dataset.baEffectsLoader = "true";
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);
}

export default function App() {
  useBaEffects();

  return (
    <div className="ba-theme ba-shell ba-app-shell flex min-h-screen flex-col" data-ba-effects="3">
      <SiteHeader />
      <main className="ba-main flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/kana" element={<KanaPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/courses/:courseId" element={<CoursePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
}
