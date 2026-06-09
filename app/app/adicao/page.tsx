'use client';

import JogoAdicao from "./components/JogoAdicao";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
      <Header />
      <main className="flex-1">
        <JogoAdicao />
      </main>
      <Footer />
    </div>
  );
}
