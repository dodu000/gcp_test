import { FadeInSection } from "@/components/FadeInSection";
import { portfolio } from "@/lib/data";

export function About() {
  return (
    <FadeInSection
      id="about"
      className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">
          About
        </h2>
        <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          기술 스택
        </p>
        <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-slate-600">
          모바일 우선으로 레이아웃을 설계했습니다. 아래는 주로 사용하는 기술입니다.
        </p>
        <ul className="mt-10 flex flex-wrap gap-2.5">
          {portfolio.skills.map((skill) => (
            <li key={skill}>
              <span className="inline-flex rounded-lg border border-slate-200/90 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 shadow-sm">
                {skill}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </FadeInSection>
  );
}
