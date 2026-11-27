import type { Vehicle } from "../types";

export const lamborghini: Vehicle[] = [
  {
    slug: "lamborghini-revuelto",
    brand: "lamborghini",
    model: "Revuelto",
    family: "V12",
    generation: "LB744",
    year: 2024,
    tagline: "O V12 aspirado encontra a eletrificação.",
    introduction:
      "O sucessor do Aventador inaugura a era HPEV da Lamborghini, mantendo um V12 aspirado central e somando três motores elétricos.",
    body: "hyper",
    powertrain: "hibrido",
    drivetrain: "AWD",
    transmission: "DCT de 8 marchas (transversal)",
    performance: { powerCv: 1015, torqueNm: null, zeroToHundred: 2.5, topSpeed: 350, topSpeedIsMinimum: true },
    paint: "#7ac943",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Lamborghini_Revuelto_Auto_Zuerich_2023_1X7A1103.jpg/1920px-Lamborghini_Revuelto_Auto_Zuerich_2023_1X7A1103.jpg",
        alt: "Lamborghini Revuelto — foto 1 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Lamborghini_Revuelto_Auto_Zuerich_2023_1X7A1103.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Lamborghini_Revuelto_IMG_0562.jpg/1920px-Lamborghini_Revuelto_IMG_0562.jpg",
        alt: "Lamborghini Revuelto — foto 2 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Lamborghini_Revuelto_IMG_0562.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Lamborghini_Revuelto_DSC_6987.jpg/1920px-Lamborghini_Revuelto_DSC_6987.jpg",
        alt: "Lamborghini Revuelto — foto 3 de 3",
        credit: "Alexander Migl · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Lamborghini_Revuelto_DSC_6987.jpg",
      },
    ],
    highlights: [
      "Primeiro HPEV (High Performance Electrified Vehicle) da marca",
      "Monofuselage em fibra de carbono",
      "Bateria posicionada no túnel central",
    ],
    engine: {
      architecture: "V12 aspirado + três motores elétricos",
      layout: "v12",
      displacement: 6.5,
      induction: "Aspiração natural + 3 motores elétricos",
      blueprint: null,
      description: [
        "O novo V12 de 6,5 litros é combinado a dois motores elétricos na dianteira e um terceiro integrado à transmissão, que fica atrás do motor.",
        "Os motores dianteiros permitem tração integral elétrica e vetorização de torque, enquanto o V12 preserva a sonoridade característica da marca.",
      ],
    },
  },
  {
    slug: "lamborghini-temerario",
    brand: "lamborghini",
    model: "Temerario",
    family: "Super Sports",
    generation: "LB634",
    year: 2025,
    tagline: "Fuori Concorso: o V8 de altíssima rotação.",
    introduction:
      "Substituto do Huracán, o Temerario adota um V8 biturbo híbrido capaz de rotações raras para um motor sobrealimentado.",
    body: "mid-coupe",
    powertrain: "hibrido",
    drivetrain: "AWD",
    transmission: "DCT de 8 marchas",
    performance: { powerCv: 920, torqueNm: null, zeroToHundred: 2.7, topSpeed: 343 },
    paint: "#e4572e",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Lamborghini_Temerario_IMG_5367.jpg/1920px-Lamborghini_Temerario_IMG_5367.jpg",
        alt: "Lamborghini Temerario — foto 1 de 3",
        credit: "Alexander Migl · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Lamborghini_Temerario_IMG_5367.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Lamborghini_Temerario_2025.jpg/1920px-Lamborghini_Temerario_2025.jpg",
        alt: "Lamborghini Temerario — foto 2 de 3",
        credit: "Calreyn88 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Lamborghini_Temerario_2025.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/2025_Lamborghini_Temerario_rear.jpg/1920px-2025_Lamborghini_Temerario_rear.jpg",
        alt: "Lamborghini Temerario — foto 3 de 3",
        credit: "MrWalkr · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2025_Lamborghini_Temerario_rear.jpg",
      },
    ],
    highlights: [
      "Limite de rotação de 10.000 rpm",
      "Três motores elétricos e tração integral",
      "Chassi em alumínio inédito",
    ],
    engine: {
      architecture: "V8 biturbo + três motores elétricos",
      layout: "v8",
      displacement: 4.0,
      induction: "Biturbo (hot-V) + 3 motores elétricos",
      blueprint: null,
      description: [
        "O V8 de 4,0 litros com virabrequim plano foi projetado para girar alto, uma escolha rara entre motores biturbo de produção.",
        "Os motores elétricos completam a tração integral e oferecem respostas imediatas que complementam a entrega do motor a combustão.",
      ],
    },
  },
  {
    slug: "lamborghini-huracan-sto",
    brand: "lamborghini",
    model: "Huracán STO",
    family: "Huracán",
    generation: "LB724",
    year: 2021,
    tagline: "Super Trofeo Omologata.",
    introduction:
      "Inspirado nos carros de corrida Super Trofeo e GT3, o STO leva o V10 aspirado e a tração traseira a um foco absoluto de pista.",
    body: "mid-coupe",
    powertrain: "aspirado",
    drivetrain: "RWD",
    transmission: "DCT de 7 marchas",
    performance: { powerCv: 640, torqueNm: 565, zeroToHundred: 3.0, topSpeed: 310 },
    paint: "#2a7de1",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Lamborghini_Huracan_STO_1X7A0297.jpg/1920px-Lamborghini_Huracan_STO_1X7A0297.jpg",
        alt: "Lamborghini Huracán STO — foto 1 de 3",
        credit: "Alexander Migl · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_STO_1X7A0297.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Lamborghini_Huracan_STO_1X7A7216.jpg/1920px-Lamborghini_Huracan_STO_1X7A7216.jpg",
        alt: "Lamborghini Huracán STO — foto 2 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_STO_1X7A7216.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Lamborghini_Huracan_STO_23.jpg/1920px-Lamborghini_Huracan_STO_23.jpg",
        alt: "Lamborghini Huracán STO — foto 3 de 3",
        credit: "Calreyn88 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_STO_23.jpg",
      },
    ],
    highlights: [
      "Cofango — capô e para-lamas dianteiros em peça única",
      "Asa traseira ajustável e barbatana de tubarão",
      "Freios de carbono-cerâmica CCM-R",
    ],
    engine: {
      architecture: "V10 aspirado",
      layout: "v10",
      displacement: 5.2,
      induction: "Aspiração natural",
      blueprint: null,
      description: [
        "O V10 de 5,2 litros aspirado é conhecido pela resposta imediata e pela sonoridade aguda em altas rotações.",
        "Com tração exclusivamente traseira, o STO prioriza envolvimento e leveza em vez de tração máxima.",
      ],
    },
  },
];
