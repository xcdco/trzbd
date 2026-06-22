import { startTransition, useEffect, useState } from "react";
import type { SectionId } from "../types";

const validSections = new Set<SectionId>([
  "home",
  "route",
  "topic",
  "practice",
  "tickets",
  "theory",
  "quiz",
  "toolkit",
  "progress"
]);

function getSectionFromHash(): SectionId {
  const candidate = window.location.hash.replace("#", "") as SectionId;
  return validSections.has(candidate) ? candidate : "home";
}

export function useHashSection() {
  const [section, setSection] = useState<SectionId>(() => getSectionFromHash());

  useEffect(() => {
    const onHashChange = () => {
      startTransition(() => {
        setSection(getSectionFromHash());
      });
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (next: SectionId) => {
    if (next === section) {
      return;
    }

    startTransition(() => {
      setSection(next);
    });
    window.location.hash = next;
  };

  return { section, navigate };
}
