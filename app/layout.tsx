import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "코어닷 클라우드 웹 앱 견본",
  description:
    "코어닷 클라우드(cloud.core.today)에서 Git 저장소를 Next.js 웹 앱으로 배포할 때 쓰는 확인용 견본입니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <header className="site-header">
          <div className="container site-header__inner">
            <Link href="/" className="brand" aria-label="코어닷 클라우드 웹 앱 견본 첫 화면">
              {/* 로고는 일반 img 로 둔다 — next/image 최적화 경로 없이 정적 파일 그대로 나간다. */}
              <img src="/coredottoday-logo.svg" alt="코어닷투데이" width={148} height={25} />
              <span className="brand__divider" aria-hidden />
              <span className="brand__name">클라우드 웹 앱 견본</span>
            </Link>
            <a className="site-header__link" href="https://cloud.core.today">
              cloud.core.today
            </a>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="container">
            <p>
              © 코어닷투데이 · 이 앱은{" "}
              <a href="https://cloud.core.today">코어닷 클라우드</a>의 웹 앱 배포를 확인하려고
              만든 견본입니다.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
