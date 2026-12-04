import { createFileRoute } from "@tanstack/react-router";
import { LessonView } from "@/components/pages/LessonView";
import { getLesson } from "@/lib/lessons";
import { NO_INDEX, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/lesson/$slug")({
  head: ({ params }) => {
    const lesson = getLesson(params.slug);
    return {
      meta: lesson
        ? pageMeta(
            `${lesson.title}: SAT ${lesson.category === "Strategy" || lesson.category === "Math" ? lesson.category : "Reading and Writing"} Lesson | Preplira`,
            `${lesson.summary} A free SAT lesson with worked examples and practice checks.`,
          )
        : [{ title: "Lesson not found | Preplira" }, NO_INDEX],
    };
  },
  component: LessonPage,
});

function LessonPage() {
  const { slug } = Route.useParams();
  return <LessonView key={slug} slug={slug} />;
}
