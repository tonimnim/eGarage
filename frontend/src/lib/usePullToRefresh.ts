"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

const PULL_THRESHOLD = 70; // px before refresh fires
const MAX_PULL = 120;

type Options = {
  /** Called when the user pulls past threshold and releases. */
  onRefresh: () => Promise<void> | void;
  /** Disable the gesture (e.g. on desktop). */
  enabled?: boolean;
};

type State = {
  /** Current visual pull offset (0..MAX_PULL), driven by the gesture. */
  pullDistance: number;
  /** True while `onRefresh` is in flight. */
  isRefreshing: boolean;
};

/**
 * Pull-to-refresh on a custom scroll container.
 * Returns a ref to attach to the scrollable element + visual state for
 * rendering an indicator at the top.
 */
export function usePullToRefresh<T extends HTMLElement>({
  onRefresh,
  enabled = true,
}: Options): { ref: RefObject<T | null> } & State {
  const ref = useRef<T | null>(null);
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const startYRef = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    function onTouchStart(e: TouchEvent) {
      if (!el || el.scrollTop > 0 || isRefreshing) return;
      startYRef.current = e.touches[0].clientY;
    }

    function onTouchMove(e: TouchEvent) {
      if (startYRef.current == null || isRefreshing) return;
      const dy = e.touches[0].clientY - startYRef.current;
      if (dy <= 0) {
        setPullDistance(0);
        return;
      }
      // Resistance curve so the pull slows as it gets longer.
      const eased = Math.min(MAX_PULL, dy / 1.6);
      setPullDistance(eased);
    }

    async function onTouchEnd() {
      if (startYRef.current == null) return;
      const distance = pullDistance;
      startYRef.current = null;

      if (distance >= PULL_THRESHOLD && !isRefreshing) {
        setIsRefreshing(true);
        setPullDistance(PULL_THRESHOLD); // hold the indicator open
        try {
          await onRefresh();
        } finally {
          setIsRefreshing(false);
          setPullDistance(0);
        }
      } else {
        setPullDistance(0);
      }
    }

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    el.addEventListener("touchend", onTouchEnd);

    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, [enabled, isRefreshing, onRefresh, pullDistance]);

  return { ref, pullDistance, isRefreshing };
}
