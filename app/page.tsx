import Link from "next/link";
import styles from "./page.module.css";

const ROUTES = [
  {
    href: "/ssr",
    path: "/ssr",
    title: "서버 렌더링",
    desc: "요청할 때마다 서버에서 그린 화면입니다. 지금 시각과 빌드할 때 넣은 NEXT_PUBLIC_VALUE 를 보여 줍니다.",
  },
  {
    href: "/api/hello",
    path: "/api/hello",
    title: "환경 변수 확인",
    desc: "실행 시점 변수 GREETING 과 빌드 시점 변수 NEXT_PUBLIC_VALUE, Node.js 버전을 JSON 으로 돌려줍니다.",
  },
  {
    href: "/api/slow?ms=1500",
    path: "/api/slow?ms=N",
    title: "느린 응답",
    desc: "N 밀리초(최대 5,000) 뒤에 답합니다. 동시 요청이 몇 개의 인스턴스로 나뉘는지 볼 때 씁니다.",
  },
  {
    href: "/api/stream?seconds=10",
    path: "/api/stream?seconds=N",
    title: "스트리밍",
    desc: "1초에 한 줄씩 N초(최대 900) 동안 보내고 마지막에 done 을 보냅니다. 긴 응답이 중간에 끊기지 않는지 확인합니다.",
  },
  {
    href: "/action",
    path: "/action",
    title: "서버 액션",
    desc: "입력한 값을 서버 액션으로 되돌려 주고, 앱이 받은 Host · X-Forwarded-Host 헤더를 보여 줍니다.",
  },
];

const STEPS = [
  {
    title: "저장소 연결",
    desc: "코어닷 클라우드 포털에서 Git 저장소 주소와 브랜치, 환경 변수를 적고 웹 앱을 만듭니다.",
  },
  {
    title: "빌드",
    desc: "고객사 AWS 계정 안의 CodeBuild 가 저장소를 받아 Next.js 앱을 빌드합니다. 진행 상황과 로그는 포털에서 봅니다.",
  },
  {
    title: "배포 확인",
    desc: "새 버전에 실제 요청을 보내 응답하는지 확인합니다. 90초 안에 답하지 않으면 직전 버전으로 자동으로 되돌립니다.",
  },
  {
    title: "공개 주소",
    desc: "앱마다 *.coredot.app 주소가 붙습니다. 정적 파일(/_next/static)은 엣지에서 캐시해 빠르게 나갑니다.",
  },
];

const ENV_ROWS = [
  { name: "GREETING", when: "실행 시", desc: "배포 후 설정만 바꿔 다시 배포해도 반영됩니다." },
  { name: "NEXT_PUBLIC_VALUE", when: "빌드 시", desc: "빌드 결과에 박히므로 바꾸면 다시 빌드해야 합니다." },
  { name: "CC_PUBLIC_URL", when: "플랫폼", desc: "이 앱의 공개 주소입니다. 링크를 만들 때는 request.url 대신 이 값을 씁니다." },
  { name: "CC_COMMIT_SHA", when: "플랫폼", desc: "지금 배포된 커밋입니다." },
  { name: "CC_DEPLOY_ID", when: "플랫폼", desc: "지금 배포의 식별자입니다." },
];

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className="container">
          <p className={styles.status}>
            <span className={styles.dot} aria-hidden />
            배포 완료 — 이 화면이 보이면 앱이 정상적으로 응답하고 있습니다
          </p>
          <h1 className={styles.title}>
            코어닷 클라우드
            <br />
            웹 앱 견본입니다
          </h1>
          <p className={styles.lead}>
            <a href="https://cloud.core.today">코어닷 클라우드(cloud.core.today)</a>가 Git 저장소를
            빌드해 고객사 AWS 계정에 올린 Next.js 앱입니다. 배포 · 환경 변수 · 서버 액션 ·
            스트리밍이 실제 주소에서 제대로 동작하는지 확인할 때 씁니다.
          </p>
          <div className={styles.ctas}>
            <a className="button" href="https://cloud.core.today">
              코어닷 클라우드 시작하기
            </a>
            <a className="button button--ghost" href="https://cloud.core.today/docs/web-apps">
              웹 앱 안내 문서
            </a>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="routes">
        <div className="container">
          <h2 id="routes" className={styles.h2}>
            확인용 경로
          </h2>
          <p className={styles.sectionLead}>눌러서 바로 확인해 보세요. 모든 경로가 요청마다 서버에서 실행됩니다.</p>
          <ul className={styles.routes}>
            {ROUTES.map((r) => (
              <li key={r.path}>
                <Link href={r.href} className={styles.route} prefetch={false}>
                  <span className={styles.routeHead}>
                    <strong>{r.title}</strong>
                    <code>{r.path}</code>
                  </span>
                  <span className={styles.routeDesc}>{r.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`} aria-labelledby="flow">
        <div className="container">
          <h2 id="flow" className={styles.h2}>
            배포는 이렇게 진행됩니다
          </h2>
          <ol className={styles.steps}>
            {STEPS.map((s, i) => (
              <li key={s.title} className={styles.step}>
                <span className={styles.stepNo} aria-hidden>
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="env">
        <div className="container">
          <h2 id="env" className={styles.h2}>
            이 견본이 읽는 환경 변수
          </h2>
          <p className={styles.sectionLead}>
            값은 <code>/api/hello</code> 와 <code>/ssr</code> 에서 확인할 수 있습니다. <code>CC_</code>로
            시작하는 이름은 플랫폼이 넣어 주는 값이라 직접 정할 수 없습니다.
          </p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">이름</th>
                  <th scope="col">정해지는 때</th>
                  <th scope="col">설명</th>
                </tr>
              </thead>
              <tbody>
                {ENV_ROWS.map((e) => (
                  <tr key={e.name}>
                    <td>
                      <code>{e.name}</code>
                    </td>
                    <td className={styles.when}>{e.when}</td>
                    <td>{e.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.note}>
            <code>broken-start</code> 브랜치는 시작하자마자 일부러 멈춥니다. 자동 되돌리기를 확인할 때
            그 브랜치로 배포해 보세요.
          </p>
        </div>
      </section>
    </main>
  );
}
