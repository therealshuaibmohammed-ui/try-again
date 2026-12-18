import postgres from 'postgres';
let client;
export function db() {
  if (!client) client = postgres(process.env.DATABASE_URL, {max: 10, connect_timeout: 5, idle_timeout: 20});
  return client;
}
