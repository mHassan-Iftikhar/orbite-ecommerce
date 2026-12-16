import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Dashboard } from "./dashboard";

export const metadata: Metadata = { title: "Account" };

export default function AccountPage() {
  return (
    <div className="min-h-dvh bg-[radial-gradient(ellipse_at_50%_20%,#ffffff_0%,#f6f6f6_55%,#ececec_100%)]">
      <Header back />
      <main className="mx-auto max-w-[1200px] px-6 pb-24 pt-4 md:px-14">
        <Dashboard />
      </main>
    </div>
  );
}
