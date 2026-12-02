// Lições em sequência para OCARINA de 12 furos em Dó.

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const naturals = (a, b) => range(a, b).filter((m) => ![1, 3, 6, 8, 10].includes(m % 12));

export const LESSONS = [
  {
    id: 'do-re-mi',
    title: 'Primeiras notas: Dó, Ré e Mi',
    level: 'Iniciante',
    intro: 'Tampe os 10 furos principais (Dó) e vá abrindo o mínimo e o anelar direitos. Sopro suave e constante.',
    notes: [72, 72, 74, 74, 76, 76, 74, 72, 74, 76],
  },
  {
    id: 'fa-sol',
    title: 'Fá e Sol',
    level: 'Iniciante',
    intro: 'Continue abrindo a mão direita: médio (Fá) e indicador (Sol).',
    notes: [72, 74, 76, 77, 79, 77, 76, 74, 72],
  },
  {
    id: 'la-si-do',
    title: 'Mão esquerda: Lá, Si e Dó agudo',
    level: 'Iniciante',
    intro: 'Com a mão direita toda aberta, abra o mínimo (Lá), o anelar (Si) e o médio (Dó) esquerdos.',
    notes: [79, 81, 83, 84, 83, 81, 79, 81, 84],
  },
  {
    id: 'escala-do',
    title: 'Escala de Dó maior',
    level: 'Iniciante',
    intro: 'Do Dó5 ao Dó6, subindo e descendo devagar.',
    notes: [...naturals(72, 84), ...naturals(72, 83).reverse()],
  },
  {
    id: 'agudas',
    title: 'Notas agudas: Ré, Mi e Fá',
    level: 'Intermediário',
    intro: 'Ré: só os polegares. Mi: só o polegar direito. Fá: tudo aberto. Segure firme a ocarina.',
    notes: [84, 86, 88, 89, 88, 86, 84],
  },
  {
    id: 'subfuros',
    title: 'Notas graves com subfuros',
    level: 'Intermediário',
    intro: 'Escorregue o médio para a frente e tampe também o subfuro: direito para o Si, os dois para o Lá. Sopro bem suave.',
    notes: [72, 71, 72, 71, 69, 71, 69, 71, 72],
  },
  {
    id: 'sustenidos',
    title: 'Sustenidos: Fá♯, Sol♯ e Si♭',
    level: 'Intermediário',
    intro: 'Digitações cruzadas: a nota de cima com o anelar direito tampado.',
    notes: [77, 78, 79, 80, 81, 82, 83, 82, 81, 80, 79, 78, 77],
  },
  {
    id: 'escala-sol',
    title: 'Escala de Sol maior',
    level: 'Intermediário',
    intro: 'Do Sol5 ao Sol6 não dá na ocarina: vamos do Lá4 ao Ré6, com Fá♯.',
    notes: [69, 71, 72, 74, 76, 78, 79, 81, 83, 84, 86, 84, 83, 81, 79, 78, 76, 74, 72, 71, 69],
  },
  {
    id: 'cromatica-media',
    title: 'Escala cromática média',
    level: 'Avançado',
    intro: 'Do Dó5 ao Si5, de semitom em semitom.',
    notes: range(72, 83),
  },
  {
    id: 'todas',
    title: 'Todas as notas da ocarina',
    level: 'Avançado',
    intro: 'Do Lá4 ao Fá6, nota por nota. O desafio final.',
    notes: range(69, 89),
  },
];
