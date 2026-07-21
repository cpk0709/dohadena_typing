// GitHub Pages 배포 시 GITHUB_PAGES=true로 빌드 — 프로젝트 페이지 경로(/dohadena_typing) 하위에서 서빙됨
const isGithubPages = process.env.GITHUB_PAGES === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: import.meta.dirname,
  output: "export",
  basePath: isGithubPages ? "/dohadena_typing" : "",
  images: { unoptimized: true },
};

export default nextConfig;
