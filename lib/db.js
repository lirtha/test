import { Pool } from "pg";

// Vercel의 Supabase 연동이 넣어주는 환경변수를 순서대로 찾는다.
const raw =
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL ||
  process.env.DATABASE_URL ||
  process.env.SUPABASE_DB_URL ||
  "";

export const hasDb = Boolean(raw);

let pool;
let ready;

function getPool() {
  if (!pool) {
    // sslmode 파라미터는 지우고 SSL 옵션을 직접 지정한다 (Supabase 인증서 호환).
    const url = new URL(raw);
    url.searchParams.delete("sslmode");
    url.searchParams.delete("supa");
    pool = new Pool({
      connectionString: url.toString(),
      ssl: ["localhost", "127.0.0.1"].includes(url.hostname)
        ? false
        : { rejectUnauthorized: false },
      max: 3,
    });
  }
  return pool;
}

// 첫 요청 때 테이블이 없으면 만든다.
async function ensureTable() {
  if (!ready) {
    ready = getPool()
      .query(
        `create table if not exists guestbook (
          id bigserial primary key,
          name text not null,
          message text not null,
          created_at timestamptz not null default now()
        )`
      )
      .catch((e) => {
        ready = undefined;
        throw e;
      });
  }
  return ready;
}

export async function listEntries() {
  await ensureTable();
  const { rows } = await getPool().query(
    "select id, name, message, created_at from guestbook order by created_at desc limit 100"
  );
  return rows;
}

export async function addEntry(name, message) {
  await ensureTable();
  await getPool().query(
    "insert into guestbook (name, message) values ($1, $2)",
    [name, message]
  );
}
