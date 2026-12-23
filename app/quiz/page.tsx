import type { Metadata } from "next";
import { QuizApp } from "@/components/quiz/quiz-app";

export const metadata: Metadata = { title: "Quiz" };

export default function QuizPage() {
  return <QuizApp />;
}
