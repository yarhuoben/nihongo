import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import BottomNav from "@/components/BottomNav";
import SiteHeader from "@/components/SiteHeader";
import CoursePage from "@/pages/CoursePage";
import HomePage from "@/pages/HomePage";
import KanaPage from "@/pages/KanaPage";
import LearningRecordsPage from "@/pages/LearningRecordsPage";
import NotFoundPage from "@/pages/NotFoundPage";
import PracticePage from "@/pages/PracticePage";
import PracticeRecordDetailPage from "@/pages/PracticeRecordDetailPage";
import WrongBookPage from "@/pages/WrongBookPage";
import { assetPath } from "@/lib/assetPath";

function useBaEffects() {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "module";
    script.src = assetPath("ba/ba-effects-upstream.js");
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
          <Route path="/wrong-book" element={<WrongBookPage />} />
          <Route path="/learning-records" element={<LearningRecordsPage />} />
          <Route path="/learning-records/:sessionId" element={<PracticeRecordDetailPage />} />
          <Route path="/courses/:courseId" element={<CoursePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
}
