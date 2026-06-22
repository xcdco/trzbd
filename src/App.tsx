import { useEffect } from "react";
import { HomeOverview } from "./components/HomeOverview";
import { PracticeStudio } from "./components/PracticeStudio";
import { ProgressHub } from "./components/ProgressHub";
import { QuizArena } from "./components/QuizArena";
import { ShellNav } from "./components/ShellNav";
import { StudyRoute } from "./components/StudyRoute";
import { TheoryVault } from "./components/TheoryVault";
import { TicketWorkbench } from "./components/TicketWorkbench";
import { TopicSpotlight } from "./components/TopicSpotlight";
import { ToolkitDesk } from "./components/ToolkitDesk";
import {
  examChecklist,
  navItems,
  practiceTemplates,
  quizQuestions,
  studyTracks,
  theoryCards,
  tickets,
  toolkitCards
} from "./data/content";
import { buildTopicHref } from "./data/topicCatalog";
import { useHashSection } from "./hooks/useHashSection";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { ProgressState } from "./types";

function createInitialProgress(): ProgressState {
  return {
    completedTracks: [],
    masteredTheory: [],
    reviewTheory: [],
    solvedTickets: [],
    solvedVariants: 0,
    quizCorrect: 0,
    quizTotal: 0,
    notes: "",
    weakTopics: [],
    checklist: Object.fromEntries(
      examChecklist.map((item) => [item.id, false])
    ) as Record<string, boolean>
  };
}

export default function App() {
  const { section, navigate } = useHashSection();
  const topicParam =
    typeof window === "undefined"
      ? null
      : new URLSearchParams(window.location.search).get("topic");
  const [progress, setProgress] = useLocalStorage<ProgressState>(
    "trzbd-prep-react-progress",
    createInitialProgress()
  );

  useEffect(() => {
    setProgress((current) => {
      const nextChecklist = { ...current.checklist };
      let changed = false;

      for (const item of examChecklist) {
        if (!(item.id in nextChecklist)) {
          nextChecklist[item.id] = false;
          changed = true;
        }
      }

      return changed ? { ...current, checklist: nextChecklist } : current;
    });
  }, [setProgress]);

  const readiness = Math.round(
    (
      (progress.completedTracks.length / studyTracks.length) * 0.24 +
      (progress.masteredTheory.length / theoryCards.length) * 0.28 +
      (progress.solvedTickets.length / tickets.length) * 0.18 +
      (Math.min(progress.solvedVariants, practiceTemplates.length) /
        practiceTemplates.length) *
        0.2 +
      ((progress.quizTotal === 0
        ? 0
        : progress.quizCorrect / progress.quizTotal) *
        0.1)
    ) *
      100
  );

  const toggleTrack = (trackId: string) => {
    setProgress((current) => {
      const exists = current.completedTracks.includes(trackId);
      return {
        ...current,
        completedTracks: exists
          ? current.completedTracks.filter((id) => id !== trackId)
          : [...current.completedTracks, trackId]
      };
    });
  };

  const handleSolvedVariant = (templateId: string) => {
    setProgress((current) => ({
      ...current,
      solvedVariants: current.solvedVariants + 1,
      weakTopics: current.weakTopics.filter(
        (topic) =>
          !practiceTemplates.find((item) => item.id === templateId)?.focus.includes(topic)
      )
    }));
  };

  const handleFlagWeakTopics = (topics: string[]) => {
    setProgress((current) => ({
      ...current,
      weakTopics: Array.from(new Set([...topics, ...current.weakTopics])).slice(0, 12)
    }));
  };

  const handleToggleSolvedTicket = (ticketId: string) => {
    setProgress((current) => {
      const exists = current.solvedTickets.includes(ticketId);
      return {
        ...current,
        solvedTickets: exists
          ? current.solvedTickets.filter((id) => id !== ticketId)
          : [...current.solvedTickets, ticketId]
      };
    });
  };

  const handleMarkMastered = (cardId: string) => {
    setProgress((current) => ({
      ...current,
      masteredTheory: current.masteredTheory.includes(cardId)
        ? current.masteredTheory
        : [...current.masteredTheory, cardId],
      reviewTheory: current.reviewTheory.filter((id) => id !== cardId)
    }));
  };

  const handleMarkReview = (cardId: string, category: string) => {
    setProgress((current) => ({
      ...current,
      reviewTheory: current.reviewTheory.includes(cardId)
        ? current.reviewTheory
        : [...current.reviewTheory, cardId],
      weakTopics: Array.from(new Set([category, ...current.weakTopics])).slice(0, 12)
    }));
  };

  const handleQuizAnswer = (correct: boolean, category: string) => {
    setProgress((current) => ({
      ...current,
      quizCorrect: current.quizCorrect + (correct ? 1 : 0),
      quizTotal: current.quizTotal + 1,
      weakTopics: correct
        ? current.weakTopics
        : Array.from(new Set([category, ...current.weakTopics])).slice(0, 12)
    }));
  };

  const handleToggleChecklist = (id: string) => {
    setProgress((current) => ({
      ...current,
      checklist: {
        ...current.checklist,
        [id]: !current.checklist[id]
      }
    }));
  };

  const handleResetProgress = () => {
    const shouldReset = window.confirm(
      "Сбросить весь локальный прогресс по подготовке? Это удалит отметки, заметки и статистику в текущем браузере."
    );

    if (!shouldReset) {
      return;
    }

    setProgress(createInitialProgress());
  };

  const handleExportProgress = async () => {
    const exportText = [
      "ТРЗБД Prep Lab — мой прогресс",
      `Маршрут: ${progress.completedTracks.length}/${studyTracks.length}`,
      `Теория: ${progress.masteredTheory.length}/${theoryCards.length}`,
      `Билеты: ${progress.solvedTickets.length}/${tickets.length}`,
      `Варианты: ${progress.solvedVariants}`,
      `Квизы: ${progress.quizCorrect}/${progress.quizTotal}`,
      "",
      `Слабые темы: ${
        progress.weakTopics.length > 0
          ? progress.weakTopics.join(", ")
          : "не отмечены"
      }`,
      "",
      "Заметки:",
      progress.notes || "пока пусто"
    ].join("\n");

    try {
      await navigator.clipboard.writeText(exportText);
    } catch {
      return;
    }
  };

  const renderSection = () => {
    switch (section) {
      case "home":
        return (
          <HomeOverview
            readiness={readiness}
            masteredTheory={progress.masteredTheory.length}
            solvedVariants={progress.solvedVariants}
            completedTracks={progress.completedTracks.length}
            totalTracks={studyTracks.length}
            totalTheory={theoryCards.length}
            totalVariants={practiceTemplates.length}
            weakTopics={progress.weakTopics}
            onNavigate={navigate}
          />
        );
      case "route":
        return (
          <StudyRoute
            tracks={studyTracks}
            completedTrackIds={progress.completedTracks}
            getTopicHref={buildTopicHref}
            onToggleTrack={toggleTrack}
          />
        );
      case "topic":
        return (
          <TopicSpotlight
            topic={topicParam}
            tracks={studyTracks}
            theoryCards={theoryCards}
            practiceTemplates={practiceTemplates}
            tickets={tickets}
            toolkitCards={toolkitCards}
            onNavigate={navigate}
          />
        );
      case "practice":
        return (
          <PracticeStudio
            activeTopic={topicParam}
            templates={practiceTemplates}
            onSolvedVariant={(template) => handleSolvedVariant(template.id)}
            onFlagWeakTopics={handleFlagWeakTopics}
          />
        );
      case "tickets":
        return (
          <TicketWorkbench
            activeTopic={topicParam}
            tickets={tickets}
            solvedTicketIds={progress.solvedTickets}
            onToggleSolved={handleToggleSolvedTicket}
          />
        );
      case "theory":
        return (
          <TheoryVault
            activeTopic={topicParam}
            cards={theoryCards}
            masteredIds={progress.masteredTheory}
            reviewIds={progress.reviewTheory}
            onMarkMastered={handleMarkMastered}
            onMarkReview={handleMarkReview}
          />
        );
      case "quiz":
        return (
          <QuizArena
            questions={quizQuestions}
            theoryCards={theoryCards}
            onAnswer={handleQuizAnswer}
          />
        );
      case "toolkit":
        return (
          <ToolkitDesk
            activeTopic={topicParam}
            cards={toolkitCards}
          />
        );
      case "progress":
        return (
          <ProgressHub
            progress={progress}
            checklistItems={examChecklist}
            totalTracks={studyTracks.length}
            totalTheory={theoryCards.length}
            totalTickets={tickets.length}
            onExportProgress={handleExportProgress}
            onResetProgress={handleResetProgress}
            onToggleChecklist={handleToggleChecklist}
            onNotesChange={(value) =>
              setProgress((current) => ({ ...current, notes: value }))
            }
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-shell">
      <a
        className="skip-link"
        href="#main"
      >
        Перейти к содержимому
      </a>
      <div className="app-shell__grain" />
      <ShellNav
        items={navItems}
        active={section}
        readiness={readiness}
        solvedVariants={progress.solvedVariants}
        masteredTheory={progress.masteredTheory.length}
        onNavigate={navigate}
      />
      <main
        id="main"
        className="app-shell__content"
      >
        {renderSection()}
      </main>
    </div>
  );
}
