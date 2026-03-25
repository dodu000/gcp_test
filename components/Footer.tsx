import { FadeInSection } from "@/components/FadeInSection";
import { portfolio } from "@/lib/data";
import { ExternalLink, FolderGit2, Mail } from "lucide-react";

const iconClass = "h-5 w-5 shrink-0 text-slate-500 transition-colors group-hover:text-sky-600";

export function Footer() {
  const { contact } = portfolio;
  const emailHref = `mailto:${contact.email}`;
  const displayEmail = contact.emailDisplay ?? contact.email;

  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-slate-200/90 bg-white"
    >
      <FadeInSection className="px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">
          Contact
        </h2>
        <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          연락처 · 소셜
        </p>
        <p className="mt-4 max-w-2xl text-pretty text-slate-600">
          협업·채용 문의는 이메일로 연락 주시거나, 아래 링크에서 더 많은 정보를
          확인할 수 있습니다.
        </p>

        <ul className="mt-10 flex flex-col gap-3 sm:gap-4">
          <li>
            <a
              href={emailHref}
              className="group flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/50 px-4 py-3.5 transition-colors hover:border-sky-200 hover:bg-white sm:px-5"
            >
              <Mail className={iconClass} aria-hidden />
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Email
                </p>
                <p className="text-sm font-medium text-slate-900 sm:text-base">
                  {displayEmail}
                </p>
              </div>
            </a>
          </li>
          <li>
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/50 px-4 py-3.5 transition-colors hover:border-sky-200 hover:bg-white sm:px-5"
            >
              <FolderGit2 className={iconClass} aria-hidden />
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  GitHub
                </p>
                <p className="text-sm font-medium text-slate-900 sm:text-base">
                  프로필 열기
                </p>
              </div>
            </a>
          </li>
          <li>
            <a
              href={contact.secondaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/50 px-4 py-3.5 transition-colors hover:border-sky-200 hover:bg-white sm:px-5"
            >
              <ExternalLink className={iconClass} aria-hidden />
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  {contact.secondaryLabel}
                </p>
                <p className="text-sm font-medium text-slate-900 sm:text-base">
                  링크 열기
                </p>
              </div>
            </a>
          </li>
        </ul>

        <p className="mt-12 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} {portfolio.name}. All rights reserved.
        </p>
      </div>
      </FadeInSection>
    </footer>
  );
}
