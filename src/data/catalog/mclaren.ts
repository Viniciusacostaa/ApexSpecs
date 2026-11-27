import type { Vehicle } from "../types";

export const mclaren: Vehicle[] = [
  {
    slug: "mclaren-750s",
    brand: "mclaren",
    model: "750S",
    family: "Super Series",
    generation: "750S",
    year: 2023,
    tagline: "Leveza como princípio de engenharia.",
    introduction:
      "Evolução do 720S, o 750S refina a fórmula McLaren: monocoque de carbono, V8 biturbo central e uma relação peso-potência excepcional.",
    body: "mid-coupe",
    powertrain: "turbo",
    drivetrain: "RWD",
    transmission: "SSG de 7 marchas",
    performance: { powerCv: 750, torqueNm: 800, zeroToHundred: 2.8, topSpeed: 332 },
    paint: "#ff8000",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/2024_McLaren_750S.jpg/1920px-2024_McLaren_750S.jpg",
        alt: "McLaren 750S — foto 1 de 3",
        credit: "Calreyn88 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2024_McLaren_750S.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/2024_McLaren_750S_5.jpg/1920px-2024_McLaren_750S_5.jpg",
        alt: "McLaren 750S — foto 2 de 3",
        credit: "Calreyn88 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2024_McLaren_750S_5.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/McLaren_750S_at_the_2026_Adelaide_Motorsport_Festival_%28DSCF2584%29.jpg/1920px-McLaren_750S_at_the_2026_Adelaide_Motorsport_Festival_%28DSCF2584%29.jpg",
        alt: "McLaren 750S — foto 3 de 3",
        credit: "Yu Chu Chin · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:McLaren_750S_at_the_2026_Adelaide_Motorsport_Festival_(DSCF2584).jpg",
      },
    ],
    highlights: [
      "Monocoque Monocage II em fibra de carbono",
      "Suspensão hidráulica interligada Proactive Chassis Control",
      "Versão Spider com capota rígida retrátil",
    ],
    engine: {
      architecture: "V8 biturbo M840T",
      layout: "v8",
      displacement: 4.0,
      induction: "Biturbo",
      blueprint: null,
      description: [
        "O V8 de 4,0 litros com virabrequim plano é montado baixo, atrás do cockpit, o que favorece a distribuição de massa e o centro de gravidade.",
        "Os dois turbocompressores de rolamento duplo garantem resposta rápida e uma subida de giro intensa até o limite.",
      ],
    },
  },
  {
    slug: "mclaren-artura",
    brand: "mclaren",
    model: "Artura",
    family: "Artura",
    generation: "MCLA",
    year: 2022,
    tagline: "O híbrido de alto desempenho da nova era.",
    introduction:
      "Primeiro McLaren híbrido de série com nova arquitetura de carbono, combinando um V6 biturbo compacto com um motor elétrico axial.",
    body: "mid-coupe",
    powertrain: "hibrido",
    drivetrain: "RWD",
    transmission: "DCT de 8 marchas",
    performance: { powerCv: 680, torqueNm: 720, zeroToHundred: 3.0, topSpeed: 330 },
    paint: "#2c8a8a",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/McLaren_Artura_IMG_0527.jpg/1920px-McLaren_Artura_IMG_0527.jpg",
        alt: "McLaren Artura — foto 1 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:McLaren_Artura_IMG_0527.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/McLaren_Artura_IMG_0534.jpg/1920px-McLaren_Artura_IMG_0534.jpg",
        alt: "McLaren Artura — foto 2 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:McLaren_Artura_IMG_0534.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/McLaren_Artura_3.jpg/1920px-McLaren_Artura_3.jpg",
        alt: "McLaren Artura — foto 3 de 3",
        credit: "Calreyn88 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:McLaren_Artura_3.jpg",
      },
    ],
    highlights: [
      "Plataforma MCLA desenvolvida para híbridos",
      "Motor elétrico de fluxo axial integrado ao câmbio",
      "Modo elétrico para circulação urbana",
    ],
    engine: {
      architecture: "V6 120° biturbo + motor elétrico",
      layout: "v6",
      displacement: 3.0,
      induction: "Biturbo (hot-V) + E-motor axial",
      blueprint: null,
      description: [
        "O V6 de 3,0 litros com ângulo de 120° posiciona as turbinas entre as bancadas, resultando em um motor compacto e leve.",
        "O motor elétrico axial, de alta densidade de potência, fica dentro da carcaça da transmissão e complementa o torque nas saídas de curva.",
      ],
    },
  },
];
