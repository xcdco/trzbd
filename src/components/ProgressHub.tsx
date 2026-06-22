import {
  CheckCircle,
  ChartBar,
  NotePencil,
  WarningCircle
} from "@phosphor-icons/react";
import type { ExamChecklistItem, ProgressState } from "../types";

interface ProgressHubProps {
  progress: ProgressState;
  checklistItems: ExamChecklistItem[];
  totalTracks: number;
  totalTheory: number;
  totalTickets: number;
  onExportProgress: () => void;
  onResetProgress: () => void;
  onToggleChecklist: (id: string) => void;
  onNotesChange: (value: string) => void;
}

function percent(value: number, total: number) {
  if (total === 0) {
    return 0;
  }
  return Math.min(100, Math.round((value / total) * 100));
}

export function ProgressHub({
  progress,
  checklistItems,
  totalTracks,
  totalTheory,
  totalTickets,
  onExportProgress,
  onResetProgress,
  onToggleChecklist,
  onNotesChange
}: ProgressHubProps) {
  const routeProgress = percent(progress.completedTracks.length, totalTracks);
  const theoryProgress = percent(progress.masteredTheory.length, totalTheory);
  const ticketProgress = percent(progress.solvedTickets.length, totalTickets);
  const quizProgress = percent(progress.quizCorrect, Math.max(progress.quizTotal, 1));

  return (
    <section className="page">
      <div className="section-heading section-heading--page">
        <div>
          <p className="eyebrow">Прогресс и самодиагностика</p>
          <h1>Смотри, что уже закрыто, а что ещё проседает</h1>
          <p className="section-copy">
            В этом разделе видно не только количество решённых задач, но и темы,
            которые чаще всего уходят в повторение.
          </p>
        </div>
        <div className="header-actions">
          <button
            className="button button--secondary button--small"
            onClick={onExportProgress}
            type="button"
          >
            Экспортировать прогресс
          </button>
          <button
            className="button button--secondary button--small"
            onClick={onResetProgress}
            type="button"
          >
            Сбросить прогресс
          </button>
        </div>
      </div>

      <div className="progress-grid">
        <article className="surface surface--feature">
          <div className="section-heading section-heading--tight">
            <div>
              <p className="eyebrow">Главные цифры</p>
              <h2>Готовность по блокам</h2>
            </div>
          </div>

          <div className="progress-bars">
            <div className="progress-bar">
              <div className="progress-bar__label">
                <span>Маршрут</span>
                <strong>{routeProgress}%</strong>
              </div>
              <div className="progress-bar__track">
                <span style={{ width: `${routeProgress}%` }} />
              </div>
            </div>
            <div className="progress-bar">
              <div className="progress-bar__label">
                <span>Теория</span>
                <strong>{theoryProgress}%</strong>
              </div>
              <div className="progress-bar__track">
                <span style={{ width: `${theoryProgress}%` }} />
              </div>
            </div>
            <div className="progress-bar">
              <div className="progress-bar__label">
                <span>Билеты</span>
                <strong>{ticketProgress}%</strong>
              </div>
              <div className="progress-bar__track">
                <span style={{ width: `${ticketProgress}%` }} />
              </div>
            </div>
            <div className="progress-bar">
              <div className="progress-bar__label">
                <span>Квизы</span>
                <strong>{quizProgress}%</strong>
              </div>
              <div className="progress-bar__track">
                <span style={{ width: `${quizProgress}%` }} />
              </div>
            </div>
          </div>

          <div className="summary-grid">
            <div className="summary-card">
              <ChartBar
                size={20}
                weight="light"
              />
              <div>
                <strong>{progress.solvedVariants}</strong>
                <span>вариантов решено</span>
              </div>
            </div>
            <div className="summary-card">
              <CheckCircle
                size={20}
                weight="light"
              />
              <div>
                <strong>{progress.masteredTheory.length}</strong>
                <span>тем отмечено как понятные</span>
              </div>
            </div>
            <div className="summary-card">
              <WarningCircle
                size={20}
                weight="light"
              />
              <div>
                <strong>{progress.weakTopics.length}</strong>
                <span>слабых направлений под контролем</span>
              </div>
            </div>
          </div>
        </article>

        <article className="surface surface--compact">
          <div className="section-heading section-heading--tight">
            <div>
              <p className="eyebrow">Слабые темы</p>
              <h2>Что повторить в первую очередь</h2>
            </div>
          </div>

          {progress.weakTopics.length > 0 ? (
            <div className="pill-row">
              {progress.weakTopics.map((topic) => (
                <span
                  key={topic}
                  className="meta-pill meta-pill--warning"
                >
                  {topic}
                </span>
              ))}
            </div>
          ) : (
            <p className="empty-note">
              Пока слабые темы не отмечены. Это хорошо, но лучше всё равно
              проходить квизы и практику, чтобы они проявились честно.
            </p>
          )}
        </article>

        <article className="surface surface--spacious progress-checklist">
          <div className="section-heading section-heading--tight">
            <div>
              <p className="eyebrow">Чек-лист перед экзаменом</p>
              <h2>Быстрая самопроверка по всему курсу</h2>
            </div>
          </div>

          <div className="check-grid">
            {checklistItems.map((item) => {
              const checked = progress.checklist[item.id];

              return (
                <button
                  key={item.id}
                  className={`check-item ${checked ? "is-active" : ""}`}
                  onClick={() => onToggleChecklist(item.id)}
                  type="button"
                >
                  <CheckCircle
                    size={18}
                    weight="light"
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </article>

        <article className="surface surface--spacious">
          <div className="section-heading section-heading--tight">
            <div>
              <p className="eyebrow">Личные заметки</p>
              <h2>Что ещё добить до сдачи</h2>
            </div>
            <NotePencil
              size={18}
              weight="light"
            />
          </div>

          <label className="field">
            <span>Короткий план на повторение</span>
            <textarea
              className="field__input field__input--area"
              placeholder="Например: повторить CAP и Kafka, решить ещё 2 варианта по RFM, устно проговорить EXPLAIN..."
              value={progress.notes}
              onChange={(event) => onNotesChange(event.target.value)}
            />
          </label>
        </article>
      </div>
    </section>
  );
}
