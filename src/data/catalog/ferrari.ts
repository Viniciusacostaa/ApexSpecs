import type { Vehicle } from "../types";

export const ferrari: Vehicle[] = [
  {
    slug: "ferrari-296-gtb",
    brand: "ferrari",
    model: "296 GTB",
    family: "296",
    generation: "F171",
    year: 2022,
    tagline: "Seis cilindros, emoção de doze.",
    introduction:
      "A Ferrari redefine o prazer de dirigir com um V6 biturbo híbrido plug-in de motor central, compacto e extraordinariamente responsivo.",
    body: "mid-coupe",
    powertrain: "hibrido",
    drivetrain: "RWD",
    transmission: "DCT de 8 marchas",
    performance: { powerCv: 830, torqueNm: 740, zeroToHundred: 2.9, topSpeed: 330, topSpeedIsMinimum: true },
    paint: "#d40000",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Ferrari_296_GTB_1X7A6377.jpg/1920px-Ferrari_296_GTB_1X7A6377.jpg",
        alt: "Ferrari 296 GTB — foto 1 de 3",
        credit: "Alexander Migl · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Ferrari_296_GTB_1X7A6377.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Ferrari_296_GTB_IMG_8865.jpg/1920px-Ferrari_296_GTB_IMG_8865.jpg",
        alt: "Ferrari 296 GTB — foto 2 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Ferrari_296_GTB_IMG_8865.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Ferrari_296_GTB_MYLE_Festival_2025_DSC_9456.jpg/1920px-Ferrari_296_GTB_MYLE_Festival_2025_DSC_9456.jpg",
        alt: "Ferrari 296 GTB — foto 3 de 3",
        credit: "Alexander Migl · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Ferrari_296_GTB_MYLE_Festival_2025_DSC_9456.jpg",
      },
    ],
    highlights: [
      "V6 com ângulo de 120° entre bancadas",
      "Modo eDrive com autonomia elétrica curta",
      "Pacote Assetto Fiorano voltado a pista",
    ],
    engine: {
      architecture: "V6 120° biturbo + motor elétrico",
      layout: "v6",
      displacement: 3.0,
      induction: "Biturbo (hot-V) + MGU-K",
      blueprint: null,
      description: [
        "O ângulo de 120° entre as bancadas abre espaço para as turbinas no centro do V, reduzindo o centro de gravidade e o tamanho do conjunto.",
        "O motor elétrico entre o motor e o câmbio preenche as baixas rotações e permite circular em modo totalmente elétrico.",
      ],
    },
  },
  {
    slug: "ferrari-sf90-stradale",
    brand: "ferrari",
    model: "SF90 Stradale",
    family: "SF90",
    generation: "F173",
    year: 2020,
    tagline: "O primeiro híbrido plug-in de Maranello.",
    introduction:
      "Três motores elétricos e um V8 biturbo trabalham juntos em um supercarro de tração integral que antecipa o futuro da marca.",
    body: "mid-coupe",
    powertrain: "hibrido",
    drivetrain: "AWD",
    transmission: "DCT de 8 marchas",
    performance: { powerCv: 1000, torqueNm: 800, zeroToHundred: 2.5, topSpeed: 340 },
    paint: "#b3001b",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/2021_Ferrari_SF90_Stradale_3.jpg/1920px-2021_Ferrari_SF90_Stradale_3.jpg",
        alt: "Ferrari SF90 Stradale — foto 1 de 3",
        credit: "Calreyn88 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2021_Ferrari_SF90_Stradale_3.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Ferrari_SF90_Stradale_Monaco.jpg/1920px-Ferrari_SF90_Stradale_Monaco.jpg",
        alt: "Ferrari SF90 Stradale — foto 2 de 3",
        credit: "Calreyn88 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Ferrari_SF90_Stradale_Monaco.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Ferrari_SF90_Stradale_Mayfair.jpg/1920px-Ferrari_SF90_Stradale_Mayfair.jpg",
        alt: "Ferrari SF90 Stradale — foto 3 de 3",
        credit: "Calreyn88 · CC BY 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Ferrari_SF90_Stradale_Mayfair.jpg",
      },
    ],
    highlights: [
      "Dois motores elétricos no eixo dianteiro",
      "Tração dianteira elétrica com vetorização de torque",
      "Versão Spider com teto rígido retrátil",
    ],
    engine: {
      architecture: "V8 biturbo + três motores elétricos",
      layout: "v8",
      displacement: 4.0,
      induction: "Biturbo + 3 motores elétricos",
      blueprint: null,
      description: [
        "O V8 biturbo central é complementado por um motor elétrico traseiro e dois na dianteira, criando um sistema de tração integral sem eixo cardã.",
        "A arquitetura permite arrancadas em modo elétrico e uma entrega combinada de potência que alcança quatro dígitos.",
      ],
    },
  },
  {
    slug: "ferrari-812-competizione",
    brand: "ferrari",
    model: "812 Competizione",
    family: "812",
    generation: "F152M",
    year: 2022,
    tagline: "O V12 aspirado em sua forma máxima.",
    introduction:
      "Uma celebração do V12 aspirado dianteiro: mais rotação, mais potência e aerodinâmica refinada em uma série limitada.",
    body: "front-coupe",
    powertrain: "aspirado",
    drivetrain: "RWD",
    transmission: "DCT de 7 marchas",
    performance: { powerCv: 830, torqueNm: 692, zeroToHundred: 2.85, topSpeed: 340 },
    paint: "#f0c419",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/2023_Ferrari_812_Competizione_Aperta_3.jpg/1920px-2023_Ferrari_812_Competizione_Aperta_3.jpg",
        alt: "Ferrari 812 Competizione A (versão Aperta) — foto 1 de 3",
        credit: "Calreyn88 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2023_Ferrari_812_Competizione_Aperta_3.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/2023_Ferrari_812_Competizione_Aperta_2.jpg/1920px-2023_Ferrari_812_Competizione_Aperta_2.jpg",
        alt: "Ferrari 812 Competizione A (versão Aperta) — foto 2 de 3",
        credit: "Calreyn88 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2023_Ferrari_812_Competizione_Aperta_2.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/2024_Ferrari_812_Competizione_Aperta.jpg/1920px-2024_Ferrari_812_Competizione_Aperta.jpg",
        alt: "Ferrari 812 Competizione A (versão Aperta) — foto 3 de 3",
        credit: "Calreyn88 · CC BY 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2024_Ferrari_812_Competizione_Aperta.jpg",
      },
    ],
    highlights: [
      "Limite de rotação próximo de 9.500 rpm",
      "Esterçamento independente das rodas traseiras",
      "Vidro traseiro substituído por painel de alumínio",
    ],
    engine: {
      architecture: "V12 65° aspirado",
      layout: "v12",
      displacement: 6.5,
      induction: "Aspiração natural",
      blueprint: null,
      description: [
        "O V12 de 6,5 litros recebeu bielas de titânio e componentes revisados para alcançar rotações extremas para um motor deste porte.",
        "Montado atrás do eixo dianteiro, o motor mantém a tradição dos grandes Ferrari de motor dianteiro e tração traseira.",
      ],
    },
  },
];
