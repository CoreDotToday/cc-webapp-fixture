import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="check-page">
      <div className="container">
        <h1>페이지를 찾을 수 없습니다</h1>
        <p className="lead">주소가 바뀌었거나 없는 경로입니다. 이 응답은 앱이 직접 보낸 404입니다.</p>
        <Link href="/" className="button">첫 화면으로</Link>
      </div>
    </main>
  )
}
