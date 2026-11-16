import { useEffect, useState } from "react";
import {
  BOOKMARK_KEY,
  LAB_EVENT,
  readBookmarks,
  readReviewProgress,
  REVIEW_KEY,
  writeLabValue,
} from "@/lib/training";

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  useEffect(() => {
    const update = () => setBookmarks(readBookmarks());
    update();
    window.addEventListener(LAB_EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(LAB_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, []);
  return {
    bookmarks,
    toggle: (id: string) => {
      const current = readBookmarks();
      writeLabValue(
        BOOKMARK_KEY,
        current.includes(id) ? current.filter((key) => key !== id) : [...current, id],
      );
    },
  };
}
export function useReviewProgress() {
  const [progress, setProgress] = useState(readReviewProgress);
  useEffect(() => {
    const update = () => setProgress(readReviewProgress());
    update();
    window.addEventListener(LAB_EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(LAB_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, []);
  return { progress, update: (next: typeof progress) => writeLabValue(REVIEW_KEY, next) };
}
