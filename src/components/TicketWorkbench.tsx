import {
  CheckCircle,
  Code,
  ListChecks,
  Question,
  WarningCircle
} from "@phosphor-icons/react";
import { useEffect, useMemo, useState } from "react";
import {
  buildSectionHref,
  buildTopicHref,
  matchesTopic
} from "../data/topicCatalog";
import type { Ticket } from "../types";

interface TicketWorkbenchProps {
  activeTopic: null | string;
  tickets: Ticket[];
  solvedTicketIds: string[];
  onToggleSolved: (ticketId: string) => void;
}

export function TicketWorkbench({
  activeTopic,
  tickets,
  solvedTicketIds,
  onToggleSolved
}: TicketWorkbenchProps) {
  const [activeTicketId, setActiveTicketId] = useState(tickets[0]?.id ?? "");
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const scopedTickets = useMemo(() => {
    if (!activeTopic) {
      return tickets;
    }

    return tickets.filter((ticket) =>
      matchesTopic(
        [
          ticket.label,
          ticket.focus,
          ticket.note,
          ticket.oral.join(" "),
          ...ticket.tasks.map(
            (task) =>
              `${task.title} ${task.prompt} ${task.result} ${task.hints.join(" ")} ${task.plan.join(" ")} ${task.pitfalls.join(" ")} ${task.skeleton}`
          )
        ].join(" "),
        activeTopic
      )
    );
  }, [activeTopic, tickets]);

  useEffect(() => {
    if (scopedTickets.length === 0) {
      setActiveTicketId("");
      return;
    }

    if (!scopedTickets.some((ticket) => ticket.id === activeTicketId)) {
      setActiveTicketId(scopedTickets[0].id);
    }
  }, [activeTicketId, scopedTickets]);

  const activeTicket =
    scopedTickets.find((ticket) => ticket.id === activeTicketId) ?? scopedTickets[0];

  const toggle = (key: string) => {
    setOpenMap((current) => ({ ...current, [key]: !current[key] }));
  };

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

  if (!activeTicket) {
    return (
      <section className="page">
        <div className="section-heading section-heading--page">
          <div>
            <p className="eyebrow">Разбор реальных и похожих билетов</p>
            <h1>По этой теме прямого билета пока не нашлось</h1>
            <p className="section-copy">
              Можно вернуться к карте темы или открыть общий список билетов и добрать
              смежные задачи.
            </p>
          </div>
        </div>

        <article className="surface surface--feature">
          <div className="empty-panel">
            <p className="eyebrow">Фокус не найден</p>
            <h2>{activeTopic ? `Тема: ${activeTopic}` : "Нет активной темы"}</h2>
            <p>
              Не каждая тема вынесена в отдельный билет, но она может жить внутри
              связанного задания. Открой весь раздел или вернись к хабу темы.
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
                href={buildSectionHref("tickets")}
              >
                Открыть все билеты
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
          <p className="eyebrow">Разбор реальных и похожих билетов</p>
          <h1>Смотри структуру ответа, но не теряй режим самостоятельной работы</h1>
          <p className="section-copy">
            Здесь билеты разложены не как готовые ответы, а как шаблон решения:
            постановка задачи, шаги, типичные ошибки и только потом кодовый каркас.
          </p>
        </div>
      </div>

      <div className="ticket-layout">
        <aside className="ticket-sidebar surface surface--compact">
          {activeTopic && (
            <div className="context-banner context-banner--stacked">
              <div className="context-banner__copy">
                <span className="meta-pill">Фокус: {activeTopic}</span>
                <p>Показываем только билеты, где эта тема реально всплывает.</p>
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
                  href={buildSectionHref("tickets")}
                >
                  Весь раздел
                </a>
              </div>
            </div>
          )}

          <p className="eyebrow">Подборка билетов</p>
          <div className="ticket-tabs">
            {scopedTickets.map((ticket) => {
              const solved = solvedTicketIds.includes(ticket.id);

              return (
                <button
                  key={ticket.id}
                  className={`ticket-tab ${
                    activeTicket.id === ticket.id ? "is-active" : ""
                  }`}
                  onClick={() => setActiveTicketId(ticket.id)}
                  type="button"
                >
                  <div>
                    <strong>{ticket.label}</strong>
                    <span>{ticket.focus}</span>
                  </div>
                  {solved && (
                    <CheckCircle
                      size={18}
                      weight="light"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        <article className="surface surface--feature">
          <div className="ticket-header">
            <div>
              <p className="eyebrow">{activeTicket.label}</p>
              <h2>{activeTicket.focus}</h2>
              <p className="section-copy">{activeTicket.note}</p>
            </div>
            <button
              className="button button--secondary"
              onClick={() => onToggleSolved(activeTicket.id)}
              type="button"
            >
              <CheckCircle
                size={18}
                weight="light"
              />
              {solvedTicketIds.includes(activeTicket.id)
                ? "Снять отметку"
                : "Засчитать билет"}
            </button>
          </div>

          <div className="ticket-task-list">
            {activeTicket.tasks.map((task) => {
              const hintKey = `${task.id}:hints`;
              const planKey = `${task.id}:plan`;
              const pitfallKey = `${task.id}:pitfalls`;
              const codeKey = `${task.id}:code`;

              return (
                <article
                  key={task.id}
                  className="ticket-task"
                >
                  <div className="ticket-task__top">
                    <div>
                      <p className="ticket-task__eyebrow">{task.title}</p>
                      <h3>{task.prompt}</h3>
                    </div>
                    <span className="meta-pill">{task.result}</span>
                  </div>

                  <div className="reveal-row">
                    <button
                      className={`reveal-chip ${openMap[hintKey] ? "is-active" : ""}`}
                      onClick={() => toggle(hintKey)}
                      type="button"
                    >
                      <Question
                        size={14}
                        weight="light"
                      />
                      Подсказки
                    </button>
                    <button
                      className={`reveal-chip ${openMap[planKey] ? "is-active" : ""}`}
                      onClick={() => toggle(planKey)}
                      type="button"
                    >
                      <ListChecks
                        size={14}
                        weight="light"
                      />
                      План
                    </button>
                    <button
                      className={`reveal-chip ${
                        openMap[pitfallKey] ? "is-active" : ""
                      }`}
                      onClick={() => toggle(pitfallKey)}
                      type="button"
                    >
                      <WarningCircle
                        size={14}
                        weight="light"
                      />
                      Ошибки
                    </button>
                    <button
                      className={`reveal-chip ${openMap[codeKey] ? "is-active" : ""}`}
                      onClick={() => toggle(codeKey)}
                      type="button"
                    >
                      <Code
                        size={14}
                        weight="light"
                      />
                      Скелет кода
                    </button>
                  </div>

                  {openMap[hintKey] && (
                    <div className="content-box">
                      <p className="content-box__title">Подсказки</p>
                      <ul>
                        {task.hints.map((hint) => (
                          <li key={hint}>{hint}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {openMap[planKey] && (
                    <div className="content-box">
                      <p className="content-box__title">Пошаговый план</p>
                      <ol>
                        {task.plan.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {openMap[pitfallKey] && (
                    <div className="content-box">
                      <p className="content-box__title">Частые ошибки</p>
                      <ul>
                        {task.pitfalls.map((pitfall) => (
                          <li key={pitfall}>{pitfall}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {openMap[codeKey] && (
                    <div className="content-box">
                      <p className="content-box__title">Опорный каркас</p>
                      <button
                        className={`inline-copy ${copiedId === task.id ? "is-active" : ""}`}
                        onClick={() => handleCopy(task.id, task.skeleton)}
                        type="button"
                      >
                        {copiedId === task.id ? "Скопировано" : "Скопировать"}
                      </button>
                      <pre>{task.skeleton}</pre>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="content-box">
            <p className="content-box__title">Что могут спросить устно после решения</p>
            <ul>
              {activeTicket.oral.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
