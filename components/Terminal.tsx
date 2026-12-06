
"use client";

import { useState } from "react";

type HistoryItem = {
  command: string;
  output: string;
};

const commands: Record<string, string> = {
  help: "Available commands: help, about, skills, projects, github, clear",
  about: "I'm a developer interested in web security and ethical hacking.",
  skills: "Currently learning: JavaScript, TypeScript, React, Next.js, Python, Linux, MongoDB.",
  projects: "Explore my projects in the Projects section of this portfolio.",
  github: "GitHub: https://github.com/hryaning",
};

export default function Terminal() {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: "",
      output: "Welcome to my portfolio terminal. Type 'help' to get started.",
    },
  ]);

  function handleCommand(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const input = command.trim();
    if (!input) return;

    const normalized = input.toLowerCase();

    if (normalized === "clear") {
      setHistory([]);
      setCommand("");
      return;
    }

    const output =
      commands[normalized] ?? `Command not found: ${input}. Type 'help' for available commands.`;

    setHistory((prev) => [...prev, { command: input, output }]);
    setCommand("");
  }

  return (
    <section id="terminal" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-10">
        <p className="font-mono text-xs tracking-widest text-blue-600">
          INTERACTIVE
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900">
          Terminal
        </h2>
        <p className="mt-4 text-neutral-500">
          터미널에서 명령어를 입력해 포트폴리오 정보를 확인할 수 있습니다.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-[#171717] shadow-xl">
        <div className="flex items-center gap-2 border-b border-neutral-700 px-5 py-4">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          <span className="h-3 w-3 rounded-full bg-yellow-500" />
          <span className="h-3 w-3 rounded-full bg-green-500" />
          <span className="ml-3 font-mono text-xs text-neutral-400">
            visitor@portfolio: ~
          </span>
        </div>

        <div className="min-h-64 space-y-4 p-5 font-mono text-sm">
          {history.map((item, index) => (
            <div key={index} className="space-y-2">
              {item.command && (
                <p className="break-all text-green-400">
                  visitor@portfolio:~$ {item.command}
                </p>
              )}
              <p className="whitespace-pre-wrap break-words leading-6 text-neutral-300">
                {item.output}
              </p>
            </div>
          ))}

          <form onSubmit={handleCommand} className="flex items-center gap-2">
            <span className="shrink-0 text-green-400">
              visitor@portfolio:~$
            </span>
            <input
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              className="min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-neutral-600"
              placeholder="Type a command..."
              autoComplete="off"
              spellCheck={false}
              aria-label="Terminal command"
            />
          </form>
        </div>
      </div>

      <p className="mt-3 text-xs text-neutral-400">
        Try: help, about, skills, projects, github, clear
      </p>
    </section>
  );
}
