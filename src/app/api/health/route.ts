import { connection } from "next/server";

/** Example Route Handler: GET /api/health */
export async function GET() {
  // Opt out of build-time prerendering so the timestamp is per request.
  await connection();

  return Response.json({ status: "ok", time: new Date().toISOString() });
}
