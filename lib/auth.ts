// Customer accounts: email + password, sessions kept on the server.
import { randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { store } from "./db";
import { site } from "./site";

export type User = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: string;
};
export type PublicUser = { id: string; email: string; name: string; isAdmin: boolean };

const COOKIE = "asal_session";
const SESSION_DAYS = 30;

export const normEmail = (e: string) => String(e || "").trim().toLowerCase();
export const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

export function hashPassword(pw: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(pw, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function checkPassword(pw: string, stored: string) {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const a = Buffer.from(hash, "hex");
  const b = scryptSync(pw, salt, 64);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function isAdminEmail(email: string) {
  return site.adminEmails.map(normEmail).includes(normEmail(email));
}

export function toPublic(u: User): PublicUser {
  return { id: u.id, email: u.email, name: u.name, isAdmin: isAdminEmail(u.email) };
}

export async function findUserByEmail(email: string) {
  return (await store("users")).get<User>(`email/${normEmail(email)}`);
}

export async function createUser(name: string, email: string, password: string) {
  const users = await store("users");
  const e = normEmail(email);
  if (await users.get(`email/${e}`)) return null;
  const user: User = {
    id: randomBytes(8).toString("hex"),
    email: e,
    name: name.trim().slice(0, 80),
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  await users.set(`email/${e}`, user);
  return user;
}

export async function startSession(user: User) {
  const token = randomBytes(32).toString("hex");
  const expires = Date.now() + SESSION_DAYS * 864e5;
  await (await store("sessions")).set(token, { email: user.email, expires });
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await (await store("sessions")).delete(token);
  jar.delete(COOKIE);
}

export async function currentUser(): Promise<User | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  const sessions = await store("sessions");
  const s = await sessions.get<{ email: string; expires: number }>(token);
  if (!s || s.expires < Date.now()) return null;
  return findUserByEmail(s.email);
}
