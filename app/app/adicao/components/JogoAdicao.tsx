"use client";
import { useState, useEffect, useRef, useCallback } from "react";

import { calcularAcertosNecessarios, registrarAcerto, registrarErro, estadoInicial, TOTAL_FASES } from "../lib/gameEngine";
import { gerarQuestaoAdicao, Questao } from "../lib/questionGenerators";

export default function JogoAdicao() {
  const [estado, setEstado] = useState(estadoInicial);
  const [resposta, setResposta] = useState("");
  const [feedback, setFeedback] = useState<{ tipo: "ok" | "erro"; texto: string } | null>(null);
  const [enviando, setEnviando] = useState(false);

  const faseRef = useRef(1);
  const [questao, setQuestao] = useState<Questao>(gerarQuestaoAdicao(1));

  useEffect(() => { faseRef.current = estado.fase; }, [estado.fase]);

  const handleRespondido = useCallback((correta: boolean, respostaCorreta: number) => {
    setFeedback({
      tipo: correta ? "ok" : "erro",
      texto: correta ? "Correto!" : `Errou! A resposta era ${respostaCorreta}`,
    });
    setEnviando(true);

    setTimeout(() => {
      setFeedback(null);
      setQuestao(gerarQuestaoAdicao(faseRef.current));
      setResposta("");
      setEnviando(false);
    }, correta ? 1000 : 1500);
  }, []);

  const enviarResposta = useCallback(() => {
    if (!questao || enviando) return;
    const valor = Number(resposta.trim());
    if (!Number.isFinite(valor)) return;

    const correta = valor === questao.resposta;

    if (correta) {
      setEstado((prev) => registrarAcerto(prev));
    } else {
      setEstado((prev) => registrarErro(prev));
    }

    setResposta("");
    handleRespondido(correta, questao.resposta);
  }, [questao, resposta, enviando, handleRespondido]);

  const necessarios = calcularAcertosNecessarios(estado.fase);
  const progresso = Math.min(estado.acertosNaFase / necessarios, 1);

  return (
    <section className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 shadow-lg sm:p-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-white">Jogo de Adição</h1>
            <p className="text-sm text-zinc-400">Fase {Math.min(estado.fase, TOTAL_FASES)} de {TOTAL_FASES}</p>
          </div>
          <div className="flex items-center gap-4 text-sm text-zinc-300">
            <span>Pontuação: {estado.pontuacao}</span>
            <span>Erros: {estado.errosTotais}</span>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Progresso na fase</span>
            <span>{estado.acertosNaFase}/{necessarios}</span>
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-zinc-800">
            <div className="h-full rounded-full bg-emerald-500 transition-all duration-300 ease-out" style={{ width: `${progresso * 100}%` }} />
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-950/70 p-6 text-center">
          {estado.completo ? (
            <div className="flex flex-col items-center gap-3">
              <h2 className="text-xl font-semibold text-emerald-400">Parabéns! Você completou todas as fases!</h2>
              <p className="text-zinc-300">
                Pontuação final: {estado.pontuacao} · Erros totais: {estado.errosTotais}
              </p>
            </div>
          ) : (
            <form className="flex flex-col gap-4" onSubmit={(event) => { event.preventDefault(); enviarResposta(); }}>
              <p className="text-lg font-medium text-zinc-200">{questao.pergunta}</p>
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <input
                  type="number"
                  value={resposta}
                  onChange={(event) => setResposta(event.target.value)}
                  onKeyDown={(event) => event.key === "Enter" && enviarResposta()}
                  className="w-40 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-center text-lg text-white outline-none transition focus:border-emerald-500"
                  placeholder="?"
                  inputMode="numeric"
                  autoFocus
                />
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {enviando ? "..." : "Enviar"}
                </button>
              </div>
              {feedback && (
                <p className={`text-sm font-medium ${feedback.tipo === "ok" ? "text-emerald-400" : "text-red-400"}`}>
                  {feedback.texto}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
