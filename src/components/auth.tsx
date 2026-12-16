"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/**
 * Demo accounts. There is no backend in this project, so accounts, the signed-in session and
 * order history are kept in this browser's localStorage. Passwords are stored only as a hash.
 */
export type OrderLine = { slug: string; size: string; qty: number; price: number };
export type Order = {
  id: string;
  date: string;
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  total: number;
  delivery: "standard" | "express";
  payment: "cash" | "card";
  city: string;
};
export type Account = { name: string; email: string; since: string };
type StoredUser = Account & { hash: string };

type AuthState = {
  ready: boolean;
  user: Account | null;
  orders: Order[];
  register: (name: string, email: string, password: string) => Promise<"ok" | "errEmailTaken">;
  login: (email: string, password: string, remember: boolean) => Promise<Account | "errWrongLogin">;
  logout: () => void;
  addOrder: (o: Order) => void;
};

const Ctx = createContext<AuthState | null>(null);
const USERS = "orbite-users";
const SESSION = "orbite-session";
const ORDERS = "orbite-orders";

const read = <T,>(store: Storage, key: string, fallback: T): T => {
  try {
    return (JSON.parse(store.getItem(key) ?? "null") as T) ?? fallback;
  } catch {
    return fallback;
  }
};

async function hash(email: string, password: string) {
  const text = `orbite:${email}:${password}`;
  if (globalThis.crypto?.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
  }
  // Plain-http fallback (crypto.subtle needs a secure context): FNV-1a
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return `fnv-${(h >>> 0).toString(16)}`;
}

const norm = (email: string) => email.trim().toLowerCase();

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<Account | null>(null);
  const [allOrders, setAllOrders] = useState<Record<string, Order[]>>({});

  useEffect(() => {
    const email = localStorage.getItem(SESSION) ?? sessionStorage.getItem(SESSION);
    const found = email ? read<StoredUser[]>(localStorage, USERS, []).find((u) => u.email === email) : undefined;
    /* eslint-disable react-hooks/set-state-in-effect -- one-time restore from storage */
    if (found) setUser({ name: found.name, email: found.email, since: found.since });
    setAllOrders(read(localStorage, ORDERS, {}));
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const startSession = useCallback((u: Account, remember: boolean) => {
    localStorage.removeItem(SESSION);
    sessionStorage.removeItem(SESSION);
    (remember ? localStorage : sessionStorage).setItem(SESSION, u.email);
    setUser(u);
  }, []);

  const register = useCallback<AuthState["register"]>(
    async (name, email, password) => {
      const users = read<StoredUser[]>(localStorage, USERS, []);
      const e = norm(email);
      if (users.some((u) => u.email === e)) return "errEmailTaken";
      const u: StoredUser = { name: name.trim(), email: e, since: new Date().toISOString(), hash: await hash(e, password) };
      localStorage.setItem(USERS, JSON.stringify([...users, u]));
      startSession({ name: u.name, email: u.email, since: u.since }, true);
      return "ok";
    },
    [startSession],
  );

  const login = useCallback<AuthState["login"]>(
    async (email, password, remember) => {
      const e = norm(email);
      const u = read<StoredUser[]>(localStorage, USERS, []).find((x) => x.email === e);
      if (!u || u.hash !== (await hash(e, password))) return "errWrongLogin";
      const account = { name: u.name, email: u.email, since: u.since };
      startSession(account, remember);
      return account;
    },
    [startSession],
  );

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION);
    sessionStorage.removeItem(SESSION);
    setUser(null);
  }, []);

  const addOrder = useCallback(
    (o: Order) => {
      if (!user) return;
      setAllOrders((all) => {
        const next = { ...all, [user.email]: [o, ...(all[user.email] ?? [])] };
        localStorage.setItem(ORDERS, JSON.stringify(next));
        return next;
      });
    },
    [user],
  );

  const value = useMemo(
    () => ({ ready, user, orders: user ? (allOrders[user.email] ?? []) : [], register, login, logout, addOrder }),
    [ready, user, allOrders, register, login, logout, addOrder],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth outside AuthProvider");
  return c;
}

/** Order status derived from its age, for the demo order table. */
export function orderStatus(o: Order): "statusProcessing" | "statusShipped" | "statusDelivered" {
  const hours = (Date.now() - new Date(o.date).getTime()) / 36e5;
  const days = o.delivery === "express" ? 2 : 5;
  return hours < 24 ? "statusProcessing" : hours < days * 24 ? "statusShipped" : "statusDelivered";
}
