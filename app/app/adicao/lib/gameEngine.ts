export const ACERTOS_BASE = 25;
export const FATOR_AUMENTO = 0.15;
export const TOTAL_FASES = 10;

export function calcularAcertosNecessarios(fase: number): number {
  if (fase <= 1) return ACERTOS_BASE;
  const anterior = calcularAcertosNecessarios(fase - 1);
  return anterior + Math.ceil(anterior * FATOR_AUMENTO);
}

export type EstadoJogo = {
  fase: number;
  acertosNaFase: number;
  errosTotais: number;
  pontuacao: number;
  completo: boolean;
};

export function estadoInicial(): EstadoJogo {
  return {
    fase: 1,
    acertosNaFase: 0,
    errosTotais: 0,
    pontuacao: 0,
    completo: false,
  };
}

export function registrarAcerto(estado: EstadoJogo): EstadoJogo {
  if (estado.completo) return estado;
  const acertosNaFase = estado.acertosNaFase + 1;
  const pontuacao = estado.pontuacao + 1;
  const necessarios = calcularAcertosNecessarios(estado.fase);
  if (acertosNaFase >= necessarios) {
    if (estado.fase >= TOTAL_FASES) {
      return { ...estado, acertosNaFase, pontuacao, completo: true };
    }
    return { ...estado, acertosNaFase, pontuacao, fase: estado.fase + 1 };
  }
  return { ...estado, acertosNaFase, pontuacao };
}

export function registrarErro(estado: EstadoJogo): EstadoJogo {
  return {
    ...estado,
    errosTotais: estado.errosTotais + 1,
    pontuacao: Math.max(0, estado.pontuacao - 1),
  };
}
