"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { edgeClass, filterProducts, price, productHref, type Product } from "@/lib/catalog";
import { orderStatus, useAuth } from "./auth";
import { useLang } from "./i18n";
import { ChatBubble, Close, Send } from "./icons";

type Msg = { id: number; from: "bot" | "user"; text: string; links?: { label: string; href: string }[]; products?: Product[] };
type Reply = Omit<Msg, "id" | "from">;

/** Open the help chat from anywhere (e.g. the dashboard's "Chat with us" button). */
export const openChat = () => window.dispatchEvent(new Event("orbite:chat"));

const QUICK = ["qSize", "qDelivery", "qReturns", "qOrder", "qFind", "qHuman"] as const;
type Intent = (typeof QUICK)[number] | "greet" | "thanks" | "payment" | "account";

// Keyword rules, checked in order. Quick-reply chips map straight to their intent.
const INTENTS: [Intent, RegExp][] = [
  ["qOrder", /\b(track|order|parcel|package|where.*(my|is))\b/i],
  ["qSize", /\b(size|sizing|fit|fits|cm|length|eu)\b/i],
  ["qReturns", /\b(return|refund|exchange|send back)\b/i],
  ["qDelivery", /\b(deliver|delivery|shipping|ship|express|arrive)\b/i],
  ["payment", /\b(pay|payment|card|cash|price|cost)\b/i],
  ["account", /\b(account|login|log in|sign in|register|password|sign up)\b/i],
  ["qHuman", /\b(human|person|agent|someone|contact|support|call|email)\b/i],
  ["thanks", /\b(thanks|thank you|thx|cheers)\b/i],
  ["greet", /^\s*(hi|hello|hey|salut|hallo|hola|ciao|こんにちは)\b/i],
];

const STOP = /\b(i|a|an|the|for|me|show|find|looking|want|need|some|any|do|you|have|please|search)\b/gi;

export function Chatbot() {
  const { t } = useLang();
  const { user, orders } = useAuth();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const nextId = useRef(0);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  const push = useCallback((m: Omit<Msg, "id">) => setMsgs((all) => [...all, { ...m, id: ++nextId.current }]), []);

  const answer = useCallback(
    (raw: string, intent?: Intent): Reply => {
      const found = intent ?? INTENTS.find(([, re]) => re.test(raw))?.[0];
      const cm = raw.match(/\b(2[2-9]|3[01])([.,]\d)?\b/);

      // A foot length in cm → EU shoe size
      if (cm && (found === "qSize" || !found)) {
        const len = parseFloat(cm[0].replace(",", "."));
        const eu = Math.round(1.5 * (len + 1.5));
        return { text: `A ${len} cm foot is about EU ${eu}. If you're between sizes, go half a size up. Sneakers run true to size; slides are roomier, so take your usual size or one down.`, links: [{ label: "Shop sneakers", href: "/?t=Sneakers" }] };
      }

      switch (found) {
        case "greet":
          return { text: `Hi${user ? ` ${user.name.split(/\s+/)[0]}` : ""}! Ask me about sizes, delivery, returns or your order, or tell me what you're looking for.` };
        case "thanks":
          return { text: "You're welcome! Anything else I can help with?" };
        case "qSize":
          return { text: "Men's shoes come in EU 39–45 and women's in EU 36–41. Clothing runs XS–XL; bags and accessories are one size. Tell me your foot length in cm (e.g. \"26.5\") and I'll suggest a shoe size." };
        case "qDelivery":
          return { text: "Standard delivery is free and takes 3–5 days. Express costs 15$ and arrives in 1–2 days. You choose at checkout." };
        case "qReturns":
          return { text: "Returns are free within 30 days of delivery, as long as items are unworn with their tags. Start a return from your account." , links: [{ label: user ? "Go to my account" : "Sign in", href: user ? "/account" : "/login" }] };
        case "payment":
          return { text: "You can pay cash or card on delivery, so no card details are needed online. Prices include tax." };
        case "account":
          return user
            ? { text: `You're signed in as ${user.email}. Your orders and saved items are on your dashboard.`, links: [{ label: "Open dashboard", href: "/account" }] }
            : { text: "With an account you can track orders and see your history. It takes under a minute.", links: [{ label: "Sign in", href: "/login" }, { label: "Create account", href: "/register" }] };
        case "qOrder": {
          if (!user) return { text: "Sign in and I can look up your orders.", links: [{ label: "Sign in", href: "/login?next=/account" }] };
          const last = orders[0];
          if (!last) return { text: "You don't have any orders yet. Once you check out, you can track them here.", links: [{ label: "Start shopping", href: "/" }] };
          return {
            text: `Your latest order ${last.id} (${price(last.total)}) is ${t(orderStatus(last)).toLowerCase()}. ${orders.length > 1 ? `You have ${orders.length} orders in total.` : ""}`.trim(),
            links: [{ label: "See all orders", href: "/account" }],
          };
        }
        case "qHuman":
          return { text: "Our team answers within 24 hours, Monday to Saturday. Email support@orbite.example and include your order number if you have one." };
        case "qFind":
          return { text: "Tell me what you're after, like \"running shoes\", \"black hoodie\" or \"cap\"." };
      }

      // No rule matched: treat the message as a product search
      const q = raw.replace(STOP, " ").trim();
      const hits = q ? filterProducts({ q }).slice(0, 3) : [];
      if (hits.length) return { text: `Here's what I found for "${q}":`, products: hits, links: [{ label: "See all results", href: `/?q=${encodeURIComponent(q)}&v=grid` }] };
      return { text: "Sorry, I didn't catch that. Try one of these, or ask about sizes, delivery, returns or your order." };
    },
    [user, orders, t],
  );

  const ask = (shown: string, intent?: Intent) => {
    if (!shown.trim() || typing) return;
    push({ from: "user", text: shown.trim() });
    setText("");
    setTyping(true);
    const reply = answer(shown, intent);
    setTimeout(() => {
      setTyping(false);
      push({ from: "bot", ...reply });
    }, 650);
  };

  // Greet on first open; listen for openChat(); Esc closes
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("orbite:chat", show);
    return () => window.removeEventListener("orbite:chat", show);
  }, []);

  useEffect(() => {
    if (!open) return;
    if (msgs.length === 0) push({ from: "bot", ...answer("hi", "greet") });
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      launcher.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, msgs.length, push, answer]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  return (
    <>
      <button
        ref={launcher}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? t("chatClose") : t("chatOpen")}
        aria-expanded={open}
        aria-controls="help-chat"
        className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-ink text-white shadow-[0_10px_25px_-8px_rgba(0,0,0,0.6)] transition hover:scale-105 md:right-8 ${
          open ? "max-md:hidden" : ""
        }`}
      >
        {open ? <Close size={18} /> : <ChatBubble size={20} />}
      </button>

      {open && (
        <section
          id="help-chat"
          role="dialog"
          aria-label={t("chatTitle")}
          className="fade-in fixed inset-0 z-[45] flex flex-col bg-white md:inset-auto md:bottom-24 md:right-8 md:h-[min(560px,calc(100dvh-8rem))] md:w-[380px] md:rounded-2xl md:border md:border-line md:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)]"
        >
          <header className="flex items-center gap-3 border-b border-line px-5 pb-4 pt-[max(1rem,env(safe-area-inset-top))] md:pt-4">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink font-sans text-xs font-semibold tracking-[0.12em] text-white">OR</span>
            <div className="flex-1">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em]">{t("chatTitle")}</h2>
              <p className="flex items-center gap-1.5 text-xs text-mute">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {t("chatOnline")}
              </p>
            </div>
            <button
              onClick={() => {
                setOpen(false);
                launcher.current?.focus();
              }}
              aria-label={t("chatClose")}
              className="grid h-9 w-9 place-items-center rounded-full text-mute transition hover:bg-cloud hover:text-ink"
            >
              <Close size={16} />
            </button>
          </header>

          <div ref={log} role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto bg-cloud/50 px-4 py-4">
            {msgs.map((m) => (
              <div key={m.id} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.from === "user" ? "rounded-br-md bg-ink text-white" : "rounded-bl-md border border-line bg-white text-ink"
                  }`}
                >
                  <span className="sr-only">{m.from === "user" ? "You: " : "ORBITE: "}</span>
                  {m.text}
                  {m.products && (
                    <ul className="mt-3 space-y-2">
                      {m.products.map((p) => (
                        <li key={p.slug}>
                          <Link href={productHref(p)} className="flex items-center gap-3 rounded-xl border border-line p-2 transition hover:border-ink">
                            <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-cloud">
                              <Image src={p.image} alt="" fill sizes="44px" className={`object-contain p-1 mix-blend-multiply ${edgeClass(p)}`} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[13px] font-medium">{p.name}</span>
                              <span className="text-xs text-mute">{price(p.price)}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {m.links && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {m.links.map((l) => (
                        <Link key={l.href} href={l.href} className="rounded-full border border-ink px-3 py-1 text-xs font-medium transition hover:bg-ink hover:text-white">
                          {l.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex" aria-label="ORBITE is typing">
                <div className="flex gap-1 rounded-2xl rounded-bl-md border border-line bg-white px-4 py-3">
                  {[0, 150, 300].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink/40" style={{ animationDelay: `${d}ms` }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto border-t border-line px-4 py-3 [scrollbar-width:none]">
            {QUICK.map((q) => (
              <button
                key={q}
                onClick={() => ask(t(q), q)}
                disabled={typing}
                className="shrink-0 rounded-full border border-line px-3 py-1.5 text-xs transition hover:border-ink disabled:opacity-40"
              >
                {t(q)}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(text);
            }}
            className="flex items-center gap-2 border-t border-line px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3"
          >
            <label htmlFor="chat-input" className="sr-only">
              {t("chatPlaceholder")}
            </label>
            <input
              ref={input}
              id="chat-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t("chatPlaceholder")}
              autoComplete="off"
              maxLength={200}
              className="min-w-0 flex-1 rounded-full border border-line bg-white px-4 py-2.5 text-base outline-none transition focus:border-ink md:text-sm"
            />
            <button
              type="submit"
              disabled={!text.trim() || typing}
              aria-label={t("chatSend")}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-white transition hover:bg-ink/85 disabled:opacity-30"
            >
              <Send size={16} />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
