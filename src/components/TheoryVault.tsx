import { BookOpen, CheckCircle, MagnifyingGlass, Repeat } from "@phosphor-icons/react";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import {
  buildSectionHref,
  buildTopicHref,
  matchesTopic
} from "../data/topicCatalog";
import type { TheoryCard } from "../types";

interface TheoryVaultProps {
  activeTopic: null | string;
  cards: TheoryCard[];
  masteredIds: string[];
  reviewIds: string[];
  onMarkMastered: (cardId: string) => void;
  onMarkReview: (cardId: string, category: string) => void;
}

export function TheoryVault({
  activeTopic,
  cards,
  masteredIds,
  reviewIds,
  onMarkMastered,
  onMarkReview
}: TheoryVaultProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [expandedId, setExpandedId] = useState<string | null>(cards[0]?.id ?? null);
  const deferredQuery = useDeferredValue(query);

  const scopedCards = useMemo(() => {
    if (!activeTopic) {
      return cards;
    }

    return cards.filter((card) =>
      matchesTopic(
        `${card.category} ${card.question} ${card.shortAnswer} ${card.fullAnswer} ${card.memoryHook}`,
        activeTopic
      )
    );
  }, [activeTopic, cards]);

  const categories = useMemo(() => {
    return ["all", ...new Set(scopedCards.map((card) => card.category))];
  }, [scopedCards]);

  useEffect(() => {
    if (!categories.includes(category)) {
      setCategory("all");
    }
  }, [categories, category]);

  const filteredCards = useMemo(() => {
    const normalized = deferredQuery.trim().toLowerCase();

    return scopedCards.filter((card) => {
      const matchCategory = category === "all" || card.category === category;
      const haystack = `${card.question} ${card.shortAnswer} ${card.fullAnswer}`.toLowerCase();
      const matchQuery = normalized === "" || haystack.includes(normalized);
      return matchCategory && matchQuery;
    });
  }, [category, deferredQuery, scopedCards]);

  useEffect(() => {
    if (filteredCards.length === 0) {
      setExpandedId(null);
      return;
    }

    if (!filteredCards.some((card) => card.id === expandedId)) {
      setExpandedId(filteredCards[0].id);
    }
  }, [expandedId, filteredCards]);

  return (
    <section className="page">
      <div className="section-heading section-heading--page">
        <div>
          <p className="eyebrow">Теория и устные ответы</p>
          <h1>Карточки для понимания, а не для слепого заучивания</h1>
          <p className="section-copy">
            Открывай краткий смысл, затем полный ответ, и отмечай темы как
            закрытые или требующие повторения.
          </p>
        </div>
      </div>

      <div className="surface surface--spacious">
        {activeTopic && (
          <div className="context-banner">
            <div className="context-banner__copy">
              <span className="meta-pill">Фокус: {activeTopic}</span>
              <p>
                Сейчас показаны только карточки, связанные с этой темой. Так проще
                добить конкретый провал перед зачётом.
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
                href={buildSectionHref("theory")}
              >
                Смотреть всю теорию
              </a>
            </div>
          </div>
        )}

        <div className="theory-toolbar">
          <label className="field field--search">
            <span>
              <MagnifyingGlass
                size={16}
                weight="light"
              />
            </span>
            <input
              className="field__input"
              placeholder="Найти вопрос, термин или формулировку"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>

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

        <div className="theory-grid">
          {filteredCards.length > 0 ? (
            filteredCards.map((card) => {
              const isOpen = expandedId === card.id;
              const mastered = masteredIds.includes(card.id);
              const review = reviewIds.includes(card.id);

              return (
                <article
                  key={card.id}
                  className={`theory-card ${isOpen ? "is-open" : ""}`}
                >
                  <button
                    className="theory-card__head"
                    onClick={() => setExpandedId(isOpen ? null : card.id)}
                    type="button"
                  >
                    <div>
                      <span className="meta-pill meta-pill--muted">{card.category}</span>
                      <h2>{card.question}</h2>
                    </div>
                    <BookOpen
                      size={20}
                      weight="light"
                    />
                  </button>

                  <p className="theory-card__short">{card.shortAnswer}</p>

                  {isOpen && (
                    <div className="theory-card__body">
                      <p>{card.fullAnswer}</p>
                      <div className="memory-hook">
                        <strong>Опора для памяти:</strong>
                        <span>{card.memoryHook}</span>
                      </div>
                    </div>
                  )}

                  <div className="theory-card__footer">
                    <button
                      className={`status-button ${mastered ? "is-active" : ""}`}
                      onClick={() => onMarkMastered(card.id)}
                      type="button"
                    >
                      <CheckCircle
                        size={16}
                        weight="light"
                      />
                      {mastered ? "Знаю" : "Отметить как знаю"}
                    </button>
                    <button
                      className={`status-button ${review ? "is-warning" : ""}`}
                      onClick={() => onMarkReview(card.id, card.category)}
                      type="button"
                    >
                      <Repeat
                        size={16}
                        weight="light"
                      />
                      {review ? "В повторении" : "Нужно повторить"}
                    </button>
                  </div>
                </article>
              );
            })
          ) : (
            <article className="empty-panel">
              <p className="eyebrow">Ничего не найдено</p>
              <h2>Фильтр слишком узкий</h2>
              <p>
                Попробуй сбросить категорию или ввести более короткий запрос.
                Теория здесь ищется по формулировке вопроса и по самому ответу.
              </p>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
