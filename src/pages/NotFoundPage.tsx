import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl px-4 py-8 sm:px-8">
      <section className="ba-panel flex flex-col gap-3">
        <span className="ba-tag self-start">404</span>
        <h1 className="ba-title-cn text-3xl text-[#2d4c72]">页面不存在</h1>
        <p className="text-sm text-[#4c5866]">没有找到当前页面，请返回课程目录继续学习。</p>
        <Link to="/" className="ba-button ba-button--flat self-start">返回课程目录</Link>
      </section>
    </div>
  );
}
