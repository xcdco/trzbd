import { ArrowRight, ArrowUpRight, CheckCircle, Circle } from "@phosphor-icons/react";
import type { StudyTrack } from "../types";

interface StudyRouteProps {
  tracks: StudyTrack[];
  completedTrackIds: string[];
  getTopicHref: (topic: string) => string;
  onToggleTrack: (trackId: string) => void;
}

export function StudyRoute({
  tracks,
  completedTrackIds,
  getTopicHref,
  onToggleTrack
}: StudyRouteProps) {
  return (
    <section className="page">
      <div className="section-heading section-heading--page">
        <div>
          <p className="eyebrow">Маршрут подготовки</p>
          <h1>Иди по темам в правильном порядке, а не хаотично</h1>
          <p className="section-copy">
            Сначала база по архитектуре и SQL, потом аналитика и практика по
            билетам. Каждый модуль можно отмечать как закрытый.
          </p>
        </div>
      </div>

      <div className="route-grid">
        {tracks.map((track, index) => {
          const done = completedTrackIds.includes(track.id);

          return (
            <article
              key={track.id}
              className={`route-card ${done ? "is-done" : ""}`}
            >
              <div className="route-card__top">
                <div>
                  <span className="route-card__index">Шаг {index + 1}</span>
                  <h2>{track.title}</h2>
                </div>
                <button
                  className={`toggle-badge ${done ? "is-active" : ""}`}
                  onClick={() => onToggleTrack(track.id)}
                  type="button"
                >
                  {done ? (
                    <CheckCircle
                      size={18}
                      weight="light"
                    />
                  ) : (
                    <Circle
                      size={18}
                      weight="light"
                    />
                  )}
                  <span>{done ? "Закрыто" : "Отметить"}</span>
                </button>
              </div>

              <p className="route-card__summary">{track.summary}</p>

              <div className="pill-row">
                <span className="meta-pill">{track.duration}</span>
                <span className="meta-pill">{track.level}</span>
                {track.topics.map((topic) => (
                  (() => {
                    const href = getTopicHref(topic);

                    return (
                      <a
                        key={topic}
                        className="topic-pill"
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        title={`Открыть тему ${topic} в новой вкладке`}
                        onClick={(event) => {
                          event.preventDefault();
                          window.open(href, "_blank", "noopener,noreferrer");
                        }}
                      >
                        {topic}
                        <ArrowUpRight
                          size={12}
                          weight="light"
                        />
                      </a>
                    );
                  })()
                ))}
              </div>

              <div className="route-card__body">
                <div className="route-block">
                  <p className="route-block__title">После модуля ты должен уметь</p>
                  <ul>
                    {track.outcomes.map((outcome) => (
                      <li key={outcome}>{outcome}</li>
                    ))}
                  </ul>
                </div>
                <div className="route-block">
                  <p className="route-block__title">Мини-дриллы для самопроверки</p>
                  <ul>
                    {track.drills.map((drill) => (
                      <li key={drill}>
                        {drill}
                        <ArrowRight
                          size={14}
                          weight="light"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
