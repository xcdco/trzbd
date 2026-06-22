import {
  ArrowRight,
  BookOpen,
  Cards,
  CheckCircle,
  Files,
  FloppyDiskBack,
  GraduationCap,
  Lightning,
  Question,
  Target
} from "@phosphor-icons/react";
import { useMemo } from "react";
import {
  buildSectionHref,
  buildTopicHref,
  getTopicDefinition,
  getTopicSectionHint,
  matchesTopic
} from "../data/topicCatalog";
import type {
  PracticeTemplate,
  SectionId,
  StudyTrack,
  TheoryCard,
  Ticket,
  ToolkitCard
} from "../types";

interface TopicSpotlightProps {
  topic: null | string;
  tracks: StudyTrack[];
  theoryCards: TheoryCard[];
  practiceTemplates: PracticeTemplate[];
  tickets: Ticket[];
  toolkitCards: ToolkitCard[];
  onNavigate: (section: SectionId) => void;
}

const sectionLabels: Record<SectionId, string> = {
  home: "Главная",
  route: "Маршрут",
  topic: "Тема",
  practice: "Практика",
  tickets: "Билеты",
  theory: "Теория",
  quiz: "Проверка",
  toolkit: "Шаблоны",
  progress: "Прогресс"
};

export function TopicSpotlight({
  topic,
  tracks,
  theoryCards,
  practiceTemplates,
  tickets,
  toolkitCards,
  onNavigate
}: TopicSpotlightProps) {
  const definition = topic ? getTopicDefinition(topic) : null;

  const matchingTracks = useMemo(() => {
    if (!topic) {
      return [];
    }

    return tracks.filter(
      (track) =>
        track.topics.includes(topic) ||
        matchesTopic(
          `${track.title} ${track.summary} ${track.outcomes.join(" ")} ${track.drills.join(" ")}`,
          topic
        )
    );
  }, [topic, tracks]);

  const matchingTheory = useMemo(() => {
    if (!topic) {
      return [];
    }

    return theoryCards.filter((card) =>
      matchesTopic(
        `${card.category} ${card.question} ${card.shortAnswer} ${card.fullAnswer} ${card.memoryHook}`,
        topic
      )
    );
  }, [theoryCards, topic]);

  const matchingPractice = useMemo(() => {
    if (!topic || !definition) {
      return [];
    }

    return practiceTemplates.filter((template) => {
      const byText = matchesTopic(
        `${template.title} ${template.promptA} ${template.promptB} ${template.followUps.join(" ")} ${template.checklist.join(" ")} ${template.tips.join(" ")}`,
        topic
      );
      const byFocus =
        definition.practiceFocus.length > 0 &&
        template.focus.some((focus) => definition.practiceFocus.includes(focus));

      return byText || byFocus;
    });
  }, [definition, practiceTemplates, topic]);

  const matchingTickets = useMemo(() => {
    if (!topic) {
      return [];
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
        topic
      )
    );
  }, [tickets, topic]);

  const matchingToolkit = useMemo(() => {
    if (!topic) {
      return [];
    }

    return toolkitCards.filter((card) =>
      matchesTopic(
        `${card.title} ${card.goal} ${card.steps.join(" ")} ${card.snippet} ${card.tips.join(" ")}`,
        topic
      )
    );
  }, [toolkitCards, topic]);

  const primaryTrack = useMemo(() => {
    if (!topic) {
      return null;
    }

    return (
      matchingTracks.find((track) => track.topics.includes(topic)) ??
      matchingTracks[0] ??
      null
    );
  }, [matchingTracks, topic]);

  const relatedTopics = useMemo(() => {
    if (!primaryTrack && !topic) {
      return [];
    }

    const ordered = primaryTrack?.topics ?? [topic ?? ""];
    return ordered.filter(Boolean);
  }, [primaryTrack, topic]);

  if (!topic || !definition) {
    return (
      <section className="page">
        <article className="surface surface--feature topic-empty">
          <p className="eyebrow">Тема не выбрана</p>
          <h1>Открой тему из маршрута, чтобы включить режим прицельной подготовки</h1>
          <p className="section-copy">
            На экране темы собираются теория, практика, билеты и шаблоны именно по
            тому узлу, который ты хочешь добить отдельно.
          </p>
          <div className="hero-actions">
            <button
              className="button button--primary"
              onClick={() => onNavigate("route")}
              type="button"
            >
              Вернуться к маршруту
            </button>
          </div>
        </article>
      </section>
    );
  }

  const hintSection = getTopicSectionHint(topic);
  const actionCards = [
    {
      id: "theory",
      title: "Теория по теме",
      copy:
        matchingTheory.length > 0
          ? `${matchingTheory.length} карточек с короткими и полными ответами.`
          : "Сразу перейти к устным вопросам и смежным определениям.",
      href: buildSectionHref("theory", topic),
      cta: "Открыть теорию",
      icon: (
        <BookOpen
          size={18}
          weight="light"
        />
      )
    },
    {
      id: "practice",
      title: "Практика в Jupyter",
      copy:
        matchingPractice.length > 0
          ? `${matchingPractice.length} варианта с чек-листом, подсказками и добивающими вопросами.`
          : "Перейти в общий тренажёр и добить тему через соседние практики.",
      href: buildSectionHref("practice", topic),
      cta: "Открыть практику",
      icon: (
        <Lightning
          size={18}
          weight="light"
        />
      )
    },
    {
      id: "tickets",
      title: "Разбор билетов",
      copy:
        matchingTickets.length > 0
          ? `${matchingTickets.length} билета с планом, ошибками и кодовым каркасом.`
          : "Открыть похожие билеты и посмотреть, где тема всплывает в связке с другими.",
      href: buildSectionHref("tickets", topic),
      cta: "Открыть билеты",
      icon: (
        <Question
          size={18}
          weight="light"
        />
      )
    },
    {
      id: "toolkit",
      title: "Шаблоны и опоры",
      copy:
        matchingToolkit.length > 0
          ? `${matchingToolkit.length} кратких конспектов и сниппетов для быстрого повторения.`
          : "Открыть общую библиотеку опор, чтобы не вспоминать алгоритм с нуля.",
      href: buildSectionHref("toolkit", topic),
      cta: "Открыть шаблоны",
      icon: (
        <Cards
          size={18}
          weight="light"
        />
      )
    }
  ] as const;

  const studySteps = [
    {
      title: "Понять суть",
      icon: (
        <GraduationCap
          size={18}
          weight="light"
        />
      ),
      points:
        primaryTrack?.outcomes.slice(0, 3) ??
        matchingTheory.slice(0, 3).map((card) => card.question)
    },
    {
      title: "Проговорить вслух",
      icon: (
        <Target
          size={18}
          weight="light"
        />
      ),
      points:
        primaryTrack?.drills.slice(0, 3) ??
        matchingTheory.slice(0, 3).map((card) => card.shortAnswer)
    },
    {
      title: "Закрепить на практике",
      icon: (
        <CheckCircle
          size={18}
          weight="light"
        />
      ),
      points: [
        matchingPractice.length > 0
          ? `Реши минимум ${Math.min(2, matchingPractice.length)} практических сценария по теме.`
          : "Возьми соседний практический вариант и отследи, где тема всплывает внутри решения.",
        matchingTickets.length > 0
          ? `Открой ${matchingTickets[0].label} и проговори план ответа до кода.`
          : "Проверь похожие билеты, чтобы тема не осталась только определением.",
        matchingToolkit.length > 0
          ? `Скопируй опорный сниппет и восстанови алгоритм без подсказок.`
          : "Зафиксируй для себя 3-4 шага решения в заметках перед зачётом."
      ]
    }
  ];

  return (
    <section className="page">
      <article className="surface surface--feature topic-hero">
        <div className="topic-hero__main">
          <p className="eyebrow">Фокус по теме</p>
          <h1>{definition.topic}</h1>
          <p className="topic-hero__headline">{definition.headline}</p>
          <p className="section-copy">{definition.description}</p>

          <div className="hero-actions">
            <a
              className="button button--primary"
              href={buildSectionHref(hintSection, topic)}
            >
              Начать с раздела «{sectionLabels[hintSection]}»
              <span className="button__icon">
                <ArrowRight
                  size={16}
                  weight="light"
                />
              </span>
            </a>
            <a
              className="button button--secondary"
              href={buildSectionHref("tickets", topic)}
            >
              Посмотреть билеты по теме
            </a>
            <button
              className="button button--secondary"
              onClick={() => onNavigate("route")}
              type="button"
            >
              К маршруту
            </button>
          </div>
        </div>

        <div className="topic-hero__stats">
          <div className="topic-stat">
            <GraduationCap
              size={20}
              weight="light"
            />
            <div>
              <strong>{matchingTracks.length}</strong>
              <span>маршрутных модулей</span>
            </div>
          </div>
          <div className="topic-stat">
            <BookOpen
              size={20}
              weight="light"
            />
            <div>
              <strong>{matchingTheory.length}</strong>
              <span>теоретических карточек</span>
            </div>
          </div>
          <div className="topic-stat">
            <Lightning
              size={20}
              weight="light"
            />
            <div>
              <strong>{matchingPractice.length}</strong>
              <span>практических вариантов</span>
            </div>
          </div>
          <div className="topic-stat">
            <Files
              size={20}
              weight="light"
            />
            <div>
              <strong>{matchingToolkit.length}</strong>
              <span>опорных шаблонов</span>
            </div>
          </div>
        </div>
      </article>

      <article className="surface surface--spacious">
        <div className="section-heading section-heading--tight">
          <div>
            <p className="eyebrow">Навигация по теме</p>
            <h2>Переключайся между соседними подтемами и иди по короткому плану</h2>
          </div>
          <Target
            size={18}
            weight="light"
          />
        </div>

        <div className="topic-switchboard">
          {relatedTopics.map((item) => (
            <a
              key={item}
              className={`topic-pill ${item === topic ? "topic-pill--current" : ""}`}
              href={buildTopicHref(item)}
              aria-current={item === topic ? "page" : undefined}
            >
              {item}
            </a>
          ))}
        </div>

        <div className="topic-step-grid">
          {studySteps.map((step) => (
            <article
              key={step.title}
              className="topic-step"
            >
              <div className="topic-step__head">
                <span className="topic-step__icon">{step.icon}</span>
                <h3>{step.title}</h3>
              </div>
              <ul>
                {step.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </article>

      <div className="quick-grid topic-action-grid">
        {actionCards.map((card) => (
          <a
            key={card.id}
            className="quick-card topic-action-card"
            href={card.href}
          >
            <span className="quick-card__icon">{card.icon}</span>
            <strong>{card.title}</strong>
            <p>{card.copy}</p>
            <span className="topic-action-card__cta">
              {card.cta}
              <ArrowRight
                size={14}
                weight="light"
              />
            </span>
          </a>
        ))}
      </div>

      <div className="topic-grid">
        <article className="surface surface--spacious topic-section">
          <div className="section-heading section-heading--tight">
            <div>
              <p className="eyebrow">Где это в маршруте</p>
              <h2>Что именно нужно пройти по теме</h2>
            </div>
            <a
              className="ghost-inline"
              href={buildSectionHref("route")}
            >
              Весь маршрут
            </a>
          </div>

          {matchingTracks.length > 0 ? (
            <div className="topic-list">
              {matchingTracks.map((track) => (
                <article
                  key={track.id}
                  className="topic-resource"
                >
                  <h3>{track.title}</h3>
                  <p>{track.summary}</p>
                  <div className="pill-row pill-row--tight">
                    {track.topics.map((item) => (
                      <a
                        key={item}
                        className={`topic-pill ${item === topic ? "topic-pill--current" : ""}`}
                        href={buildTopicHref(item)}
                        aria-current={item === topic ? "page" : undefined}
                      >
                        {item}
                      </a>
                    ))}
                  </div>
                  <div className="topic-resource__columns">
                    <div className="content-box">
                      <p className="content-box__title">Что понять</p>
                      <ul>
                        {track.outcomes.slice(0, 3).map((outcome) => (
                          <li key={outcome}>{outcome}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="content-box">
                      <p className="content-box__title">Что проговорить вслух</p>
                      <ul>
                        {track.drills.slice(0, 3).map((drill) => (
                          <li key={drill}>{drill}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-note">
              Для этой темы отдельного маршрутного блока не нашлось, но ниже всё равно
              собраны теория, практика и опоры по совпадениям.
            </p>
          )}
        </article>

        <article className="surface surface--spacious topic-section">
          <div className="section-heading section-heading--tight">
            <div>
              <p className="eyebrow">Теория</p>
              <h2>Что нужно суметь объяснить</h2>
            </div>
            <a
              className="ghost-inline"
              href={buildSectionHref("theory", topic)}
            >
              Вся теория по теме
            </a>
          </div>

          {matchingTheory.length > 0 ? (
            <div className="topic-list">
              {matchingTheory.slice(0, 6).map((card) => (
                <article
                  key={card.id}
                  className="topic-resource"
                >
                  <span className="meta-pill meta-pill--muted">{card.category}</span>
                  <h3>{card.question}</h3>
                  <p>{card.shortAnswer}</p>
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-note">
              Отдельной карточки по этой теме не нашлось. Открой общий раздел теории:
              там уже включится фильтр по теме и покажет ближайшие совпадения.
            </p>
          )}
        </article>

        <article className="surface surface--spacious topic-section">
          <div className="section-heading section-heading--tight">
            <div>
              <p className="eyebrow">Практика и билеты</p>
              <h2>Где тема встречается в решении задач</h2>
            </div>
            <FloppyDiskBack
              size={18}
              weight="light"
            />
          </div>

          <div className="topic-list">
            <article className="topic-resource">
              <div className="topic-resource__topline">
                <h3>Практические сценарии</h3>
                <span className="meta-pill meta-pill--muted">
                  {matchingPractice.length}
                </span>
              </div>
              <p>
                {matchingPractice.length > 0
                  ? "Здесь собраны варианты, где эта тема уже встроена в тренировочный билет."
                  : "Явных практических вариантов по теме нет, но можно открыть общий тренажёр с включённым фокусом по теме."}
              </p>
              {matchingPractice.length > 0 && (
                <div className="content-box">
                  <p className="content-box__title">С чего начать</p>
                  <ul>
                    {matchingPractice.slice(0, 3).map((template) => (
                      <li key={template.id}>{template.title}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="topic-resource__footer">
                <a
                  className="button button--secondary button--small"
                  href={buildSectionHref("practice", topic)}
                >
                  Открыть практику
                </a>
              </div>
            </article>

            <article className="topic-resource">
              <div className="topic-resource__topline">
                <h3>Похожие билеты</h3>
                <span className="meta-pill meta-pill--muted">
                  {matchingTickets.length}
                </span>
              </div>
              <p>
                {matchingTickets.length > 0
                  ? "Используй билеты как проверку: сначала план ответа, потом ошибки и только потом кодовый каркас."
                  : "Если билеты не нашлись напрямую, всё равно стоит открыть похожие задачи и проверить, где тема стыкуется с другими блоками курса."}
              </p>
              {matchingTickets.length > 0 && (
                <div className="content-box">
                  <p className="content-box__title">Что взять первым</p>
                  <ul>
                    {matchingTickets.slice(0, 3).map((ticketItem) => (
                      <li key={ticketItem.id}>
                        {ticketItem.label}: {ticketItem.focus}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="topic-resource__footer">
                <a
                  className="button button--secondary button--small"
                  href={buildSectionHref("tickets", topic)}
                >
                  Открыть билеты
                </a>
              </div>
            </article>
          </div>
        </article>

        <article className="surface surface--spacious topic-section">
          <div className="section-heading section-heading--tight">
            <div>
              <p className="eyebrow">Опоры</p>
              <h2>Короткие шаблоны и каркасы</h2>
            </div>
            <a
              className="ghost-inline"
              href={buildSectionHref("toolkit", topic)}
            >
              Вся библиотека опор
            </a>
          </div>

          {matchingToolkit.length > 0 ? (
            <div className="topic-list">
              {matchingToolkit.slice(0, 4).map((card) => (
                <article
                  key={card.id}
                  className="topic-resource"
                >
                  <h3>{card.title}</h3>
                  <p>{card.goal}</p>
                  <div className="content-box">
                    <p className="content-box__title">Первые шаги</p>
                    <ol>
                      {card.steps.slice(0, 3).map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-note">
              Для этой темы пока нет отдельного шаблона, но раздел “Шаблоны” откроется
              уже с фильтром и покажет ближайшие опоры по смыслу.
            </p>
          )}
        </article>
      </div>
    </section>
  );
}
