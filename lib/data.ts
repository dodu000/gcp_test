/**
 * 포트폴리오에 표시되는 모든 텍스트·링크 데이터입니다.
 * 실제 정보로 수정할 때는 이 파일만 편집하면 됩니다.
 */

export type ProjectItem = {
  title: string;
  description: string;
  technologies: string[];
};

export type SocialContact = {
  email: string;
  emailDisplay?: string;
  githubUrl: string;
  /** Blog 또는 LinkedIn 등 하나의 대표 링크 */
  secondaryUrl: string;
  /** 예: "블로그", "LinkedIn" */
  secondaryLabel: string;
};

export const portfolio = {
  name: "이름",
  tagline:
    "안녕하세요! 사용자 경험을 설계하는 프론트엔드 개발자 이름입니다.",
  role: "컴퓨터공학과 학생 · 주니어 개발자",
  skills: ["TypeScript", "React", "Next.js", "Firebase"],
  projects: [
    {
      title: "프로젝트명 1",
      description:
        "서비스 목표와 본인의 역할을 한두 문장으로 요약합니다. 사용한 기술은 technologies 배열에 적습니다.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      title: "프로젝트명 2",
      description:
        "문제 정의, 해결 접근, 성과 중 강조할 내용을 짧게 작성합니다.",
      technologies: ["React", "Firebase", "Framer Motion"],
    },
  ] satisfies ProjectItem[],
  contact: {
    email: "you@example.com",
    emailDisplay: "you@example.com",
    githubUrl: "https://github.com/your-username",
    secondaryUrl: "https://www.linkedin.com/in/your-profile",
    secondaryLabel: "LinkedIn",
  } satisfies SocialContact,
} as const;
