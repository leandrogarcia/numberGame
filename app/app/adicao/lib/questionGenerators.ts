export interface Questao {
  pergunta: string;
  resposta: number;
}

export function gerarNumeroComDigitos(digitos: number): number {
  if (digitos <= 1) return Math.floor(Math.random() * 9) + 1;
  const minimo = 10 ** (digitos - 1);
  const maximo = 10 ** digitos - 1;
  return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
}

export function gerarQuestaoAdicao(fase: number): Questao {
  const a = gerarNumeroComDigitos(fase);
  const b = gerarNumeroComDigitos(fase);
  return {
    pergunta: `${a.toLocaleString("pt-BR")} + ${b.toLocaleString("pt-BR")} = ?`,
    resposta: a + b,
  };
}

export function gerarQuestaoMultiplicacao(fase: number): Questao {
  const a = gerarNumeroComDigitos(fase);
  const b = gerarNumeroComDigitos(fase);
  return {
    pergunta: `${a.toLocaleString("pt-BR")} × ${b.toLocaleString("pt-BR")} = ?`,
    resposta: a * b,
  };
}
