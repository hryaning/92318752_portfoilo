
type GitHubUser = {
  login: string;
  name: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
};

type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
};

export default async function GitHubStats() {
  const username = "hryaning";

  let user: GitHubUser | null = null;
  let repos: GitHubRepo[] = [];

  try {
    const [userResponse, repoResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=3&type=owner`,
        {
          next: { revalidate: 3600 },
        },
      ),
    ]);

    if (!userResponse.ok || !repoResponse.ok) {
      throw new Error("GitHub API 요청 실패");
    }

    user = await userResponse.json();
    repos = await repoResponse.json();
  } catch (error) {
    console.error("GitHub 데이터 조회 오류:", error);
  }

  return (
    <section className="border-y border-neutral-100 bg-neutral-50/70">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12">
          <p className="text-sm font-semibold tracking-widest text-blue-600">
            GITHUB
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900">
            GitHub 활동
          </h2>

          <p className="mt-4 text-neutral-500">
            GitHub에서 진행한 프로젝트와 개발 활동을 확인할 수 있습니다.
          </p>
        </div>

        {user ? (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                <p className="text-sm text-neutral-500">Public Repositories</p>
                <p className="mt-3 text-3xl font-bold text-neutral-900">
                  {user.public_repos}
                </p>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                <p className="text-sm text-neutral-500">Followers</p>
                <p className="mt-3 text-3xl font-bold text-neutral-900">
                  {user.followers}
                </p>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                <p className="text-sm text-neutral-500">Following</p>
                <p className="mt-3 text-3xl font-bold text-neutral-900">
                  {user.following}
                </p>
              </div>
            </div>

            <div className="mt-12">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-xl font-semibold text-neutral-900">
                  Recently Updated
                </h3>

                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-blue-600 transition hover:text-blue-700"
                >
                  GitHub 방문 →
                </a>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-neutral-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                  >
                    <h4 className="font-semibold text-neutral-900 transition group-hover:text-blue-600">
                      {repo.name}
                    </h4>

                    <p className="mt-3 min-h-12 text-sm leading-6 text-neutral-500">
                      {repo.description || "프로젝트 설명이 없습니다."}
                    </p>

                    <div className="mt-6 flex items-center justify-between text-xs text-neutral-500">
                      <span>{repo.language || "언어 미지정"}</span>
                      <span>★ {repo.stargazers_count}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-sm text-neutral-500">
            GitHub 정보를 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.
          </div>
        )}
      </div>
    </section>
  );
}
