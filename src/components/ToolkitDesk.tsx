import { Code, Files, ListChecks } from "@phosphor-icons/react";
import { useMemo, useState } from "react";
import {
  buildSectionHref,
  buildTopicHref,
  matchesTopic
} from "../data/topicCatalog";
import type { ToolkitCard } from "../types";

interface ToolkitDeskProps {
  activeTopic: null | string;
  cards: ToolkitCard[];
}

export function ToolkitDesk({ activeTopic, cards }: ToolkitDeskProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const scopedCards = useMemo(() => {
    if (!activeTopic) {
      return cards;
    }

    return cards.filter((card) =>
      matchesTopic(
        `${card.title} ${card.goal} ${card.steps.join(" ")} ${card.snippet} ${card.tips.join(" ")}`,
        activeTopic
      )
    );
  }, [activeTopic, cards]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1600);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section className="page">
      <div className="section-heading section-heading--page">
        <div>
          <p className="eyebrow">Шаблоны и опоры</p>
          <h1>Короткие конспекты, которые держат практику в голове</h1>
          <p className="section-copy">
            Это не полноценные ответы, а опорные каркасы для Jupyter: порядок
            действий, мини-сниппеты и места, где чаще всего ошибаются.
          </p>
        </div>
      </div>

      {activeTopic && (
        <article className="surface surface--compact">
          <div className="context-banner">
            <div className="context-banner__copy">
              <span className="meta-pill">Фокус: {activeTopic}</span>
              <p>
                Показываем только опоры, которые помогают быстро восстановить эту
                тему перед зачетом.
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
                href={buildSectionHref("toolkit")}
              >
                Смотреть все шаблоны
              </a>
            </div>
          </div>
        </article>
      )}

      {scopedCards.length > 0 ? (
        <div className="toolkit-grid">
          {scopedCards.map((card) => (
            <article
              key={card.id}
              className="surface surface--compact toolkit-card"
            >
              <div className="toolkit-card__head">
                <span className="toolkit-icon">
                  <Files
                    size={18}
                    weight="light"
                  />
                </span>
                <div>
                  <h2>{card.title}</h2>
                  <p>{card.goal}</p>
                </div>
              </div>

              <div className="content-box">
                <p className="content-box__title">
                  <ListChecks
                    size={16}
                    weight="light"
                  />
                  Порядок действий
                </p>
                <ol>
                  {card.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="content-box">
                <p className="content-box__title">
                  <Code
                    size={16}
                    weight="light"
                  />
                  Мини-сниппет
                </p>
                <button
                  className={`inline-copy ${copiedId === card.id ? "is-active" : ""}`}
                  onClick={() => handleCopy(card.id, card.snippet)}
                  type="button"
                >
                  {copiedId === card.id ? "Скопировано" : "Скопировать"}
                </button>
                <pre>{card.snippet}</pre>
              </div>

              <div className="content-box">
                <p className="content-box__title">На что обратить внимание</p>
                <ul>
                  {card.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <article className="surface surface--feature">
          <div className="empty-panel">
            <p className="eyebrow">Фокус не найден</p>
            <h2>{activeTopic ? `Тема: ${activeTopic}` : "Нет активной темы"}</h2>
            <p>
              Для этой темы нет отдельной опоры, но можно открыть весь раздел или
              вернуться к карте темы и добрать теорию и билеты.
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
                href={buildSectionHref("toolkit")}
              >
                Открыть все шаблоны
              </a>
            </div>
          </div>
        </article>
      )}
    </section>
  );
}
