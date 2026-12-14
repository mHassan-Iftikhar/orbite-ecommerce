import { Suspense } from "react";
import { Header } from "@/components/header";
import { Showcase } from "@/components/showcase";

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_50%_35%,#ffffff_0%,#f6f6f6_55%,#ececec_100%)]">
      <Header />
      {/* Filters, search and view live in the URL, so the showcase reads search params */}
      <Suspense fallback={<div className="min-h-[calc(100vh-5rem)]" />}>
        <Showcase />
      </Suspense>
    </div>
  );
}
