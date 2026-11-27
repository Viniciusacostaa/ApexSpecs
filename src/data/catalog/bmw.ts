import BmwFront from "@/assets/imagens/P90548546_highRes_the-all-new-bmw-m4-c.jpg";
import BmwTrack from "@/assets/imagens/P90548561_highRes_the-all-new-bmw-m4-c.jpg";
import BmwDetail from "@/assets/imagens/P90548566_highRes_the-all-new-bmw-m4-c.jpg";
import BmwRear from "@/assets/imagens/P90548570_highRes_the-all-new-bmw-m4-c.jpg";
import BmwMotor from "@/assets/imagens/BmwMotor.png";
import type { Vehicle } from "../types";

export const bmw: Vehicle[] = [
  {
    slug: "bmw-m4-cs",
    brand: "bmw",
    model: "M4 CS",
    family: "M4",
    generation: "G82 Competition Sport",
    year: 2025,
    tagline: "O seis em linha afiado ao extremo.",
    introduction:
      "Uma interpretação mais afiada do M4, unindo um seis em linha biturbo de alta rotação a um foco absoluto no piloto.",
    body: "front-coupe",
    powertrain: "turbo",
    drivetrain: "AWD",
    transmission: "M Steptronic de 8 marchas",
    performance: { powerCv: 550, torqueNm: 650, zeroToHundred: 3.4, topSpeed: 302 },
    paint: "#2b6fb6",
    featured: true,
    slides: [
      { src: BmwTrack, alt: "BMW M4 CS em pista" },
      { src: BmwFront, alt: "BMW M4 CS, vista dianteira três-quartos" },
      { src: BmwDetail, alt: "BMW M4 CS, detalhe externo" },
      { src: BmwRear, alt: "BMW M4 CS, vista traseira três-quartos" },
    ],
    highlights: [
      "Capô, teto e difusor em plástico reforçado com fibra de carbono",
      "Tração M xDrive com modo 2WD selecionável",
      "Calibração específica de chassi e suspensão",
    ],
    engine: {
      architecture: "Seis cilindros em linha M TwinPower Turbo",
      layout: "inline-6",
      displacement: 3.0,
      induction: "Biturbo",
      blueprint: BmwMotor,
      description: [
        "O M4 CS usa um seis em linha de 3,0 litros com tecnologia M TwinPower Turbo. Com todos os cilindros em uma única bancada, o layout é valorizado pelo equilíbrio natural e pela suavidade.",
        "Os dois turbocompressores constroem torque forte em uma faixa ampla de rotação, enquanto o caráter responsivo do motor torna a potência fácil de acessar na rua e no circuito.",
      ],
    },
  },
  {
    slug: "bmw-m4-competition-xdrive",
    brand: "bmw",
    model: "M4 Competition xDrive",
    family: "M4",
    generation: "G82 LCI",
    year: 2024,
    tagline: "Performance diária com tração total.",
    introduction:
      "A versão que equilibra uso cotidiano e desempenho de pista, com o mesmo seis em linha e uma calibração voltada a versatilidade.",
    body: "front-coupe",
    powertrain: "turbo",
    drivetrain: "AWD",
    transmission: "M Steptronic de 8 marchas",
    performance: { powerCv: 530, torqueNm: 650, zeroToHundred: 3.5, topSpeed: 290 },
    paint: "#e0b21b",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/2024_BMW_M4_%28G82%29_Competition_DSC_7856.jpg/1920px-2024_BMW_M4_%28G82%29_Competition_DSC_7856.jpg",
        alt: "BMW M4 Competition xDrive — foto 1 de 3",
        credit: "Alexander Migl · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2024_BMW_M4_(G82)_Competition_DSC_7856.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/2024_BMW_M4_%28G82%29_Competition_IMG_9375.jpg/1920px-2024_BMW_M4_%28G82%29_Competition_IMG_9375.jpg",
        alt: "BMW M4 Competition xDrive — foto 2 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2024_BMW_M4_(G82)_Competition_IMG_9375.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/2024_BMW_M4_%28G82%29_Competition_IMG_9367.jpg/1920px-2024_BMW_M4_%28G82%29_Competition_IMG_9367.jpg",
        alt: "BMW M4 Competition xDrive — foto 3 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2024_BMW_M4_(G82)_Competition_IMG_9367.jpg",
      },
    ],
    highlights: [
      "Velocidade máxima com M Driver's Package",
      "Faróis com assinatura de laser e iluminação revisada",
      "Modos 4WD, 4WD Sport e 2WD",
    ],
    engine: {
      architecture: "Seis cilindros em linha M TwinPower Turbo",
      layout: "inline-6",
      displacement: 3.0,
      induction: "Biturbo",
      blueprint: BmwMotor,
      description: [
        "O mesmo motor S58 do CS, aqui calibrado para uma entrega mais progressiva e utilizável no dia a dia.",
        "O sistema xDrive prioriza o eixo traseiro e só envia torque à frente quando necessário, preservando o comportamento típico de um BMW M.",
      ],
    },
  },
  {
    slug: "bmw-m2",
    brand: "bmw",
    model: "M2",
    family: "M2",
    generation: "G87",
    year: 2025,
    tagline: "Compacto, traseiro, sem concessões.",
    introduction:
      "O M mais compacto concentra o seis em linha biturbo em um entre-eixos curto e tração traseira, para uma experiência direta e envolvente.",
    body: "front-coupe",
    powertrain: "turbo",
    drivetrain: "RWD",
    transmission: "M Steptronic de 8 marchas · manual de 6",
    performance: { powerCv: 480, torqueNm: 600, zeroToHundred: 4.0, topSpeed: 285 },
    paint: "#3aa0c8",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/BMW_M2_%28G87%29_DSC_7397.jpg/1920px-BMW_M2_%28G87%29_DSC_7397.jpg",
        alt: "BMW M2 — foto 1 de 3",
        credit: "Alexander Migl · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:BMW_M2_(G87)_DSC_7397.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/BMW_G87_M2_1X7A6997.jpg/1920px-BMW_G87_M2_1X7A6997.jpg",
        alt: "BMW M2 — foto 2 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:BMW_G87_M2_1X7A6997.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/2025_BMW_G87_M2_IMG_2297.jpg/1920px-2025_BMW_G87_M2_IMG_2297.jpg",
        alt: "BMW M2 — foto 3 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2025_BMW_G87_M2_IMG_2297.jpg",
      },
    ],
    highlights: [
      "Ainda disponível com câmbio manual de seis marchas",
      "Tração traseira com diferencial M ativo",
      "Velocidade máxima com M Driver's Package",
    ],
    engine: {
      architecture: "Seis cilindros em linha M TwinPower Turbo",
      layout: "inline-6",
      displacement: 3.0,
      induction: "Biturbo",
      blueprint: null,
      description: [
        "Derivado do mesmo bloco do M3 e do M4, o motor do M2 entrega o caráter de alta rotação da família em um pacote menor e mais leve.",
        "A combinação de tração traseira e entre-eixos curto torna o carro ágil e comunicativo no limite.",
      ],
    },
  },
  {
    slug: "bmw-m5",
    brand: "bmw",
    model: "M5",
    family: "M5",
    generation: "G90",
    year: 2025,
    tagline: "O super sedã entra na era híbrida.",
    introduction:
      "A sétima geração do M5 adota um V8 biturbo híbrido plug-in, tornando-se o M5 mais potente da história da linha.",
    body: "sedan",
    powertrain: "hibrido",
    drivetrain: "AWD",
    transmission: "M Steptronic de 8 marchas",
    performance: { powerCv: 727, torqueNm: 1000, zeroToHundred: 3.5, topSpeed: 305 },
    paint: "#4a5058",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/BMW_M5_%28G90%29_MYLE_Festival_2025_DSC_9648.jpg/1920px-BMW_M5_%28G90%29_MYLE_Festival_2025_DSC_9648.jpg",
        alt: "BMW M5 — foto 1 de 3",
        credit: "Alexander Migl · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:BMW_M5_(G90)_MYLE_Festival_2025_DSC_9648.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/BMW_M5_%28G90%29_MYLE_Festival_2025_DSC_9764.jpg/1920px-BMW_M5_%28G90%29_MYLE_Festival_2025_DSC_9764.jpg",
        alt: "BMW M5 — foto 2 de 3",
        credit: "Alexander Migl · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:BMW_M5_(G90)_MYLE_Festival_2025_DSC_9764.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/BMW_M5_%28G90%29_MYLE_Festival_2025_DSC_9646.jpg/1920px-BMW_M5_%28G90%29_MYLE_Festival_2025_DSC_9646.jpg",
        alt: "BMW M5 — foto 3 de 3",
        credit: "Alexander Migl · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:BMW_M5_(G90)_MYLE_Festival_2025_DSC_9646.jpg",
      },
    ],
    highlights: [
      "Híbrido plug-in com modo de condução elétrico",
      "Velocidade máxima com M Driver's Package",
      "Também disponível na carroceria Touring",
    ],
    engine: {
      architecture: "V8 M TwinPower Turbo + motor elétrico",
      layout: "v8",
      displacement: 4.4,
      induction: "Biturbo + motor elétrico integrado ao câmbio",
      blueprint: null,
      description: [
        "O V8 de 4,4 litros trabalha com um motor elétrico integrado à transmissão, que preenche as baixas rotações e soma potência em aceleração plena.",
        "A bateria permite rodar em modo elétrico em trajetos urbanos, enquanto o sistema M xDrive distribui o torque entre os eixos.",
      ],
    },
  },
  {
    slug: "bmw-m8-competition",
    brand: "bmw",
    model: "M8 Competition Coupé",
    family: "M8",
    generation: "F92",
    year: 2022,
    tagline: "O grand tourer da divisão M.",
    introduction:
      "O topo da linha de cupês da BMW: um V8 biturbo de grande torque, tração integral e uma proposta de longa distância em alta velocidade.",
    body: "front-coupe",
    powertrain: "turbo",
    drivetrain: "AWD",
    transmission: "M Steptronic de 8 marchas",
    performance: { powerCv: 625, torqueNm: 750, zeroToHundred: 3.2, topSpeed: 305 },
    paint: "#14315c",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/BMW_M8_F92_Coup%C3%A9_Competition_%2853656015156%29.jpg/1920px-BMW_M8_F92_Coup%C3%A9_Competition_%2853656015156%29.jpg",
        alt: "BMW M8 Competition Coupé — foto 1 de 3",
        credit: "Alexandre Prevot from Nancy, France · CC BY-SA 2.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:BMW_M8_F92_Coup%C3%A9_Competition_(53656015156).jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/BMW_M8_Competition_Coup%C3%A9_F92_%2853598077098%29.jpg/1920px-BMW_M8_Competition_Coup%C3%A9_F92_%2853598077098%29.jpg",
        alt: "BMW M8 Competition Coupé — foto 2 de 3",
        credit: "Alexandre Prevot from Nancy, France · CC BY-SA 2.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:BMW_M8_Competition_Coup%C3%A9_F92_(53598077098).jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/The_frontview_of_BMW_M8_Coup%C3%A9_Competition_%28F92%29_with_M_Performance_Parts.jpg/1920px-The_frontview_of_BMW_M8_Coup%C3%A9_Competition_%28F92%29_with_M_Performance_Parts.jpg",
        alt: "BMW M8 Competition Coupé — foto 3 de 3",
        credit: "Tokumeigakarinoaoshima · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:The_frontview_of_BMW_M8_Coup%C3%A9_Competition_(F92)_with_M_Performance_Parts.jpg",
      },
    ],
    highlights: [
      "Velocidade máxima com M Driver's Package",
      "Teto em fibra de carbono",
      "Modo 2WD para tração exclusivamente traseira",
    ],
    engine: {
      architecture: "V8 M TwinPower Turbo",
      layout: "v8",
      displacement: 4.4,
      induction: "Biturbo (hot-V)",
      blueprint: null,
      description: [
        "As turbinas ficam entre as bancadas do V, encurtando o caminho dos gases e melhorando a resposta.",
        "O conjunto foi pensado para entregar aceleração contínua em alta velocidade, coerente com a vocação de grand tourer.",
      ],
    },
  },
  {
    slug: "bmw-m3-csl-e46",
    brand: "bmw",
    model: "M3 CSL",
    family: "M3",
    generation: "E46",
    year: 2003,
    tagline: "Um clássico da leveza.",
    introduction:
      "Uma referência histórica: o M3 CSL removeu peso, adicionou carbono e elevou o seis em linha aspirado a um novo patamar de reação.",
    body: "front-coupe",
    powertrain: "aspirado",
    drivetrain: "RWD",
    transmission: "SMG II de 6 marchas",
    performance: { powerCv: 360, torqueNm: 370, zeroToHundred: 4.9, topSpeed: 250 },
    paint: "#b8bcc2",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/BMW_M3_CSL_Silver.jpg/1920px-BMW_M3_CSL_Silver.jpg",
        alt: "BMW M3 CSL — foto 1 de 3",
        credit: "MrWalkr · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:BMW_M3_CSL_Silver.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/2004_BMW_M3_CSL_4.jpg/1920px-2004_BMW_M3_CSL_4.jpg",
        alt: "BMW M3 CSL — foto 2 de 3",
        credit: "Calreyn88 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2004_BMW_M3_CSL_4.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/2003_BMW_M3_CSL_Silver_HCC23_E46.jpg/1920px-2003_BMW_M3_CSL_Silver_HCC23_E46.jpg",
        alt: "BMW M3 CSL — foto 3 de 3",
        credit: "MrWalkr · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2003_BMW_M3_CSL_Silver_HCC23_E46.jpg",
      },
    ],
    highlights: [
      "Teto em fibra de carbono para baixar o centro de gravidade",
      "Admissão em carbono com som marcante",
      "Velocidade máxima limitada eletronicamente",
    ],
    engine: {
      architecture: "Seis cilindros em linha aspirado",
      layout: "inline-6",
      displacement: 3.2,
      induction: "Aspiração natural",
      blueprint: null,
      description: [
        "Seis corpos de borboleta individuais e uma caixa de ar em carbono dão ao motor uma resposta imediata e um ronco de admissão característico.",
        "A filosofia CSL — Coupé Sport Leichtbau — priorizava leveza e precisão em vez de potência bruta.",
      ],
    },
  },
];
