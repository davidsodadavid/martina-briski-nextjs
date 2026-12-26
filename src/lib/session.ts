import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "admin_session";
const SESSION_DURATION = "7d";

function getSecretKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET environment variable is not set");
  }
  return new TextEncoder().encode(secret);
}

export async function createSessionToken() {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(SESSION_DURATION)
    .sign(getSecretKey());
}

/** Local development only: with ADMIN_NO_LOGIN=1 in .env, `next dev` treats
 * every request as logged in. Ignored in production builds (NODE_ENV is
 * "production" there), whatever the env says. */
function loginDisabledLocally() {
  return (
    process.env.NODE_ENV === "development" &&
    process.env.ADMIN_NO_LOGIN === "1"
  );
}

export async function verifySessionToken(token: string | undefined) {
  if (loginDisabledLocally()) return true;
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return payload.role === "admin";
  } catch {
    return false;
  }
}
