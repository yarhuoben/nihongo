import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { assetPath } from "@/lib/assetPath";

export default function SiteHeader() {
  const { pathname } = useLocation();
  const inCourse = pathname.startsWith("/courses/");

  return (
    <header className="sticky top-0 z-50 flex flex-wrap items-center gap-3 border-b border-[#d4e8f2] bg-[#ffffffdd] px-4 py-3 shadow-[0_3px_14px_#2d4c7214] backdrop-blur-md sm:px-8">
      <Link to="/" className="flex items-center gap-3" aria-label="霓虹档案首页">
        <img src={assetPath("brand/logo-v2.png")} alt="霓虹档案" width={377} height={199} className="h-auto w-28 max-w-full sm:w-35" loading="eager" />
      </Link>
      <div className="ml-auto flex items-center gap-3">
        {inCourse ? (
          <Link to="/" className="ba-button ba-button--sm ba-button--outline ba-button--flat">
            返回课程目录
          </Link>
        ) : null}
        <span className="ba-title-cn hidden text-sm text-[#2d4c72] sm:inline">课程式日语学习</span>
      </div>
    </header>
  );
}
