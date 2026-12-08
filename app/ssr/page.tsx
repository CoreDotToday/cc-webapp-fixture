import Link from 'next/link'

export const dynamic = 'force-dynamic'

// 배포 확인 테스트가 본문의 "SSR OK" 를 찾는다 — 그 글자와 id(t, pub)는 바꾸지 않는다.
export default async function Page() {
  return (
    <main className="check-page">
      <div className="container">
        <h1>SSR OK</h1>
        <p className="lead">서버 렌더링이 동작합니다. 새로 고칠 때마다 아래 시각이 바뀝니다.</p>
        <dl className="check-card">
          <dt>서버에서 그린 시각(UTC)</dt>
          <dd><span id="t" className="mono">{new Date().toISOString()}</span></dd>
          <dt>빌드할 때 넣은 NEXT_PUBLIC_VALUE</dt>
          <dd><span id="pub" className="mono">{process.env.NEXT_PUBLIC_VALUE ?? 'none'}</span></dd>
        </dl>
        <Link href="/" className="back-link">← 첫 화면으로</Link>
      </div>
    </main>
  )
}
