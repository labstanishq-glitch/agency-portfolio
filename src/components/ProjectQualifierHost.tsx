"use client";

import { useCallback, useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { ProjectQualifierModal } from "@/components/ProjectQualifierModal";
import {
  OPEN_PROJECT_QUALIFIER_EVENT,
  PROJECT_QUALIFIER_AUTO_KEY,
  PROJECT_QUALIFIER_DISMISS_KEY,
} from "@/lib/projectQualifier";

const AUTO_OPEN_DELAY_MS = 4000;

function readSession(key: string): boolean {
  try {
    return window.sessionStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

function writeSession(key: string): void {
  try {
    window.sessionStorage.setItem(key, "1");
  } catch {
    /* ignore */
  }
}

export function ProjectQualifierHost() {
  const [open, setOpen] = useState(false);
  const [showPill, setShowPill] = useState(false);

  const openModal = useCallback(() => {
    setOpen(true);
    setShowPill(false);
  }, []);

  const closeModal = useCallback(
    (options?: { showRecoveryPill?: boolean }) => {
      setOpen(false);
      const showRecoveryPill = options?.showRecoveryPill !== false;
      if (showRecoveryPill) {
        writeSession(PROJECT_QUALIFIER_DISMISS_KEY);
        setShowPill(true);
      }
    },
    [],
  );

  useEffect(() => {
    const onOpenEvent = () => openModal();
    window.addEventListener(OPEN_PROJECT_QUALIFIER_EVENT, onOpenEvent);
    return () =>
      window.removeEventListener(OPEN_PROJECT_QUALIFIER_EVENT, onOpenEvent);
  }, [openModal]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const trigger = target.closest("[data-project-qualifier]");
      if (!trigger) return;
      event.preventDefault();
      openModal();
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [openModal]);

  useEffect(() => {
    if (readSession(PROJECT_QUALIFIER_DISMISS_KEY)) {
      setShowPill(true);
      return;
    }
    if (readSession(PROJECT_QUALIFIER_AUTO_KEY)) return;

    let delayTimer: number | undefined;
    let cancelled = false;

    const scheduleAutoOpen = () => {
      if (delayTimer !== undefined) window.clearTimeout(delayTimer);
      delayTimer = window.setTimeout(() => {
        if (cancelled) return;
        writeSession(PROJECT_QUALIFIER_AUTO_KEY);
        openModal();
      }, AUTO_OPEN_DELAY_MS);
    };

    scheduleAutoOpen();

    return () => {
      cancelled = true;
      if (delayTimer !== undefined) window.clearTimeout(delayTimer);
    };
  }, [openModal]);

  return (
    <>
      <ProjectQualifierModal open={open} onClose={closeModal} />
      {!open && showPill ? (
        <button
          type="button"
          onClick={openModal}
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-4 z-[55] inline-flex max-w-[calc(100vw-8rem)] items-center gap-2 rounded-full border border-[#f97316]/35 bg-[#0B0D0F]/95 px-4 py-2.5 text-[0.8125rem] font-medium text-light-cream shadow-[0_8px_28px_rgba(0,0,0,0.35)] backdrop-blur-sm transition-colors hover:border-[#f97316]/55 hover:bg-surface/80 sm:left-6"
          aria-label="Start a project — open project qualifier"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-[#f97316]" aria-hidden />
          <span className="truncate">Start a Project</span>
        </button>
      ) : null}
    </>
  );
}