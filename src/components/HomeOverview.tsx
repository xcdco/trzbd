import type { CSSProperties } from "react";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle,
  Clock,
  Flask,
  Target,
  TrendUp
} from "@phosphor-icons/react";
import type { SectionId } from "../types";

interface HomeOverviewProps {
  readiness: number;
  masteredTheory: number;
  solvedVariants: number;
  completedTracks: number;
  totalTracks: number;
  totalTheory: number;
  totalVariants: number;
  weakTopics: string[];
  onNavigate: (section: SectionId) => void;
}

const quickStart = [
  {
    id: "route" as const,
    title: "Сначала понять",
    body: "Короткий маршрут по темам, чтобы не учить всё хаотично.",
    icon: BookOpen
  },
  {
    id: "practice" as const,
    title: "Потом решить",
    body: "Генератор практики с подсказками, таймером и самопроверкой.",
    icon: Flask
  },
  {
    id: "quiz" as const,
    title: "Потом проверить",
    body: "Квизы, блиц-вопросы и устные формулировки без готового подглядывания.",
    icon: Brain
  },
  {
    id: "progress" as const,
    title: "Перед экзаменом собрать",
    body: "Прогресс, слабые места и чек-лист, чтобы понимать, что ещё висит.",
    icon: Target
  }
];

export function HomeOverview({
  readiness,
  masteredTheory,
  solvedVariants,
  completedTracks,
  totalTracks,
  totalTheory,
  totalVariants,
  weakTopics,
  onNavigate
}: HomeOverviewProps) {
  const ringStyle = {
    ["--progress-value" as string]: `${readiness}%`
  } as CSSProperties;

  return (
    <section className="page page--home">
      <div className="hero-grid">
        <article className="hero-card">
          <p className="eyebrow">Подготовка без хаоса</p>
          <h1 className="display-title">
            Сайт, на котором не просто читают ответы, а реально тренируются к
            ТРЗБД.
          </h1>
          <p className="lead">
            Я разбил подготовку на понятные режимы: изучение темы, практика по
            билетам, блиц-проверка и итоговая самодиагностика. Можно идти по
            маршруту или сразу запускать тренировку.
          </p>

          <div className="hero-actions">
            <button
              className="button button--primary"
              onClick={() => onNavigate("route")}
              type="button"
            >
              Начать по маршруту
              <span className="button__icon">
                <ArrowRight
                  size={16}
                  weight="light"
                />
              </span>
            </button>
            <button
              className="button button--secondary"
              onClick={() => onNavigate("practice")}
              type="button"
            >
              Открыть тренажёр билетов
            </button>
          </div>

          <div className="hero-metrics">
            <div className="metric-card">
              <span>Маршрут</span>
              <strong>
                {completedTracks}/{totalTracks}
              </strong>
              <small>модулей закрыто</small>
            </div>
            <div className="metric-card">
              <span>Теория</span>
              <strong>
                {masteredTheory}/{totalTheory}
              </strong>
              <small>карточек отмечено</small>
            </div>
            <div className="metric-card">
              <span>Практика</span>
              <strong>{solvedVariants}</strong>
              <small>вариантов решено из {totalVariants}</small>
            </div>
          </div>
        </article>

        <aside className="hero-side">
          <div className="glass-box">
            <div
              className="progress-ring"
              style={ringStyle}
            >
              <div className="progress-ring__value">{readiness}%</div>
              <span>общая готовность</span>
            </div>
            <ul className="signal-list">
              <li>
                <CheckCircle
                  size={18}
                  weight="light"
                />
                <span>Ключевые практики уже разложены по шагам решения</span>
              </li>
              <li>
                <Clock
                  size={18}
                  weight="light"
                />
                <span>Есть таймер и режим коротких спринтов</span>
              </li>
              <li>
                <TrendUp
                  size={18}
                  weight="light"
                />
                <span>Слабые темы не теряются и видны в прогрессе</span>
              </li>
            </ul>
          </div>

          <div className="mini-board">
            <p className="eyebrow">Сейчас важно</p>
            <h2>Следующий лучший шаг</h2>
            <p>
              {weakTopics.length > 0
                ? `У тебя уже отмечены слабые зоны: ${weakTopics.join(", ")}. Лучше начать с маршрута и сразу затем перейти в тренировку.`
                : "Если пока ничего не отмечено, начни с маршрута: он быстро выстроит общую картину и снизит хаос перед практикой."}
            </p>
          </div>
        </aside>
      </div>

      <section className="surface surface--spacious">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Как пользоваться</p>
            <h2>Понятный сценарий подготовки</h2>
          </div>
          <button
            className="ghost-inline"
            onClick={() => onNavigate("toolkit")}
            type="button"
          >
            Открыть шаблоны
            <ArrowRight
              size={14}
              weight="light"
            />
          </button>
        </div>

        <div className="quick-grid">
          {quickStart.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className="quick-card"
                onClick={() => onNavigate(item.id)}
                type="button"
              >
                <span className="quick-card__icon">
                  <Icon
                    size={22}
                    weight="light"
                  />
                </span>
                <strong>{item.title}</strong>
                <p>{item.body}</p>
              </button>
            );
          })}
        </div>
      </section>
    </section>
  );
}
