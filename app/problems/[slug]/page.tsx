import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProblemWorkspace } from "@/components/problem/workspace";
import type { ResolvedConnection } from "@/components/problem/connections-panel";
import { CATEGORY_BY_ID } from "@/data/categories";
import { ALL_PROBLEMS, getNeighbors, getProblem, leetcodeUrl } from "@/data/problems";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ALL_PROBLEMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const problem = getProblem(slug);
  return { title: problem ? problem.title : "Problem not found" };
}

export default async function ProblemPage({ params }: Params) {
  const { slug } = await params;
  const problem = getProblem(slug);
  if (!problem) notFound();

  const connections: ResolvedConnection[] = (problem.content?.connections ?? []).flatMap((c) => {
    const target = getProblem(c.slug);
    if (!target) return [];
    return [
      {
        slug: target.slug,
        title: target.title,
        difficulty: target.difficulty,
        hasContent: Boolean(target.content),
        sameTemplate: c.sameTemplate,
        whatChanged: c.whatChanged,
      },
    ];
  });

  const { prev, next } = getNeighbors(slug);

  return (
    // useSearchParams (review mode) requires a Suspense boundary
    <Suspense>
      <ProblemWorkspace
        key={problem.slug}
        problem={problem}
        category={CATEGORY_BY_ID[problem.category]}
        leetcodeUrl={leetcodeUrl(problem)}
        connections={connections}
        prev={prev}
        next={next}
      />
    </Suspense>
  );
}
