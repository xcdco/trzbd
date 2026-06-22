import {
  ArrowClockwise,
  ArrowRight,
  CheckCircle,
  ClockCountdown,
  Lightning,
  Pause,
  Play,
  XCircle
} from "@phosphor-icons/react";
import { useEffect, useEffectEvent, useMemo, useState } from "react";
import type { QuizQuestion, TheoryCard } from "../types";

interface QuizArenaProps {
  questions: QuizQuestion[];
  theoryCards: TheoryCard[];
  onAnswer: (correct: boolean, category: string) => void;
}

function sampleQuestions<T>(items: T[], count: number) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy.slice(0, count);
}

function formatSeconds(value: number) {
  const minutes = Math.floor(value / 60)
    .toString()
    .padStart(2, "0");
  const seconds = Math.floor(value % 60)
    .toString()
    .padStart(2, "0");

  return `${minutes}:${seconds}`;
}

export function QuizArena({
  questions,
  theoryCards,
  onAnswer
}: QuizArenaProps) {
  const [category, setCategory] = useState("all");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [oralBatch, setOralBatch] = useState<TheoryCard[]>(() =>
    sampleQuestions(theoryCards, 5)
  );
  const [blitzIndex, setBlitzIndex] = useState(0);
  const [blitzReveal, setBlitzReveal] = useState(false);
  const [blitzDuration, setBlitzDuration] = useState(60);
  const [blitzSecondsLeft, setBlitzSecondsLeft] = useState(60);
  const [blitzRunning, setBlitzRunning] = useState(false);

  const categories = useMemo(() => {
    return ["all", ...new Set(questions.map((question) => question.category))];
  }, [questions]);

  const filteredQuestions = useMemo(() => {
    return category === "all"
      ? questions
      : questions.filter((question) => question.category === category);
  }, [category, questions]);

  useEffect(() => {
    setQuestionIndex(0);
    setSelected(null);
  }, [category]);

  useEffect(() => {
    setBlitzSecondsLeft(blitzDuration);
    setBlitzRunning(false);
  }, [blitzDuration]);

  const tickBlitz = useEffectEvent(() => {
    setBlitzSecondsLeft((current) => {
      if (current <= 1) {
        setBlitzRunning(false);
        return 0;
      }

      return current - 1;
    });
  });

  useEffect(() => {
    if (!blitzRunning) {
      return undefined;
    }

    const intervalId = window.setInterval(() => tickBlitz(), 1000);
    return () => window.clearInterval(intervalId);
  }, [blitzRunning, tickBlitz]);

  const currentQuestion =
    filteredQuestions[questionIndex] ?? filteredQuestions[0] ?? questions[0];
  const activeBlitz = oralBatch[blitzIndex] ?? oralBatch[0] ?? theoryCards[0];

  if (!currentQuestion || !activeBlitz) {
    return null;
  }

  const moveNext = () => {
    setQuestionIndex((current) => {
      const nextIndex = current + 1;
      return nextIndex >= filteredQuestions.length ? 0 : nextIndex;
    });
    setSelected(null);
  };

  return (
    <section className="page">
      <div className="section-heading section-heading--page">
        <div>
          <p className="eyebrow">Проверка себя</p>
          <h1>Квизы и устный блиц, чтобы не подменять знание чтением</h1>
          <p className="section-copy">
            Сначала выбирай ответ, затем смотри объяснение. Параллельно можно
            тренировать устные формулировки, не открывая готовую подсказку раньше
            времени.
          </p>
        </div>
      </div>

      <div className="quiz-layout">
        <article className="surface surface--feature">
          <div className="section-heading section-heading--tight">
            <div>
              <p className="eyebrow">Квиз</p>
              <h2>Проверь, насколько уверенно держится теория</h2>
            </div>
            <div className="mode-switch">
              {categories.map((item) => (
                <button
                  key={item}
                  className={`mode-chip ${category === item ? "is-active" : ""}`}
                  onClick={() => setCategory(item)}
                  type="button"
                >
                  {item === "all" ? "Все темы" : item}
                </button>
              ))}
            </div>
          </div>

          <div className="quiz-card">
            <span className="meta-pill meta-pill--muted">{currentQuestion.category}</span>
            <h3>{currentQuestion.prompt}</h3>

            <div className="quiz-options">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selected === index;
                const isCorrect = selected !== null && currentQuestion.answer === index;
                const isWrong =
                  selected !== null &&
                  isSelected &&
                  currentQuestion.answer !== index;

                return (
                  <button
                    key={option}
                    className={`quiz-option ${
                      isCorrect ? "is-correct" : isWrong ? "is-wrong" : ""
                    } ${isSelected ? "is-selected" : ""}`}
                    onClick={() => {
                      if (selected !== null) {
                        return;
                      }

                      setSelected(index);
                      onAnswer(index === currentQuestion.answer, currentQuestion.category);
                    }}
                    type="button"
                  >
                    <span>{option}</span>
                    {isCorrect && (
                      <CheckCircle
                        size={18}
                        weight="light"
                      />
                    )}
                    {isWrong && (
                      <XCircle
                        size={18}
                        weight="light"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <div className="content-box">
                <p className="content-box__title">Почему так</p>
                <p>{currentQuestion.explanation}</p>
              </div>
            )}

            <div className="quiz-actions">
              <button
                className="button button--secondary"
                onClick={moveNext}
                type="button"
              >
                Следующий вопрос
                <ArrowRight
                  size={14}
                  weight="light"
                />
              </button>
            </div>
          </div>
        </article>

        <aside className="surface surface--compact">
          <div className="section-heading section-heading--tight">
            <div>
              <p className="eyebrow">Устный блиц</p>
              <h2>Отвечай вслух и только потом открывай опору</h2>
            </div>
            <button
              className="ghost-inline"
              onClick={() => {
                setOralBatch(sampleQuestions(theoryCards, 5));
                setBlitzIndex(0);
                setBlitzReveal(false);
                setBlitzRunning(false);
                setBlitzSecondsLeft(blitzDuration);
              }}
              type="button"
            >
              <ArrowClockwise
                size={14}
                weight="light"
              />
              Перемешать
            </button>
          </div>

          <div className="blitz-timer">
            <div className="timer-value timer-value--compact">
              <ClockCountdown
                size={20}
                weight="light"
              />
              <strong>{formatSeconds(blitzSecondsLeft)}</strong>
            </div>

            <div className="mode-switch">
              {[30, 60, 90].map((value) => (
                <button
                  key={value}
                  className={`mode-chip ${blitzDuration === value ? "is-active" : ""}`}
                  onClick={() => setBlitzDuration(value)}
                  type="button"
                >
                  {value} сек
                </button>
              ))}
            </div>

            <div className="timer-actions">
              <button
                className="button button--secondary button--small"
                onClick={() => setBlitzRunning((current) => !current)}
                type="button"
              >
                {blitzRunning ? (
                  <Pause
                    size={14}
                    weight="light"
                  />
                ) : (
                  <Play
                    size={14}
                    weight="light"
                  />
                )}
                {blitzRunning ? "Пауза" : "Старт"}
              </button>
              <button
                className="button button--secondary button--small"
                onClick={() => {
                  setBlitzRunning(false);
                  setBlitzSecondsLeft(blitzDuration);
                }}
                type="button"
              >
                Сброс
              </button>
            </div>
          </div>

          <div className="blitz-panel">
            <div className="pill-row">
              {oralBatch.map((card, index) => (
                <button
                  key={card.id}
                  className={`blitz-chip ${index === blitzIndex ? "is-active" : ""}`}
                  onClick={() => {
                    setBlitzIndex(index);
                    setBlitzReveal(false);
                    setBlitzRunning(false);
                    setBlitzSecondsLeft(blitzDuration);
                  }}
                  type="button"
                >
                  Вопрос {index + 1}
                </button>
              ))}
            </div>

            <div className="content-box">
              <p className="content-box__title">
                <Lightning
                  size={16}
                  weight="light"
                />
                Скажи ответ вслух
              </p>
              <p>{activeBlitz.question}</p>
            </div>

            <button
              className={`reveal-chip ${blitzReveal ? "is-active" : ""}`}
              onClick={() => setBlitzReveal((current) => !current)}
              type="button"
            >
              {blitzReveal ? "Скрыть опору" : "Открыть короткую опору"}
            </button>

            {blitzReveal && (
              <div className="content-box">
                <p className="content-box__title">Короткий ориентир ответа</p>
                <p>{activeBlitz.shortAnswer}</p>
                <div className="memory-hook">
                  <strong>Опора для памяти:</strong>
                  <span>{activeBlitz.memoryHook}</span>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
