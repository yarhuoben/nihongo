import { useMemo } from "react";
import { useLearningRecords } from "@/lib/db/learning-queries";

export function useCourseCompletion(): Set<string> {
  const records = useLearningRecords();
  return useMemo(
    () => new Set(records.filter(record => record.type === "course").map(record => record.courseId)),
    [records],
  );
}
