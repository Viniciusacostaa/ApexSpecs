import MercedesPhoto from "@/assets/imagens/Mercedes-AMG-GT-R-Black-Series-18.jpg";
import AmgMotor from "@/assets/imagens/AmgMotor.png";
import Amg1 from "@/assets/imagens/amg1.jpg";
import Amg2 from "@/assets/imagens/amg2.jpg";
import Amg3 from "@/assets/imagens/amg3.jpg";
import type { Vehicle } from "../types";

export const mercedes: Vehicle[] = [
  {
    slug: "mercedes-amg-gt-black-series",
    brand: "mercedes-amg",
    model: "GT Black Series",
    family: "AMG GT",
    generation: "C190",
    year: 2021,
    tagline: "Nascido nas pistas, liberado para as ruas.",
    introduction:
      "Uma expressão de AMG voltada para pista, trazendo intenção de competição e o caráter do V8 montado à mão para as ruas.",
    body: "front-coupe",
    powertrain: "turbo",
    drivetrain: "RWD",
    transmission: "AMG Speedshift DCT de 7 marchas",
    performance: { powerCv: 730, torqueNm: 800, zeroToHundred: 3.2, topSpeed: 325 },
    paint: "#e86a1c",
    featured: true,
    slides: [
      { src: MercedesPhoto, alt: "Mercedes-AMG GT Black Series" },
      { src: Amg1, alt: "Mercedes-AMG GT Black Series, segundo ângulo" },
      { src: Amg2, alt: "Mercedes-AMG GT Black Series, detalhe" },
      { src: Amg3, alt: "Mercedes-AMG GT Black Series, detalhe traseiro" },
    ],
    highlights: [
      "Virabrequim plano exclusivo no V8 da Black Series",
      "Aerodinâmica ajustável com asa de dois planos",
      "Motor montado por um único técnico em Affalterbach",
    ],
    engine: {
      architecture: "V8 AMG biturbo",
      layout: "v8",
      displacement: 4.0,
      induction: "Biturbo (hot-V)",
      blueprint: AmgMotor,
      description: [
        "No coração da Black Series está o V8 biturbo de 4,0 litros da AMG: um layout hot-V compacto que posiciona os turbocompressores entre as bancadas de cilindros para resposta direta e empacotamento eficiente.",
        "A arquitetura biturbo entrega aceleração intensa e sustentada, enquanto o caráter de pista do modelo é construído sobre uma resposta de acelerador precisa e um conjunto projetado para condições exigentes.",
      ],
    },
  },
  {
    slug: "mercedes-amg-gt-63-coupe",
    brand: "mercedes-amg",
    model: "GT 63 4MATIC+ Coupé",
    family: "AMG GT",
    generation: "C192",
    year: 2024,
    tagline: "A segunda geração ganha tração e versatilidade.",
    introduction:
      "O novo AMG GT nasce sobre uma plataforma inédita, com tração integral, eixo traseiro esterçante e espaço para uso cotidiano.",
    body: "front-coupe",
    powertrain: "turbo",
    drivetrain: "AWD",
    transmission: "AMG Speedshift MCT de 9 marchas",
    performance: { powerCv: 585, torqueNm: 800, zeroToHundred: 3.2, topSpeed: 315 },
    paint: "#2a2d33",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Mercedes-AMG_C192_1X7A0832.jpg/1920px-Mercedes-AMG_C192_1X7A0832.jpg",
        alt: "Mercedes-AMG GT 63 4MATIC+ Coupé — foto 1 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_C192_1X7A0832.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-AMG_GT_63_%28C192%29_APXGP_Edition_DSC_0692.jpg/1920px-Mercedes-AMG_GT_63_%28C192%29_APXGP_Edition_DSC_0692.jpg",
        alt: "Mercedes-AMG GT 63 4MATIC+ Coupé — foto 2 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_GT_63_(C192)_APXGP_Edition_DSC_0692.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Mercedes-AMG_GT_63_Pro_%28C192%29_IAA_2025_DSC_2097.jpg/1920px-Mercedes-AMG_GT_63_Pro_%28C192%29_IAA_2025_DSC_2097.jpg",
        alt: "Mercedes-AMG GT 63 4MATIC+ Coupé — foto 3 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_GT_63_Pro_(C192)_IAA_2025_DSC_2097.jpg",
      },
    ],
    highlights: [
      "Tração 4MATIC+ totalmente variável",
      "Eixo traseiro esterçante de série",
      "Suspensão ativa AMG Active Ride Control",
    ],
    engine: {
      architecture: "V8 AMG biturbo",
      layout: "v8",
      displacement: 4.0,
      induction: "Biturbo (hot-V)",
      blueprint: AmgMotor,
      description: [
        "O V8 de 4,0 litros evolui em uma configuração com virabrequim cruzado, focada em torque abundante e som característico.",
        "O sistema 4MATIC+ permite variar a distribuição de torque entre os eixos, combinando tração e agilidade.",
      ],
    },
  },
  {
    slug: "mercedes-amg-one",
    brand: "mercedes-amg",
    model: "ONE",
    family: "AMG ONE",
    generation: "Hypercar",
    year: 2022,
    tagline: "Tecnologia de Fórmula 1 com placa.",
    introduction:
      "O AMG ONE transplanta a unidade de potência híbrida derivada da Fórmula 1 para um hipercarro de rua de produção limitada.",
    body: "hyper",
    powertrain: "hibrido",
    drivetrain: "AWD",
    transmission: "Automatizada de 7 marchas",
    performance: { powerCv: 1063, torqueNm: null, zeroToHundred: 2.9, topSpeed: 352 },
    paint: "#c9ccd1",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Mercedes-AMG_One_IAA_2023_1X7A0454.jpg/1920px-Mercedes-AMG_One_IAA_2023_1X7A0454.jpg",
        alt: "Mercedes-AMG ONE — foto 1 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_One_IAA_2023_1X7A0454.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Mercedes-AMG_One%2C_EMS_2024%2C_Essen_%28P1032097%29.jpg/1920px-Mercedes-AMG_One%2C_EMS_2024%2C_Essen_%28P1032097%29.jpg",
        alt: "Mercedes-AMG ONE — foto 2 de 3",
        credit: "Matti Blume · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_One,_EMS_2024,_Essen_(P1032097).jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Mercedes-AMG_One%2C_Techno-Classica_2025%2C_Essen_%28P1045566%29.jpg/1920px-Mercedes-AMG_One%2C_Techno-Classica_2025%2C_Essen_%28P1045566%29.jpg",
        alt: "Mercedes-AMG ONE — foto 3 de 3",
        credit: "Matti Blume · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_One,_Techno-Classica_2025,_Essen_(P1045566).jpg",
      },
    ],
    highlights: [
      "V6 1.6 turbo derivado diretamente da F1",
      "Quatro motores elétricos, incluindo o MGU-H",
      "Produção limitada a 275 unidades",
    ],
    engine: {
      architecture: "V6 turbo híbrido derivado da F1",
      layout: "v6",
      displacement: 1.6,
      induction: "Turbo + MGU-H + 3 motores elétricos",
      blueprint: null,
      description: [
        "O motor a combustão vem da tecnologia da equipe Mercedes de Fórmula 1, adaptado para uso em vias públicas e combustível comercial.",
        "Um motor elétrico acoplado ao turbo elimina o atraso de resposta, enquanto dois motores no eixo dianteiro criam tração integral com vetorização de torque.",
      ],
    },
  },
  {
    slug: "mercedes-sls-amg-black-series",
    brand: "mercedes-amg",
    model: "SLS AMG Black Series",
    family: "SLS",
    generation: "C197",
    year: 2013,
    tagline: "O último grande V8 aspirado da AMG.",
    introduction:
      "Portas asa-de-gaivota, motor dianteiro central e o lendário V8 6.2 aspirado levado ao seu limite de rotação.",
    body: "front-coupe",
    powertrain: "aspirado",
    drivetrain: "RWD",
    transmission: "AMG Speedshift DCT de 7 marchas",
    performance: { powerCv: 631, torqueNm: 635, zeroToHundred: 3.6, topSpeed: 315 },
    paint: "#f2f2ef",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/2014_Mercedes-Benz_SLS_AMG_Black_Series.jpg/1920px-2014_Mercedes-Benz_SLS_AMG_Black_Series.jpg",
        alt: "Mercedes-AMG SLS AMG Black Series — foto 1 de 3",
        credit: "MrWalkr · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2014_Mercedes-Benz_SLS_AMG_Black_Series.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/2013_Mercedes-Benz_SLS_AMG_Black_Series_white.jpg/1920px-2013_Mercedes-Benz_SLS_AMG_Black_Series_white.jpg",
        alt: "Mercedes-AMG SLS AMG Black Series — foto 2 de 3",
        credit: "MrWalkr · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2013_Mercedes-Benz_SLS_AMG_Black_Series_white.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Mercedes-Benz_SLS_AMG_Black_Series_Monaco.jpg/1920px-Mercedes-Benz_SLS_AMG_Black_Series_Monaco.jpg",
        alt: "Mercedes-AMG SLS AMG Black Series — foto 3 de 3",
        credit: "MrWalkr · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_SLS_AMG_Black_Series_Monaco.jpg",
      },
    ],
    highlights: [
      "Portas asa-de-gaivota em homenagem ao 300 SL",
      "Limite de rotação elevado em relação ao SLS padrão",
      "Componentes de carbono para redução de peso",
    ],
    engine: {
      architecture: "V8 aspirado M159",
      layout: "v8",
      displacement: 6.2,
      induction: "Aspiração natural",
      blueprint: null,
      description: [
        "O V8 de 6,2 litros foi revisado com componentes internos mais leves, permitindo rotações mais altas e uma entrega ainda mais intensa.",
        "Montado atrás do eixo dianteiro, o motor contribui para uma distribuição de peso favorável à tração traseira.",
      ],
    },
  },
  {
    slug: "mercedes-amg-c63-s-e-performance",
    brand: "mercedes-amg",
    model: "C 63 S E Performance",
    family: "Classe C AMG",
    generation: "W206",
    year: 2023,
    tagline: "Quatro cilindros, tecnologia de ponta.",
    introduction:
      "Uma ruptura com a tradição: o C 63 troca o V8 por um quatro cilindros turbo com turbina elétrica e um conjunto híbrido de alto desempenho.",
    body: "sedan",
    powertrain: "hibrido",
    drivetrain: "AWD",
    transmission: "AMG Speedshift MCT de 9 marchas",
    performance: { powerCv: 680, torqueNm: 1020, zeroToHundred: 3.4, topSpeed: 280 },
    paint: "#7a8590",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Mercedes-AMG_C_63_S_E_Performance_%2725_%281%29.jpg/1920px-Mercedes-AMG_C_63_S_E_Performance_%2725_%281%29.jpg",
        alt: "Mercedes-AMG C 63 S E Performance — foto 1 de 3",
        credit: "Oq10pass · CC0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_C_63_S_E_Performance_%2725_(1).jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Mercedes-AMG_C_63_S_E_Performance_%2725_%282%29.jpg/1920px-Mercedes-AMG_C_63_S_E_Performance_%2725_%282%29.jpg",
        alt: "Mercedes-AMG C 63 S E Performance — foto 2 de 3",
        credit: "Oq10pass · CC0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_C_63_S_E_Performance_%2725_(2).jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Mercedes-AMG_C_63_S_E_Performance.jpg/1920px-Mercedes-AMG_C_63_S_E_Performance.jpg",
        alt: "Mercedes-AMG C 63 S E Performance — foto 3 de 3",
        credit: "Alexandre Prevot · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_C_63_S_E_Performance.jpg",
      },
    ],
    highlights: [
      "Turbocompressor elétrico inspirado na F1",
      "Motor elétrico no eixo traseiro",
      "Eixo traseiro esterçante",
    ],
    engine: {
      architecture: "Quatro cilindros turbo + motor elétrico",
      layout: "inline-4",
      displacement: 2.0,
      induction: "Turbo eletrificado + motor elétrico traseiro",
      blueprint: null,
      description: [
        "O quatro cilindros de 2,0 litros é um dos mais potentes de série do mundo, com um turbocompressor assistido eletricamente para resposta imediata.",
        "O motor elétrico no eixo traseiro, alimentado por uma bateria de alto desempenho, soma potência e permite curtos trechos em modo elétrico.",
      ],
    },
  },
  {
    slug: "mercedes-amg-g-63",
    brand: "mercedes-amg",
    model: "G 63",
    family: "Classe G AMG",
    generation: "W465",
    year: 2025,
    tagline: "Ícone off-road com coração AMG.",
    introduction:
      "A silhueta mais reconhecível dos SUVs recebe o V8 biturbo da AMG e um sistema híbrido leve, mantendo a capacidade fora de estrada.",
    body: "suv",
    powertrain: "turbo",
    drivetrain: "AWD",
    transmission: "AMG Speedshift TCT de 9 marchas",
    performance: { powerCv: 585, torqueNm: 850, zeroToHundred: 4.4, topSpeed: 220 },
    paint: "#3f4a3c",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Mercedes-AMG_G_63_%282024%E2%80%93%29_DSC_0681.jpg/1920px-Mercedes-AMG_G_63_%282024%E2%80%93%29_DSC_0681.jpg",
        alt: "Mercedes-AMG G 63 — foto 1 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-AMG_G_63_(2024%E2%80%93)_DSC_0681.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/2025_Mercedes-Benz_G_63_AMG_front.jpg/1920px-2025_Mercedes-Benz_G_63_AMG_front.jpg",
        alt: "Mercedes-AMG G 63 — foto 2 de 3",
        credit: "LuvsMG481 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2025_Mercedes-Benz_G_63_AMG_front.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/2025_Mercedes-Benz_G_63_AMG_rear.jpg/1920px-2025_Mercedes-Benz_G_63_AMG_rear.jpg",
        alt: "Mercedes-AMG G 63 — foto 3 de 3",
        credit: "LuvsMG481 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2025_Mercedes-Benz_G_63_AMG_rear.jpg",
      },
    ],
    highlights: [
      "Três bloqueios de diferencial",
      "Assistência híbrida leve de 48 V",
      "Velocidade máxima limitada (240 km/h com AMG Driver's Package)",
    ],
    engine: {
      architecture: "V8 AMG biturbo + sistema 48 V",
      layout: "v8",
      displacement: 4.0,
      induction: "Biturbo (hot-V) + gerador de arranque integrado",
      blueprint: AmgMotor,
      description: [
        "O mesmo V8 biturbo de 4,0 litros da família AMG, combinado com um gerador de arranque de 48 V que suaviza as transições e soma torque.",
        "Mesmo com desempenho de esportivo, o G 63 mantém chassi de longarinas e reduzida para uso fora de estrada.",
      ],
    },
  },
];
