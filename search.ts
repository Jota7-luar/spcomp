import { products, type Product } from "@/data/products";

type IntentDefinition = {
  label: string;
  tokens: string[];
  productTags: string[];
};

export type SearchMatch = {
  product: Product;
  score: number;
  compatibility: string;
  matchedTerms: string[];
  reasons: string[];
  relatedProducts: Product[];
};

const intentMap: Record<string, IntentDefinition> = {
  calor: {
    label: "Resistencia a calor",
    tokens: ["calor", "temperatura", "termico", "quente", "forno", "alta"],
    productTags: ["calor"]
  },
  vedacao: {
    label: "Vedacao industrial",
    tokens: ["vedacao", "vedar", "selagem", "junta", "anel", "gaxeta"],
    productTags: ["vedacao"]
  },
  isolamento: {
    label: "Isolamento tecnico",
    tokens: ["isolamento", "isolante", "acustico", "barreira", "revestimento"],
    productTags: ["isolamento"]
  },
  industrial: {
    label: "Aplicacao industrial",
    tokens: ["industrial", "processo", "maquina", "equipamento", "planta"],
    productTags: ["industrial"]
  },
  protecao: {
    label: "Protecao operacional",
    tokens: ["protecao", "proteger", "abrasao", "impacto", "blindagem"],
    productTags: ["protecao"]
  }
};

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function tokenize(value: string) {
  return normalize(value)
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 1);
}

function productCorpus(product: Product) {
  const name = normalize(product.name);
  const category = normalize(product.category);
  const description = normalize(product.description);
  const materials = product.materials.map(normalize);
  const characteristics = product.characteristics.map(normalize);
  const applications = product.applications.map(normalize);
  const industries = product.industries.map(normalize);
  const specs = product.specs.map(
    (spec) => `${normalize(spec.label)} ${normalize(spec.value)}`
  );

  return {
    name,
    category,
    description,
    materials,
    characteristics,
    applications,
    industries,
    specs,
    combined: [
      name,
      category,
      description,
      ...materials,
      ...characteristics,
      ...applications,
      ...industries,
      ...specs
    ].join(" ")
  };
}

function resolveIntents(query: string) {
  const normalizedQuery = normalize(query);

  return Object.entries(intentMap)
    .filter(([, definition]) =>
      definition.tokens.some((token) => normalizedQuery.includes(token))
    )
    .map(([key, definition]) => ({ key, ...definition }));
}

function compatibilityLabel(score: number) {
  if (score >= 80) return "Alta aderencia";
  if (score >= 52) return "Boa aderencia";
  if (score >= 32) return "Compatibilidade moderada";
  return "Possivel compatibilidade";
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3) {
  return products
    .filter((candidate) => candidate.slug !== product.slug)
    .map((candidate) => {
      let score = 0;

      if (candidate.category === product.category) score += 24;
      score +=
        candidate.intentTags.filter((tag) => product.intentTags.includes(tag))
          .length * 14;
      score +=
        candidate.materials.filter((item) => product.materials.includes(item))
          .length * 10;
      score +=
        candidate.applications.filter((item) =>
          product.applications.includes(item)
        ).length * 8;

      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}

export function searchProducts(query: string): SearchMatch[] {
  const trimmed = query.trim();
  const queryTokens = tokenize(trimmed);
  const intents = resolveIntents(trimmed);
  const expandedTokens = Array.from(
    new Set([
      ...queryTokens,
      ...intents.flatMap((intent) => intent.tokens.slice(0, 3))
    ])
  );

  if (!trimmed) {
    return products.slice(0, 6).map((product, index) => ({
      product,
      score: 50 - index,
      compatibility: index === 0 ? "Catalogo em destaque" : "Selecao recomendada",
      matchedTerms: product.characteristics.slice(0, 2),
      reasons: ["Curadoria inicial para demonstracao"],
      relatedProducts: getRelatedProducts(product, 2)
    }));
  }

  return products
    .map((product) => {
      const corpus = productCorpus(product);
      let score = 0;
      const matchedTerms = new Set<string>();
      const reasons = new Set<string>();

      if (corpus.name.includes(normalize(trimmed))) {
        score += 30;
        reasons.add("Nome do produto alinhado com a busca");
      }

      if (corpus.description.includes(normalize(trimmed))) {
        score += 16;
        reasons.add("Descricao curta aderente a intencao pesquisada");
      }

      expandedTokens.forEach((token) => {
        if (corpus.name.includes(token)) {
          score += 12;
          matchedTerms.add(token);
        }
        if (corpus.category.includes(token)) {
          score += 9;
          matchedTerms.add(token);
          reasons.add("Categoria tecnica compativel");
        }
        if (corpus.description.includes(token)) {
          score += 6;
          matchedTerms.add(token);
        }
        if (corpus.materials.some((item) => item.includes(token))) {
          score += 9;
          matchedTerms.add(token);
          reasons.add("Material compativel com a necessidade");
        }
        if (corpus.characteristics.some((item) => item.includes(token))) {
          score += 10;
          matchedTerms.add(token);
          reasons.add("Caracteristica funcional encontrada");
        }
        if (corpus.applications.some((item) => item.includes(token))) {
          score += 8;
          matchedTerms.add(token);
          reasons.add("Aplicacao semelhante ao contexto pesquisado");
        }
        if (corpus.industries.some((item) => item.includes(token))) {
          score += 4;
          matchedTerms.add(token);
        }
        if (corpus.specs.some((item) => item.includes(token))) {
          score += 5;
          matchedTerms.add(token);
        }
      });

      intents.forEach((intent) => {
        if (intent.productTags.some((tag) => product.intentTags.includes(tag))) {
          score += 18;
          reasons.add(`Intencao detectada: ${intent.label}`);
        }
      });

      if (queryTokens.length > 1 && corpus.combined.includes(queryTokens.join(" "))) {
        score += 14;
      }

      return {
        product,
        score,
        compatibility: compatibilityLabel(score),
        matchedTerms: Array.from(matchedTerms).slice(0, 4),
        reasons: Array.from(reasons).slice(0, 3),
        relatedProducts: getRelatedProducts(product, 2)
      };
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}

export function getSuggestedQueries() {
  return [
    "componente resistente a calor",
    "item para vedacao",
    "solucao para isolamento",
    "peca para aplicacao industrial"
  ];
}
