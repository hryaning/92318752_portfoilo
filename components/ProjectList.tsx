
"use client";

import { useMemo, useState } from "react";

type Project = {
  _id: string;
  title: string;
  description: string;
  tech: string[];
  githubUrl: string;
  demoUrl: string;
};

export default function ProjectList({
  projects,
}: {
  projects: Project[];
}) {
  const [search, setSearch] = useState("");
  const [selectedTech, setSelectedTech] = useState("전체");

  // 프로젝트에 등록된 기술 목록 자동 추출
  const technologies = useMemo(() => {
    const allTech = projects.flatMap((project) => project.tech ?? []);
    return ["전체", ...Array.from(new Set(allTech))];
  }, [projects]);

  // 검색어 및 기술 필터 적용
  const filteredProjects = projects.filter((project) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      project.title.toLowerCase().includes(keyword) ||
      project.description.toLowerCase().includes(keyword) ||
      project.tech.some((tech) =>
        tech.toLowerCase().includes(keyword),
      );

    const matchesTech =
      selectedTech === "전체" ||
      project.tech.includes(selectedTech);

    return matchesSearch && matchesTech;
  });

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <p className="font-mono text-xs tracking-widest text-blue-600">
        04 / PROJECTS
      </p>

      <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <h2 className="text-3xl font-bold tracking-tight">
          Selected Projects
        </h2>

        <p className="text-sm text-neutral-400">
          학습과 개발 과정에서 진행한 프로젝트입니다.
        </p>
      </div>

      {/* 검색창 */}
      <div className="mt-10">
        <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3 transition focus-within:border-blue-400">
          <span className="text-neutral-400">⌕</span>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="프로젝트명, 설명, 기술 검색..."
            className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
          />

          {search && (
            <button
              onClick={() => setSearch("")}
              className="text-xs text-neutral-400 hover:text-neutral-900"
            >
              초기화
            </button>
          )}
        </div>
      </div>

      {/* 기술 필터 */}
      <div className="mt-5 flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <button
            key={tech}
            onClick={() => setSelectedTech(tech)}
            className={`rounded-lg border px-4 py-2 text-xs font-medium transition ${
              selectedTech === tech
                ? "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-200 bg-white text-neutral-500 hover:border-neutral-400"
            }`}
          >
            {tech}
          </button>
        ))}
      </div>

      {/* 검색 결과 */}
      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-neutral-500">
          검색 결과
          <span className="ml-2 font-semibold text-neutral-900">
            {filteredProjects.length}
          </span>
        </p>

        <button
          onClick={() => {
            setSearch("");
            setSelectedTech("전체");
          }}
          className="text-xs text-neutral-400 transition hover:text-blue-600"
        >
          필터 초기화 ↺
        </button>
      </div>

      {/* 프로젝트 목록 */}
      <div className="mt-4 border-t border-neutral-200">
        {filteredProjects.map((project, index) => (
          <article
            key={project._id}
            className="group border-b border-neutral-200 py-7 transition hover:bg-neutral-50"
          >
            <div className="grid gap-5 px-2 md:grid-cols-[60px_1fr_auto] md:items-center">

              <span className="font-mono text-sm text-neutral-300">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h3 className="text-lg font-bold text-neutral-900 transition group-hover:text-blue-600">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-neutral-500">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={`${project._id}-${tech}`}
                      className={`rounded-md border px-2.5 py-1 text-xs ${
                        selectedTech === tech
                          ? "border-blue-200 bg-blue-50 text-blue-600"
                          : "border-neutral-200 text-neutral-500"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 text-sm font-medium">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-neutral-500 transition hover:text-blue-600"
                  >
                    GitHub ↗
                  </a>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-neutral-500 transition hover:text-blue-600"
                  >
                    Demo ↗
                  </a>
                )}
              </div>

            </div>
          </article>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="border-b border-neutral-200 py-16 text-center">
          <p className="font-semibold text-neutral-700">
            검색 결과가 없습니다.
          </p>

          <p className="mt-2 text-sm text-neutral-400">
            다른 검색어나 기술을 선택해 주세요.
          </p>
        </div>
      )}
    </section>
  );
}
