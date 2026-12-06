import { hasDb, listEntries } from "../lib/db";
import { postEntry } from "./actions";

export const dynamic = "force-dynamic";

function fmt(d) {
  return new Date(d).toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul",
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default async function Home() {
  let entries = [];
  let error = null;

  if (hasDb) {
    try {
      entries = await listEntries();
    } catch (e) {
      error = e.message;
    }
  }

  return (
    <>
      <header className="band head">
        <div className="in">
          <h1>방명록</h1>
          <p>Vercel + Supabase로 만든 샘플입니다. 남긴 글은 DB에 저장되어 누구나 볼 수 있어요.</p>
        </div>
      </header>

      <main className="band in">
        {!hasDb ? (
          <div className="notice">
            <strong>아직 DB가 연결되지 않았어요.</strong>
            <p>
              Vercel 프로젝트의 <b>Storage</b> 탭에서 <b>Supabase</b>를 추가한 뒤 다시 배포(Redeploy)하면 바로 동작해요.
            </p>
          </div>
        ) : error ? (
          <div className="notice">
            <strong>DB 연결 중 오류가 났어요.</strong>
            <p><code>{error}</code></p>
          </div>
        ) : (
          <>
            <form action={postEntry} className="form">
              <input name="name" placeholder="이름" maxLength={40} required />
              <textarea name="message" placeholder="남길 말" maxLength={500} rows={3} required />
              <button type="submit">남기기</button>
            </form>

            <p className="count">{entries.length}개의 글</p>
            {entries.length === 0 && <p className="empty">아직 글이 없어요. 첫 글을 남겨보세요!</p>}
            <ul className="list">
              {entries.map((e) => (
                <li key={e.id}>
                  <div className="meta">
                    <b>{e.name}</b>
                    <span>{fmt(e.created_at)}</span>
                  </div>
                  <p>{e.message}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </>
  );
}
