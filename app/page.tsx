
export const dynamic = "force-dynamic";

import { Suspense } from "react";
import clientPromise from "@/lib/mongodb";
import ProjectList from "@/components/ProjectList";
import GitHubStats from "@/components/GitHubStats";
import Terminal from "@/components/Terminal";
import ThemeToggle from "@/components/ThemeToggle";

type Project = {
  _id: string;
  title: string;
  description: string;
  tech: string[];
  githubUrl: string;
  demoUrl: string;
};

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Python",
  "MongoDB",
  "Linux",
  "Tailwind CSS",
];

const learningAreas = [
  {
    number: "01",
    title: "Web Security",
    description:
      "웹 애플리케이션의 취약점을 이해하고 다양한 보안 실습을 통해 분석 능력을 키우고 있습니다.",
    tags: ["XSS", "SQL Injection", "Web Security"],
  },
  {
    number: "02",
    title: "System & Linux",
    description:
      "Linux 환경에서 시스템 구조와 명령어를 익히고 서버 및 네트워크에 대한 이해를 넓히고 있습니다.",
    tags: ["Linux", "Networking", "System"],
  },
  {
    number: "03",
    title: "Development",
    description:
      "웹 기술과 프로그래밍을 활용하여 직접 서비스를 구현하고 개발 경험을 쌓고 있습니다.",
    tags: ["React", "Next.js", "Python"],
  },
];

async function HomeContent() {
  let projects: Project[] = [];

  try {
    const client = await clientPromise;
    const db = client.db("portfolio");

    const data = await db
      .collection("projects")
      .find({})
      .toArray();

    projects = data.map((item) => ({
      _id: item._id.toString(),
      title: item.title,
      description: item.description,
      tech: item.tech ?? [],
      githubUrl: item.githubUrl ?? "",
      demoUrl: item.demoUrl ?? "",
    }));
  } catch (error) {
    console.error("프로젝트 조회 오류:", error);
  }

  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <ThemeToggle />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-neutral-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

          <a
            href="#home"
            className="text-2xl font-bold tracking-tight"
          >
            R<span className="text-blue-600">.</span>
          </a>

          <div className="flex items-center gap-5 text-sm font-medium text-neutral-500 sm:gap-8">
            <a href="#about" className="transition hover:text-blue-600">
              About
            </a>
            <a href="#skills" className="transition hover:text-blue-600">
              Skills
            </a>
            <a href="#projects" className="transition hover:text-blue-600">
              Projects
            </a>
            <a href="#contact" className="transition hover:text-blue-600">
              Contact
            </a>
          </div>

        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="mx-auto flex min-h-[620px] max-w-6xl flex-col justify-center px-6 py-28"
      >
        <div className="mb-8 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-blue-600">
            INFORMATION SECURITY / DEVELOPER
          </p>
        </div>

        <h1 className="text-4xl font-bold leading-[1.3] tracking-tight sm:text-5xl md:text-7xl">
          안녕하세요.
          <br />
          정보보호를 공부하는
          <br />
          <span className="text-neutral-400">
            황승민입니다.
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-sm leading-8 text-neutral-500 sm:text-base">
          중부대학교 정보보호학과에 재학 중이며,
          <br className="hidden sm:block" />
          모의해킹 전문가를 목표로 웹 개발과 정보보안 기술을 학습하고 있습니다.
          <br className="hidden sm:block" />
          직접 구현하고 실습하며 문제를 해결하는 개발자가 되기 위해 노력하고 있습니다.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#projects"
           className="emibold text-white transition hover:bg-blue-700"
          >
            프로젝트 살펴보기 ↗
          </a>

          <a
            href="https://github.com/hryaning"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-neutral-200 px-6 py-3 text-sm font-semibold text-neutral-700 transition hover:border-neutral-900 hover:bg-neutral-50"
          >
            GitHub 방문하기
          </a>
        </div>

        <div className="mt-20 flex flex-wrap gap-x-12 gap-y-5 border-t border-neutral-100 pt-8">
          <div>
            <p className="text-xs text-neutral-400">MAJOR</p>
            <p className="mt-2 text-sm font-semibold">정보보호학과</p>
          </div>

          <div>
            <p className="text-xs text-neutral-400">INTEREST</p>
            <p className="mt-2 text-sm font-semibold">Cyber Security</p>
          </div>

          <div>
            <p className="text-xs text-neutral-400">GOAL</p>
            <p className="mt-2 text-sm font-semibold">Penetration Testing</p>
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="border-y border-neutral-100 bg-neutral-50/70"
      >
        <div className="mx-auto max-w-6xl px-6 py-24">

          <p className="font-mono text-xs tracking-widest text-blue-600">
            01 / ABOUT ME
          </p>

          <div className="mt-8 grid gap-10 md:grid-cols-2">

            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                끊임없이 배우고
                <br />
                직접 경험합니다.
              </h2>
            </div>

            <div>
              <p className="text-sm leading-8 text-neutral-500 sm:text-base">
                현재 Linux, 프로그래밍, 웹 보안 분야를 중심으로 학습하고 있습니다.
                <br />
                이론에만 머무르지 않고 가상 환경과 다양한 실습을 통해 기술을 익히고 있습니다.
                <br />
                또한 여러 개발 프로젝트를 진행하며 실제 문제 해결 경험을 쌓고 있습니다.
              </p>

              <p className="mt-5 text-sm leading-8 text-neutral-500">
                앞으로도 꾸준한 학습과 프로젝트 경험을 통해
                정보보안 분야의 전문성을 갖춘 인재로 성장하고자 합니다.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="mx-auto max-w-6xl px-6 py-24"
      >
        <p className="font-mono text-xs tracking-widest text-blue-600">
          02 / TECH STACK
        </p>

        <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-3xl font-bold tracking-tight">
            Technologies
          </h2>

          <p className="text-sm text-neutral-400">
            학습 및 프로젝트에 활용하는 기술입니다.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {skills.map((skill, index) => (
            <div
              key={skill}
              className="group flex items-center justify-between rounded-xl border border-neutral-200 bg-white p-5 transition hover:border-blue-300 hover:bg-blue-50/40"
            >
              <span className="text-sm font-semibold text-neutral-700 transition group-hover:text-blue-600">
                {skill}
              </span>

              <span className="font-mono text-xs text-neutral-300">
                0{index + 1}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Learning */}
      <section className="border-y border-neutral-100 bg-neutral-50/70">
        <div className="mx-auto max-w-6xl px-6 py-24">

          <p className="font-mono text-xs tracking-widest text-blue-600">
            03 / LEARNING
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight">
            Areas of Interest
          </h2>

          <p className="mt-4 text-sm text-neutral-500">
            현재 관심을 가지고 학습하고 있는 분야입니다.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {learningAreas.map((area) => (
              <article
                key={area.number}
                className="rounded-xl border border-neutral-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-neutral-200/50"
              >
                <p className="font-mono text-xs text-blue-600">
                  {area.number}
                </p>

                <h3 className="mt-6 text-xl font-bold">
                  {area.title}
                </h3>

                <p className="mt-4 min-h-24 text-sm leading-7 text-neutral-500">
                  {area.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {area.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-neutral-100 px-2.5 py-1.5 text-xs text-neutral-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Projects */}
      <ProjectList projects={projects} />
      <GitHubStats />
      <Terminal />
      {/* Contact */}
      <section
        id="contact"
        className="border-t border-neutral-100 bg-neutral-50/70"
      >
        <div className="mx-auto max-w-6xl px-6 py-24">

          <p className="font-mono text-xs tracking-widest text-blue-600">
            05 / CONTACT
          </p>

          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
            함께 성장할 기회를
            <br />
            기다리고 있습니다.
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-neutral-500">
            개발과 정보보안에 관한 다양한 경험과 지식을 공유하고 싶습니다.
            GitHub를 통해 저의 프로젝트와 개발 활동을 확인하실 수 있습니다.
          </p>

          <a
            href="https://github.com/hryaning"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-neutral-900 px-6 py-4 text-sm font-semibold !text-white transition hover:bg-blue-600"
          >
            GitHub 방문하기
            <span>↗</span>
          </a>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">

          <div>
            <p className="text-lg font-bold">
              R<span className="text-blue-600">.</span>
            </p>

            <p className="mt-1 text-xs text-neutral-400">
              Personal Developer Portfolio
            </p>
          </div>

          <p className="text-xs text-neutral-400">
            © {new Date().getFullYear()} Ryan. All rights reserved.
          </p>

          <a
            href="#home"
            className="text-xs font-medium text-neutral-500 transition hover:text-blue-600"
          >
            Back to Top ↑
          </a>

        </div>
      </footer>

    </main>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-white text-sm text-neutral-400">
          페이지를 불러오는 중입니다...
        </main>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
