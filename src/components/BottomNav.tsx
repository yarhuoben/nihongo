import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { assetPath } from "@/lib/assetPath";

const items = [
  { href: "/", label: "课程目录", icon: "nav-home" },
  { href: "/kana", label: "五十音", icon: "nav-missions" },
] as const;

export default function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav className="ba-bottom-nav" aria-label="主功能">
      {items.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname === item.href;
        return (
          <Link
            key={item.href}
            to={item.href}
            className="ba-bottom-nav__item"
            aria-current={active ? "page" : undefined}
          >
            <svg className="ba-bottom-nav__icon" aria-hidden="true">
              <use href={`${assetPath("ba/bottom-nav-icons.svg")}#${item.icon}`} />
            </svg>
            <span className="ba-bottom-nav__label">{item.label}</span>
          </Link>
        );
      })}
      <button type="button" className="ba-bottom-nav__item" disabled aria-label="错题本（即将开放）">
        <svg className="ba-bottom-nav__icon" aria-hidden="true">
          <use href={`${assetPath("ba/bottom-nav-icons.svg")}#nav-resources`} />
        </svg>
        <span className="ba-bottom-nav__label">错题本</span>
      </button>
      <button type="button" className="ba-bottom-nav__item" disabled aria-label="学习记录（即将开放）">
        <svg className="ba-bottom-nav__icon" aria-hidden="true">
          <use href={`${assetPath("ba/bottom-nav-icons.svg")}#nav-settings`} />
        </svg>
        <span className="ba-bottom-nav__label">学习记录</span>
      </button>
    </nav>
  );
}
