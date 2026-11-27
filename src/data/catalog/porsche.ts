import CimaPorsche from "@/assets/imagens/CimaPorsche.png";
import FrentePorsche from "@/assets/imagens/FrentePorsche.png";
import PorscheRear from "@/assets/imagens/911 GT3 (2027) purple.jpg";
import PorscheFront from "@/assets/imagens/911 GT3 (2027).jpg";
import PorscheBlueprint from "@/assets/imagens/PorscheMotor.png";
import type { Vehicle } from "../types";

export const porsche: Vehicle[] = [
  {
    slug: "porsche-911-gt3",
    brand: "porsche",
    model: "911 GT3",
    family: "911",
    generation: "992.2",
    year: 2027,
    tagline: "Aspirado, preciso, inevitável.",
    introduction:
      "Um ícone de aspiração natural moldado pela precisão, pelo equilíbrio e por uma conexão direta entre piloto e máquina.",
    body: "rear-coupe",
    powertrain: "aspirado",
    drivetrain: "RWD",
    transmission: "PDK de 7 marchas",
    performance: { powerCv: 510, torqueNm: 450, zeroToHundred: 3.4, topSpeed: 311 },
    paint: "#6d4bd8",
    featured: true,
    slides: [
      { src: PorscheFront, alt: "Porsche 911 GT3, vista dianteira três-quartos" },
      { src: CimaPorsche, alt: "Porsche 911 GT3, vista elevada" },
      { src: FrentePorsche, alt: "Porsche 911 GT3, vista frontal" },
      { src: PorscheRear, alt: "Porsche 911 GT3, vista traseira" },
    ],
    highlights: [
      "Boxer de seis cilindros aspirado montado atrás do eixo traseiro",
      "Suspensão dianteira de duplo triângulo derivada das pistas",
      "Asa traseira fixa e difusor para carga aerodinâmica real",
    ],
    engine: {
      architecture: "Boxer de seis cilindros aspirado",
      layout: "flat-6",
      displacement: 4.0,
      induction: "Aspiração natural",
      blueprint: PorscheBlueprint,
      description: [
        "O boxer de 4,0 litros do 911 GT3 posiciona seis cilindros horizontalmente opostos na traseira do carro. O layout compacto mantém o centro de gravidade baixo enquanto os pistões opostos se equilibram ao longo do virabrequim.",
        "Sem turbocompressores entre o acelerador e os cilindros, a resposta é imediata e a potência cresce de forma progressiva conforme o giro sobe. O resultado é um conjunto definido tanto por precisão e feedback quanto por números.",
      ],
    },
  },
  {
    slug: "porsche-911-gt3-rs",
    brand: "porsche",
    model: "911 GT3 RS",
    family: "911",
    generation: "992.1",
    year: 2023,
    tagline: "Aerodinâmica ativa como linguagem.",
    introduction:
      "A interpretação mais radical do 911 aspirado: um carro de pista homologado para as ruas, guiado pela aerodinâmica e pela leveza.",
    body: "rear-coupe",
    powertrain: "aspirado",
    drivetrain: "RWD",
    transmission: "PDK de 7 marchas",
    performance: { powerCv: 525, torqueNm: 465, zeroToHundred: 3.2, topSpeed: 296 },
    paint: "#2fbf71",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Porsche_992_GT3_RS_DSC_9055.jpg/1920px-Porsche_992_GT3_RS_DSC_9055.jpg",
        alt: "Porsche 911 GT3 RS — foto 1 de 3",
        credit: "Alexander Migl · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Porsche_992_GT3_RS_DSC_9055.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Black_Porsche_992_GT3_RS_in_Los_Gatos_dllu.jpg/1920px-Black_Porsche_992_GT3_RS_in_Los_Gatos_dllu.jpg",
        alt: "Porsche 911 GT3 RS — foto 2 de 3",
        credit: "Daniel Lu (User:dllu) · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Black_Porsche_992_GT3_RS_in_Los_Gatos_dllu.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Porsche_992_GT3_RS_MYLE_Festival_2025_DSC_9586.jpg/1920px-Porsche_992_GT3_RS_MYLE_Festival_2025_DSC_9586.jpg",
        alt: "Porsche 911 GT3 RS — foto 3 de 3",
        credit: "Alexander Migl · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Porsche_992_GT3_RS_MYLE_Festival_2025_DSC_9586.jpg",
      },
    ],
    highlights: [
      "DRS ativo na asa traseira com acionamento pelo volante",
      "Radiador central único no lugar do porta-malas dianteiro",
      "Ajustes de amortecimento e diferencial direto no volante",
    ],
    engine: {
      architecture: "Boxer de seis cilindros aspirado",
      layout: "flat-6",
      displacement: 4.0,
      induction: "Aspiração natural",
      blueprint: null,
      description: [
        "Compartilha a base do 4,0 litros do GT3 com calibração própria e corpos de borboleta individuais, mantendo a resposta instantânea típica dos motores aspirados de alta rotação.",
        "No RS, o motor é apenas parte da equação: o pacote aerodinâmico redefine a velocidade em curvas e muda o caráter do carro em pista.",
      ],
    },
  },
  {
    slug: "porsche-911-turbo-s",
    brand: "porsche",
    model: "911 Turbo S",
    family: "911",
    generation: "992.2 T-Hybrid",
    year: 2026,
    tagline: "O grand tourer que dobra o tempo.",
    introduction:
      "O 911 mais potente da linha de produção combina biturbo, eletrificação e tração integral em um pacote utilizável todos os dias.",
    body: "rear-coupe",
    powertrain: "hibrido",
    drivetrain: "AWD",
    transmission: "PDK de 8 marchas",
    performance: { powerCv: 711, torqueNm: 800, zeroToHundred: 2.5, topSpeed: 322 },
    paint: "#9aa3ad",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/2025_Porsche_992_Turbo_S_coupes_IAA_2025_DSC_1835.jpg/1920px-2025_Porsche_992_Turbo_S_coupes_IAA_2025_DSC_1835.jpg",
        alt: "Porsche 911 Turbo S — foto 1 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2025_Porsche_992_Turbo_S_coupes_IAA_2025_DSC_1835.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/2025_Porsche_992_Turbo_S_coupes_IAA_2025_DSC_1841.jpg/1920px-2025_Porsche_992_Turbo_S_coupes_IAA_2025_DSC_1841.jpg",
        alt: "Porsche 911 Turbo S — foto 2 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2025_Porsche_992_Turbo_S_coupes_IAA_2025_DSC_1841.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/2025_Porsche_992_Turbo_S_coupes_IAA_2025_DSC_1840.jpg/1920px-2025_Porsche_992_Turbo_S_coupes_IAA_2025_DSC_1840.jpg",
        alt: "Porsche 911 Turbo S — foto 3 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2025_Porsche_992_Turbo_S_coupes_IAA_2025_DSC_1840.jpg",
      },
    ],
    highlights: [
      "Turbocompressores eletrificados reduzem o atraso de resposta",
      "Tração integral com distribuição variável de torque",
      "Interior de grand tourer com desempenho de supercarro",
    ],
    engine: {
      architecture: "Boxer de seis cilindros biturbo T-Hybrid",
      layout: "flat-6",
      displacement: 3.6,
      induction: "Biturbo eletrificado + motor elétrico",
      blueprint: null,
      description: [
        "O sistema T-Hybrid integra motores elétricos aos turbocompressores, que podem acelerar as turbinas antes do fluxo de gases de escape e recuperar energia em seguida.",
        "Um motor elétrico adicional na transmissão soma torque em baixas rotações, criando uma entrega contínua do primeiro metro até a velocidade máxima.",
      ],
    },
  },
  {
    slug: "porsche-911-carrera-gts",
    brand: "porsche",
    model: "911 Carrera GTS",
    family: "911",
    generation: "992.2 T-Hybrid",
    year: 2025,
    tagline: "O ponto de equilíbrio da linha 911.",
    introduction:
      "A estreia da eletrificação no 911: o GTS usa um conjunto T-Hybrid para unir resposta imediata e eficiência sem perder o caráter do boxer.",
    body: "rear-coupe",
    powertrain: "hibrido",
    drivetrain: "RWD",
    transmission: "PDK de 8 marchas",
    performance: { powerCv: 541, torqueNm: 610, zeroToHundred: 3.0, topSpeed: 312 },
    paint: "#c8102e",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/2024_Porsche_911_992_Carrera_GTS_%2824306%29.jpg/1920px-2024_Porsche_911_992_Carrera_GTS_%2824306%29.jpg",
        alt: "Porsche 911 Carrera GTS — foto 1 de 3",
        credit: "Calreyn88 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2024_Porsche_911_992_Carrera_GTS_(24306).jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Porsche_911_%28992%29_Carrera_GTS.jpg/1920px-Porsche_911_%28992%29_Carrera_GTS.jpg",
        alt: "Porsche 911 Carrera GTS — foto 2 de 3",
        credit: "MrWalkr · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Porsche_911_(992)_Carrera_GTS.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Porsche_992_Carrera_4_GTS_1X7A7209.jpg/1920px-Porsche_992_Carrera_4_GTS_1X7A7209.jpg",
        alt: "Porsche 911 Carrera GTS — foto 3 de 3",
        credit: "Alexander-93 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Porsche_992_Carrera_4_GTS_1X7A7209.jpg",
      },
    ],
    highlights: [
      "Primeiro 911 de rua com sistema híbrido",
      "Turbocompressor único com motor elétrico integrado",
      "Bateria de alta tensão compacta, sem recarga externa",
    ],
    engine: {
      architecture: "Boxer de seis cilindros turbo T-Hybrid",
      layout: "flat-6",
      displacement: 3.6,
      induction: "Turbo eletrificado + motor elétrico",
      blueprint: null,
      description: [
        "Um único turbocompressor eletrificado substitui o par de turbinas tradicional, permitindo pressão de sobrealimentação quase imediata.",
        "O motor elétrico integrado à transmissão complementa o boxer nas saídas de curva, e a energia é recuperada nas frenagens.",
      ],
    },
  },
  {
    slug: "porsche-718-cayman-gt4-rs",
    brand: "porsche",
    model: "718 Cayman GT4 RS",
    family: "718",
    generation: "982",
    year: 2022,
    tagline: "Motor central, alma de GT3.",
    introduction:
      "O Cayman recebe o boxer aspirado de 4,0 litros derivado do GT3 e se transforma no Porsche de motor central mais focado em pista da geração.",
    body: "mid-coupe",
    powertrain: "aspirado",
    drivetrain: "RWD",
    transmission: "PDK de 7 marchas",
    performance: { powerCv: 500, torqueNm: 450, zeroToHundred: 3.4, topSpeed: 315 },
    paint: "#e8e4da",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/2022_Porsche_718_Cayman_GT4_RS_Weissach.jpg/1920px-2022_Porsche_718_Cayman_GT4_RS_Weissach.jpg",
        alt: "Porsche 718 Cayman GT4 RS — foto 1 de 3",
        credit: "MrWalkr · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2022_Porsche_718_Cayman_GT4_RS_Weissach.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/2022_Porsche_718_Cayman_GT4_RS_Weissach_Package.jpg/1920px-2022_Porsche_718_Cayman_GT4_RS_Weissach_Package.jpg",
        alt: "Porsche 718 Cayman GT4 RS — foto 2 de 3",
        credit: "MrWalkr · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2022_Porsche_718_Cayman_GT4_RS_Weissach_Package.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/2024_Porsche_718_Cayman_GT4_RS_SCD24.jpg/1920px-2024_Porsche_718_Cayman_GT4_RS_SCD24.jpg",
        alt: "Porsche 718 Cayman GT4 RS — foto 3 de 3",
        credit: "MrWalkr · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2024_Porsche_718_Cayman_GT4_RS_SCD24.jpg",
      },
    ],
    highlights: [
      "Admissão de ar posicionada logo atrás da cabeça do motorista",
      "Motor central para distribuição de peso ideal",
      "Rotação máxima próxima de 9.000 rpm",
    ],
    engine: {
      architecture: "Boxer de seis cilindros aspirado",
      layout: "flat-6",
      displacement: 4.0,
      induction: "Aspiração natural",
      blueprint: null,
      description: [
        "Posicionado entre o cockpit e o eixo traseiro, o boxer fica próximo ao centro de massa do carro, o que favorece trocas de direção rápidas e previsíveis.",
        "As entradas de ar laterais alimentam diretamente a admissão, tornando o som do motor parte integrante da experiência dentro da cabine.",
      ],
    },
  },
  {
    slug: "porsche-taycan-turbo-gt",
    brand: "porsche",
    model: "Taycan Turbo GT",
    family: "Taycan",
    generation: "J1.2",
    year: 2024,
    tagline: "A eletricidade em sua forma mais extrema.",
    introduction:
      "O Taycan mais potente já produzido leva a plataforma elétrica da Porsche ao limite, com foco em aceleração e desempenho repetível em pista.",
    body: "sedan",
    powertrain: "eletrico",
    drivetrain: "AWD",
    transmission: "Transmissão de 2 velocidades (eixo traseiro)",
    performance: { powerCv: 1108, torqueNm: 1340, zeroToHundred: 2.3, topSpeed: 290 },
    paint: "#1c2533",
    // Fotos: Wikimedia Commons (licenças livres; autor e licença exibidos no site).
    slides: [
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/2024_Porsche_Taycan_Turbo_GT_Weissach.jpg/1920px-2024_Porsche_Taycan_Turbo_GT_Weissach.jpg",
        alt: "Porsche Taycan Turbo GT — foto 1 de 3",
        credit: "Calreyn88 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2024_Porsche_Taycan_Turbo_GT_Weissach.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Porsche_Taycan_Turbo_GT_MYLE_Festival_2025_DSC_9442.jpg/1920px-Porsche_Taycan_Turbo_GT_MYLE_Festival_2025_DSC_9442.jpg",
        alt: "Porsche Taycan Turbo GT — foto 2 de 3",
        credit: "Alexander Migl · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Porsche_Taycan_Turbo_GT_MYLE_Festival_2025_DSC_9442.jpg",
      },
      {
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/2024_Porsche_Taycan_Turbo_GT_Weissach_%2847610%29.jpg/1920px-2024_Porsche_Taycan_Turbo_GT_Weissach_%2847610%29.jpg",
        alt: "Porsche Taycan Turbo GT — foto 3 de 3",
        credit: "Calreyn88 · CC BY-SA 4.0",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:2024_Porsche_Taycan_Turbo_GT_Weissach_(47610).jpg",
      },
    ],
    highlights: [
      "Potência máxima disponível em overboost com Launch Control",
      "Arquitetura elétrica de 800 V para recarga rápida",
      "Pacote Weissach opcional com foco em pista",
    ],
    engine: {
      architecture: "Dois motores elétricos síncronos",
      layout: "electric",
      displacement: null,
      induction: "Elétrico — 800 V",
      blueprint: null,
      description: [
        "Um motor em cada eixo garante tração integral e controle preciso do torque, enquanto o inversor de alto desempenho permite picos de potência durante a largada.",
        "A arquitetura de 800 V reduz perdas e calor, o que ajuda a manter o desempenho em sequências de voltas rápidas.",
      ],
    },
  },
];
