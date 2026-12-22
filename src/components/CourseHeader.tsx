import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface CourseHeaderProps {
  badge: string;
  title: string;
  description?: string;
  extra?: ReactNode;
  backTo?: string;
  backLabel?: string;
}

export default function CourseHeader({
  badge,
  title,
  description,
  extra,
  backTo,
  backLabel,
}: CourseHeaderProps) {
  return (
    <section className="flex flex-wrap items-end gap-3">
      <div className="flex flex-col gap-2">
        <span className="ba-tag self-start">{badge}</span>
        <h1 className="ba-title-cn text-3xl text-[#2d4c72]">{title}</h1>
      </div>
      {description ? <p className="text-sm text-[#4c5866]">{description}</p> : null}
      <div className="ml-auto flex items-center gap-3">
        {extra}
        {backTo ? (
          <Link to={backTo} className="ba-button ba-button--sm ba-button--flat ba-button--secondary">
            {backLabel}
          </Link>
        ) : null}
      </div>
    </section>
  );
}
