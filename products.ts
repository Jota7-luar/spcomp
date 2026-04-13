export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  price: number;
  unit: string;
  image: string;
  materials: string[];
  characteristics: string[];
  applications: string[];
  industries: string[];
  intentTags: string[];
  specs: {
    label: string;
    value: string;
  }[];
};

export const products: Product[] = [
  {
    id: "p-001",
    slug: "thermashield-820",
    name: "ThermaShield 820",
    category: "Junta Tecnica de Alta Temperatura",
    description:
      "Lamina composta para ambientes de calor continuo, indicada para flanges, portas tecnicas e equipamentos com variacao termica severa.",
    price: 489.9,
    unit: "placa",
    image: "/products/thermashield-820.svg",
    materials: ["grafite expandido", "malha inox", "composto mineral"],
    characteristics: [
      "resistencia a calor",
      "baixa deformacao",
      "vedacao confiavel",
      "estabilidade termica"
    ],
    applications: [
      "fornos industriais",
      "linhas de vapor",
      "tampas de inspecao",
      "flanges quentes"
    ],
    industries: ["metalurgia", "quimica", "energia"],
    intentTags: ["calor", "vedacao", "industrial"],
    specs: [
      { label: "Temperatura continua", value: "820 C" },
      { label: "Espessura", value: "3 mm" },
      { label: "Formato", value: "1500 x 1500 mm" },
      { label: "Pressao maxima", value: "90 bar" }
    ]
  },
  {
    id: "p-002",
    slug: "sealcore-ptfe-45",
    name: "SealCore PTFE 45",
    category: "Fita de Vedacao Tecnica",
    description:
      "Fita de PTFE expandido para selagem rapida de conexoes, tampas e superficies irregulares em ambiente industrial e utilidades.",
    price: 129.5,
    unit: "rolo",
    image: "/products/sealcore-ptfe-45.svg",
    materials: ["ptfe expandido"],
    characteristics: [
      "vedacao flexivel",
      "resistencia quimica",
      "facil conformacao",
      "baixa manutencao"
    ],
    applications: [
      "bombas",
      "conexoes flangeadas",
      "caixas de inspecao",
      "linhas de processo"
    ],
    industries: ["saneamento", "alimentos", "quimica"],
    intentTags: ["vedacao", "industrial", "quimico"],
    specs: [
      { label: "Largura", value: "45 mm" },
      { label: "Comprimento", value: "10 m" },
      { label: "Faixa termica", value: "-240 C a 260 C" },
      { label: "Densidade", value: "0,7 g/cm3" }
    ]
  },
  {
    id: "p-003",
    slug: "isoflex-ceramic-1260",
    name: "IsoFlex Ceramic 1260",
    category: "Manta Isolante Ceramica",
    description:
      "Manta leve para isolamento termico de fornos, tubulacoes e barreiras quentes, com desempenho estavel em operacao continua.",
    price: 312,
    unit: "m2",
    image: "/products/isoflex-ceramic-1260.svg",
    materials: ["fibra ceramica", "ligantes inorganicos"],
    characteristics: [
      "isolamento termico",
      "leveza estrutural",
      "choque termico",
      "baixa condutividade"
    ],
    applications: [
      "fornos",
      "dutos quentes",
      "revestimento de equipamentos",
      "barreiras termicas"
    ],
    industries: ["ceramica", "siderurgia", "energia"],
    intentTags: ["isolamento", "calor", "industrial"],
    specs: [
      { label: "Temperatura limite", value: "1260 C" },
      { label: "Espessura", value: "25 mm" },
      { label: "Densidade", value: "128 kg/m3" },
      { label: "Formato", value: "7,2 m x 610 mm" }
    ]
  },
  {
    id: "p-004",
    slug: "compoguard-viton-vx",
    name: "CompoGuard Viton VX",
    category: "Anel de Vedacao Fluorado",
    description:
      "Anel premium para vedacao em sistemas com temperatura elevada, contato quimico e necessidade de longa vida util.",
    price: 68.9,
    unit: "unidade",
    image: "/products/compoguard-viton-vx.svg",
    materials: ["fluorelastomero viton", "carga mineral estabilizada"],
    characteristics: [
      "vedacao elastomerica",
      "resistencia quimica",
      "resistencia a oleos",
      "temperatura elevada"
    ],
    applications: [
      "bombas dosadoras",
      "valvulas",
      "conjuntos hidraulicos",
      "equipamentos de processo"
    ],
    industries: ["quimica", "petroleo", "farmaceutica"],
    intentTags: ["vedacao", "calor", "quimico"],
    specs: [
      { label: "Diametro interno", value: "75 mm" },
      { label: "Secao", value: "5,3 mm" },
      { label: "Faixa termica", value: "-20 C a 220 C" },
      { label: "Dureza", value: "75 Shore A" }
    ]
  },
  {
    id: "p-005",
    slug: "duramesh-c90",
    name: "DuraMesh C90",
    category: "Painel Composito de Protecao",
    description:
      "Painel multicamada para enclausuramento tecnico, blindagem mecanica e acabamento premium em areas produtivas de alta exigencia.",
    price: 845,
    unit: "painel",
    image: "/products/duramesh-c90.svg",
    materials: ["fibra de vidro", "resina fenolica", "nucleo reforcado"],
    characteristics: [
      "rigidez estrutural",
      "acabamento corporativo",
      "resistencia a impacto",
      "isolamento parcial"
    ],
    applications: [
      "cabines tecnicas",
      "enclausuramento industrial",
      "protecao de maquinas",
      "divisorias de processo"
    ],
    industries: ["automotiva", "bens de capital", "industrial"],
    intentTags: ["industrial", "protecao", "isolamento"],
    specs: [
      { label: "Espessura", value: "18 mm" },
      { label: "Acabamento", value: "textura acetinada" },
      { label: "Classificacao", value: "autoextinguivel" },
      { label: "Formato", value: "2000 x 1000 mm" }
    ]
  },
  {
    id: "p-006",
    slug: "flexweave-aramid-a55",
    name: "FlexWeave Aramid A55",
    category: "Manga Tecnica de Protecao",
    description:
      "Manga trancada para cabos, mangueiras e chicotes expostos a abrasao, calor intermitente e contato mecanico continuo.",
    price: 94.7,
    unit: "metro",
    image: "/products/flexweave-aramid-a55.svg",
    materials: ["aramida", "acabamento siliconado"],
    characteristics: [
      "resistencia a abrasao",
      "protecao termica",
      "flexibilidade",
      "instalacao rapida"
    ],
    applications: [
      "chicotes industriais",
      "mangueiras hidraulicas",
      "cabos de fornos",
      "linhas moveis"
    ],
    industries: ["automotiva", "mineracao", "industrial"],
    intentTags: ["calor", "protecao", "industrial"],
    specs: [
      { label: "Diametro nominal", value: "55 mm" },
      { label: "Temperatura de pico", value: "500 C" },
      { label: "Cor", value: "grafite" },
      { label: "Formato", value: "malha expansivel" }
    ]
  },
  {
    id: "p-007",
    slug: "silentlayer-epdm-32",
    name: "SilentLayer EPDM 32",
    category: "Espuma Tecnica de Isolamento",
    description:
      "Espuma celula fechada para isolamento termoacustico, amortecimento de vibracao e acabamento tecnico em equipamentos.",
    price: 186.3,
    unit: "m2",
    image: "/products/silentlayer-epdm-32.svg",
    materials: ["epdm expandido"],
    characteristics: [
      "isolamento acustico",
      "isolamento termico",
      "amortecimento",
      "resistencia a umidade"
    ],
    applications: [
      "painelamento tecnico",
      "cabines acusticas",
      "bases de maquinas",
      "revestimento interno"
    ],
    industries: ["hvac", "automacao", "industrial"],
    intentTags: ["isolamento", "acustico", "industrial"],
    specs: [
      { label: "Espessura", value: "32 mm" },
      { label: "Densidade", value: "140 kg/m3" },
      { label: "Absorcao", value: "NRC 0,65" },
      { label: "Formato", value: "1000 x 2000 mm" }
    ]
  },
  {
    id: "p-008",
    slug: "pressseal-graphite-g12",
    name: "PressSeal Graphite G12",
    category: "Gaxeta Trancada Premium",
    description:
      "Gaxeta de grafite reforcada para selagem de bombas e valvulas em processo continuo, com baixa friccao e alta confiabilidade.",
    price: 276.4,
    unit: "caixa",
    image: "/products/pressseal-graphite-g12.svg",
    materials: ["grafite puro", "reforco em inconel"],
    characteristics: [
      "vedacao dinamica",
      "alta temperatura",
      "baixa friccao",
      "longa durabilidade"
    ],
    applications: [
      "bombas centrifugas",
      "valvulas de bloqueio",
      "linhas de vapor",
      "selagem rotativa"
    ],
    industries: ["energia", "papel e celulose", "quimica"],
    intentTags: ["vedacao", "calor", "industrial"],
    specs: [
      { label: "Secao", value: "12 x 12 mm" },
      { label: "Temperatura limite", value: "650 C" },
      { label: "Pressao", value: "30 bar" },
      { label: "Conteudo", value: "5 aneis" }
    ]
  },
  {
    id: "p-009",
    slug: "corelam-mica-m8",
    name: "CoreLam Mica M8",
    category: "Placa de Isolamento Termoeletrico",
    description:
      "Placa rigida de mica para barreira termica e isolacao eletrica em equipamentos compactos com exigencia dimensional.",
    price: 224.9,
    unit: "placa",
    image: "/products/corelam-mica-m8.svg",
    materials: ["mica muscovita", "silicone de alta estabilidade"],
    characteristics: [
      "isolamento termoeletrico",
      "rigidez dieletrica",
      "estabilidade dimensional",
      "resistencia a chama"
    ],
    applications: [
      "resistencias eletricas",
      "painelamento tecnico",
      "fornos compactos",
      "suportes isolantes"
    ],
    industries: ["eletrotermia", "automacao", "industrial"],
    intentTags: ["isolamento", "calor", "eletrico"],
    specs: [
      { label: "Espessura", value: "8 mm" },
      { label: "Rigidez dieletrica", value: "18 kV/mm" },
      { label: "Temperatura continua", value: "550 C" },
      { label: "Formato", value: "1000 x 1200 mm" }
    ]
  },
  {
    id: "p-010",
    slug: "steelbond-ej200",
    name: "SteelBond EJ200",
    category: "Junta de Expansao Industrial",
    description:
      "Conjunto para absorcao de movimento, vedacao e alivio de tensao em linhas industriais sujeitas a vibracao e dilatacao.",
    price: 1190,
    unit: "conjunto",
    image: "/products/steelbond-ej200.svg",
    materials: ["tecido tecnico", "anel metalico", "camadas elastomericas"],
    characteristics: [
      "compensacao de movimento",
      "vedacao estrutural",
      "robustez industrial",
      "manutencao planejada"
    ],
    applications: [
      "dutos industriais",
      "linhas de exaustao",
      "sistemas de ventilacao pesada",
      "equipamentos vibratorios"
    ],
    industries: ["cimento", "mineracao", "energia"],
    intentTags: ["industrial", "vedacao", "movimento"],
    specs: [
      { label: "Diametro nominal", value: "200 mm" },
      { label: "Deslocamento axial", value: "+/- 18 mm" },
      { label: "Temperatura", value: "280 C" },
      { label: "Pressao", value: "16 bar" }
    ]
  }
];
