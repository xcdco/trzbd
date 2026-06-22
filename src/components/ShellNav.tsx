import { ArrowRight, ChartBar, Notebook } from "@phosphor-icons/react";
import type { NavItem, SectionId } from "../types";

interface ShellNavProps {
  items: NavItem[];
  active: SectionId;
  readiness: number;
  solvedVariants: number;
  masteredTheory: number;
  onNavigate: (section: SectionId) => void;
}

export function ShellNav({
  items,
  active,
  readiness,
  solvedVariants,
  masteredTheory,
  onNavigate
}: ShellNavProps) {
  return (
    <header className="shell-nav">
      <div className="shell-nav__outer">
        <div className="shell-nav__inner">
          <button
            className="brand"
            onClick={() => onNavigate("home")}
            type="button"
          >
            <span className="brand__mark">
              <Notebook
                size={18}
                weight="light"
              />
            </span>
            <span>
              <strong>TRZBD Prep Lab</strong>
              <small>тренажёр подготовки в стиле Jupyter</small>
            </span>
          </button>

          <nav
            className="shell-nav__links"
            aria-label="Основная навигация"
          >
            {items.map((item) => (
              <button
                key={item.id}
                className={`nav-pill ${active === item.id ? "is-active" : ""}`}
                onClick={() => onNavigate(item.id)}
                type="button"
              >
                <span>{item.label}</span>
                <small>{item.eyebrow}</small>
              </button>
            ))}
          </nav>

          <div className="shell-nav__status">
            <div className="status-chip">
              <ChartBar
                size={16}
                weight="light"
              />
              <span>готовность {readiness}%</span>
            </div>
            <div className="status-stack">
              <span>{solvedVariants} вариантов</span>
              <span>{masteredTheory} тем закрыто</span>
            </div>
            <button
              className="ghost-inline"
              onClick={() => onNavigate("practice")}
              type="button"
            >
              В тренировку
              <ArrowRight
                size={14}
                weight="light"
              />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
