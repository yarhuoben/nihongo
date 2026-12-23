import { useEffect, useLayoutEffect, useRef } from "react";
import { Outlet, Route, Routes, useLocation } from "react-router-dom";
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

function ShellLayout() {
  return (
    <div className="ba-app-shell flex flex-1 flex-col">
      <SiteHeader />
      <main className="ba-main flex-1">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}

function BareLayout() {
  return (
    <main className="ba-main flex-1">
      <Outlet />
    </main>
  );
}

export default function App() {
  useBaEffects();
  const { pathname } = useLocation();
  const initialPathnameRef = useRef(pathname);

  useLayoutEffect(() => {
    if (initialPathnameRef.current === pathname) return;
    initialPathnameRef.current = pathname;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <div className="ba-theme ba-shell flex flex-col" data-ba-effects="3">
      <Routes>
        <Route element={<ShellLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/kana" element={<KanaPage />} />
          <Route path="/wrong-book" element={<WrongBookPage />} />
          <Route path="/learning-records" element={<LearningRecordsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route element={<BareLayout />}>
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/courses/:courseId" element={<CoursePage />} />
          <Route path="/learning-records/:sessionId" element={<PracticeRecordDetailPage />} />
        </Route>
      </Routes>
    </div>
  );
}
