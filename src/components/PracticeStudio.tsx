import {
  ArrowClockwise,
  CheckCircle,
  ClockCountdown,
  Lightning,
  Target,
  WarningCircle
} from "@phosphor-icons/react";
import {
  startTransition,
  useEffect,
  useEffectEvent,
  useMemo,
  useState
} from "react";
import {
  buildSectionHref,
  buildTopicHref,
  getTopicDefinition,
  matchesTopic
} from "../data/topicCatalog";
import type { PracticeTemplate, VariantMode } from "../types";

const modeLabels: Record<VariantMode, string> = {
  "full-ticket": "Полный билет",
  sprint: "Спринт",
  oral: "Устный режим"
};

const difficultyLabels: Record<PracticeTemplate["difficulty"], string> = {
  base: "База",
  exam: "Экзамен",
  hard: "Сложно"
};

interface PracticeStudioProps {
  activeTopic: null | string;
  templates: PracticeTemplate[];
  onSolvedVariant: (template: PracticeTemplate) => void;
  onFlagWeakTopics: (topics: string[]) => void;
}

function formatTimer(secondsLeft: number) {
  const minutes = Math.floor(secondsLeft / 60)
    .toString()
    .padStart(2, "0");
  const seconds = Math.floor(secondsLeft % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export function PracticeStudio({
  activeTopic,
  templates,
  onSolvedVariant,
  onFlagWeakTopics
}: PracticeStudioProps) {
  const [mode, setMode] = useState<VariantMode | "all">("full-ticket");
  const [duration, setDuration] = useState(45);
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(duration * 60);
  const [activeIndex, setActiveIndex] = useState(0);
  const [answerDraft, setAnswerDraft] = useState("");
  const [showChecklist, setShowChecklist] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [showFollowUps, setShowFollowUps] = useState(false);

  const scopedTemplates = useMemo(() => {
    if (!activeTopic) {
      return templates;
    }

    const definition = getTopicDefinition(activeTopic);
    return templates.filter((template) => {
      const byText = matchesTopic(
        `${template.title} ${template.promptA} ${template.promptB} ${template.followUps.join(" ")} ${template.checklist.join(" ")} ${template.tips.join(" ")}`,
        activeTopic
      );
      const byFocus =
        definition.practiceFocus.length > 0 &&
        template.focus.some((focus) => definition.practiceFocus.includes(focus));

      return byText || byFocus;
    });
  }, [activeTopic, templates]);

  const filteredTemplates = useMemo(() => {
    return mode === "all"
      ? scopedTemplates
      : scopedTemplates.filter((template) => template.mode === mode);
  }, [mode, scopedTemplates]);

  useEffect(() => {
    setActiveIndex(0);
  }, [activeTopic, mode]);

  useEffect(() => {
    setSecondsLeft(duration * 60);
    setTimerRunning(false);
  }, [duration]);

  const tick = useEffectEvent(() => {
    setSecondsLeft((current) => {
      if (current <= 1) {
        setTimerRunning(false);
        return 0;
      }
      return current - 1;
    });
  });

  useEffect(() => {
    if (!timerRunning) {
      return undefined;
    }

    const intervalId = window.setInterval(() => tick(), 1000);
    return () => window.clearInterval(intervalId);
  }, [tick, timerRunning]);

  const activeTemplate =
    filteredTemplates[activeIndex] ?? filteredTemplates[0];

  const generateNewTemplate = () => {
    if (filteredTemplates.length === 0) {
      return;
    }

    const nextIndex = Math.floor(Math.random() * filteredTemplates.length);
    startTransition(() => {
      setActiveIndex(nextIndex);
      setAnswerDraft("");
      setShowChecklist(false);
      setShowTips(false);
      setShowFollowUps(false);
    });
  };

  if (!activeTemplate) {
    return (
      <section className="page">
        <div className="section-heading section-heading--page">
          <div>
            <p className="eyebrow">Практика в стиле Jupyter</p>
            <h1>По этой теме пока нет отдельного тренировочного варианта</h1>
            <p className="section-copy">
              Это не тупик: можно вернуться к карте темы или открыть весь тренажёр без
              фильтра и добить смежные задачи.
            </p>
          </div>
        </div>

        <article className="surface surface--feature">
          <div className="empty-panel">
            <p className="eyebrow">Фокус не найден</p>
            <h2>{activeTopic ? `Тема: ${activeTopic}` : "Нет активной темы"}</h2>
            <p>
              Иногда тема живёт больше в билетах и теории, чем в отдельном
              практическом шаблоне. Открой общий список или вернись к карте темы.
            </p>
            <div className="hero-actions">
              {activeTopic && (
                <a
                  className="button button--primary"
                  href={buildTopicHref(activeTopic)}
                >
                  К карте темы
                </a>
              )}
              <a
                className="button button--secondary"
                href={buildSectionHref("practice")}
              >
                Открыть весь тренажёр
              </a>
            </div>
          </div>
        </article>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="section-heading section-heading--page">
        <div>
          <p className="eyebrow">Практика в стиле Jupyter</p>
          <h1>Тренажёр билетов, а не просто список готовых решений</h1>
          <p className="section-copy">
            Выбирай формат тренировки, запускай таймер, пиши свой план решения и
            открывай подсказки только по мере необходимости.
          </p>
        </div>
      </div>

      <div className="practice-layout">
        <article className="surface surface--feature">
          {activeTopic && (
            <div className="context-banner">
              <div className="context-banner__copy">
                <span className="meta-pill">Фокус: {activeTopic}</span>
                <p>
                  Тренажёр уже отфильтрован по теме. Так проще гонять именно то, что
                  проседает перед зачётом.
                </p>
              </div>
              <div className="context-banner__actions">
                <a
                  className="button button--secondary button--small"
                  href={buildTopicHref(activeTopic)}
                >
                  К карте темы
                </a>
                <a
                  className="ghost-inline"
                  href={buildSectionHref("practice")}
                >
                  Смотреть все варианты
                </a>
              </div>
            </div>
          )}

          <div className="practice-toolbar">
            <div className="mode-switch">
              {(["full-ticket", "sprint", "oral", "all"] as const).map((item) => (
                <button
                  key={item}
                  className={`mode-chip ${mode === item ? "is-active" : ""}`}
                  onClick={() => setMode(item)}
                  type="button"
                >
                  {item === "full-ticket" && "Полный билет"}
                  {item === "sprint" && "Спринт"}
                  {item === "oral" && "Устный режим"}
                  {item === "all" && "Все форматы"}
                </button>
              ))}
            </div>

            <button
              className="ghost-inline"
              onClick={generateNewTemplate}
              type="button"
            >
              <ArrowClockwise
                size={16}
                weight="light"
              />
              Сгенерировать новый вариант
            </button>
          </div>

          <div className="practice-card">
            <div className="practice-card__header">
              <div>
                <span className="meta-pill">{modeLabels[activeTemplate.mode]}</span>
                <span className="meta-pill meta-pill--muted">
                  {difficultyLabels[activeTemplate.difficulty]}
                </span>
                <div className="pill-row pill-row--tight">
                  {activeTemplate.focus.map((topic) => (
                    <span
                      key={topic}
                      className="meta-pill meta-pill--muted"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <button
                className="button button--secondary"
                onClick={() => {
                  onSolvedVariant(activeTemplate);
                }}
                type="button"
              >
                <CheckCircle
                  size={18}
                  weight="light"
                />
                Засчитать как решённый
              </button>
            </div>

            <h2>{activeTemplate.title}</h2>

            <div className="practice-prompts">
              <div className="practice-prompt">
                <p className="practice-prompt__label">Задание A</p>
                <p>{activeTemplate.promptA}</p>
              </div>
              <div className="practice-prompt">
                <p className="practice-prompt__label">Задание B</p>
                <p>{activeTemplate.promptB}</p>
              </div>
            </div>

            <label className="field">
              <span>Твой план решения или черновик ответа</span>
              <textarea
                className="field__input field__input--area"
                placeholder="Напиши план в 4-6 шагов, выводы или устную формулировку ответа..."
                value={answerDraft}
                onChange={(event) => setAnswerDraft(event.target.value)}
              />
            </label>

            <div className="reveal-row">
              <button
                className={`reveal-chip ${showChecklist ? "is-active" : ""}`}
                onClick={() => setShowChecklist((value) => !value)}
                type="button"
              >
                Открыть чек-лист решения
              </button>
              <button
                className={`reveal-chip ${showTips ? "is-active" : ""}`}
                onClick={() => setShowTips((value) => !value)}
                type="button"
              >
                Подсказки без полного ответа
              </button>
              <button
                className={`reveal-chip ${showFollowUps ? "is-active" : ""}`}
                onClick={() => setShowFollowUps((value) => !value)}
                type="button"
              >
                Вопросы на добивание
              </button>
            </div>

            {showChecklist && (
              <div className="content-box">
                <p className="content-box__title">Что должен увидеть преподаватель</p>
                <ul>
                  {activeTemplate.checklist.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {showTips && (
              <div className="content-box">
                <p className="content-box__title">Подсказки, чтобы решить самому</p>
                <ul>
                  {activeTemplate.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}

            {showFollowUps && (
              <div className="content-box">
                <p className="content-box__title">Устные вопросы после решения</p>
                <ul>
                  {activeTemplate.followUps.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </article>

        <aside className="practice-side">
          <div className="surface surface--compact">
            <div className="section-heading section-heading--tight">
              <div>
                <p className="eyebrow">Экзаменационный таймер</p>
                <h2>Работай как на реальной сдаче</h2>
              </div>
            </div>

            <div className="timer-value">
              <ClockCountdown
                size={26}
                weight="light"
              />
              <strong>{formatTimer(secondsLeft)}</strong>
            </div>

            <div className="mode-switch">
              {[25, 45, 60].map((value) => (
                <button
                  key={value}
                  className={`mode-chip ${duration === value ? "is-active" : ""}`}
                  onClick={() => setDuration(value)}
                  type="button"
                >
                  {value} мин
                </button>
              ))}
            </div>

            <div className="timer-actions">
              <button
                className="button button--primary button--small"
                onClick={() => setTimerRunning((value) => !value)}
                type="button"
              >
                {timerRunning ? "Пауза" : "Старт"}
              </button>
              <button
                className="button button--secondary button--small"
                onClick={() => {
                  setSecondsLeft(duration * 60);
                  setTimerRunning(false);
                }}
                type="button"
              >
                Сброс
              </button>
            </div>
          </div>

          <div className="surface surface--compact">
            <div className="section-heading section-heading--tight">
              <div>
                <p className="eyebrow">Как тренироваться эффективно</p>
                <h2>Режим самоподготовки</h2>
              </div>
            </div>
            <ul className="stack-list">
              <li>
                <Lightning
                  size={18}
                  weight="light"
                />
                <span>Сначала напиши план решения своими словами.</span>
              </li>
              <li>
                <Target
                  size={18}
                  weight="light"
                />
                <span>Подсказки открывай только после собственной попытки.</span>
              </li>
              <li>
                <WarningCircle
                  size={18}
                  weight="light"
                />
                <span>
                  Если вариант провалился, отправь его темы в слабые места и
                  повтори позже.
                </span>
              </li>
            </ul>

            <button
              className="button button--secondary button--full"
              onClick={() => onFlagWeakTopics(activeTemplate.focus)}
              type="button"
            >
              Отметить темы как слабые
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
