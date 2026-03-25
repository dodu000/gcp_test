import { FadeInSection } from "@/components/FadeInSection";
import { portfolio } from "@/lib/data";
import { FolderKanban } from "lucide-react";

export function Projects() {
  return (
    <FadeInSection
      id="projects"
      className="scroll-mt-24 bg-slate-50/80 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-2 text-sky-600">
          <FolderKanban className="h-4 w-4" aria-hidden />
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em]">
            Projects
          </h2>
        </div>
        <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          주요 프로젝트
        </p>
        <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-slate-600">
          대표적인 작업 몇 가지를 소개합니다. 자세한 내용은 GitHub 또는 블로그를
          참고해 주세요.
        </p>

        <ul className="mt-12 flex flex-col gap-8 sm:gap-10">
          {portfolio.projects.map((project, index) => (
            <li key={project.title}>
              <FadeInSection delay={index * 0.06}>
                <article className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
                  <h3 className="text-lg font-semibold text-slate-900 sm:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-pretty leading-relaxed text-slate-600">
                    {project.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li key={tech}>
                        <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                          {tech}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </FadeInSection>
            </li>
          ))}
        </ul>
      </div>
    </FadeInSection>
  );
}
