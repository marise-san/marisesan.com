// Interface labels. Both languages share one type, so a missing label
// fails the type check.
import type {
  AreaName,
  backgrounds,
  ContrastLevel,
  decoratives,
  FontRoleName,
  foregrounds,
} from "../design/tokens.ts";
import type { Locale } from "./locales.ts";

export type SemanticColor =
  | keyof typeof backgrounds
  | keyof typeof foregrounds
  | keyof typeof decoratives;

export type DesignSystemSection =
  | "palette"
  | "contrast"
  | "typography"
  | "spacing"
  | "shape"
  | "effects"
  | "components";

export interface UiStrings {
  /** Decimal separator for numbers shown in text. */
  readonly decimal: string;
  readonly layout: {
    readonly skipToContent: string;
    readonly navLabel: string;
    readonly designSystem: string;
    /** Name of this language, shown on the link that leads to it. */
    readonly languageName: string;
    readonly sourceCode: string;
    /** Alternative text of the share image (og:image:alt). */
    readonly shareImageAlt: string;
  };
  readonly areas: Record<AreaName, string>;
  readonly designSystem: {
    readonly title: string;
    readonly description: string;
    /** Text before and after the tokens file path. */
    readonly lead: readonly [string, string];
    readonly sectionsLabel: string;
    readonly sections: Record<DesignSystemSection, string>;
    readonly colorGroups: {
      readonly backgrounds: { readonly title: string; readonly note: string };
      readonly foregrounds: { readonly title: string; readonly note: string };
      readonly decoratives: { readonly title: string; readonly note: string };
    };
    readonly colorUsage: Record<SemanticColor, string>;
    readonly contrastNote: string;
    readonly contrastColumns: {
      readonly sample: string;
      readonly color: string;
      readonly background: string;
      readonly ratio: string;
      readonly minimum: string;
      readonly level: string;
      readonly result: string;
    };
    readonly levels: Record<ContrastLevel, string>;
    readonly passes: string;
    readonly fails: string;
    readonly families: string;
    readonly scale: string;
    readonly roles: Record<FontRoleName, string>;
    readonly files: string;
    readonly italic: string;
    readonly defaultWeight: string;
    readonly typeSample: string;
    readonly lineHeight: string;
    readonly spacingNote: string;
    readonly chamferSmall: string;
    readonly chamferMedium: string;
    readonly focusRing: string;
    readonly reducedMotion: string;
    readonly link: string;
    readonly linkText: string;
    readonly linkExample: string;
    readonly areaCard: string;
    readonly areaCardText: string;
    readonly code: string;
    readonly inlineCode: string;
    readonly codeBlockLabel: string;
  };
}

export const ui: Record<Locale, UiStrings> = {
  "pt-br": {
    decimal: ",",
    layout: {
      skipToContent: "Pular para o conteúdo",
      navLabel: "Principal",
      designSystem: "Design system",
      languageName: "Português",
      sourceCode: "Código-fonte no GitHub",
      shareImageAlt:
        "Marise Santana, com barras ciano, magenta e amarela e o endereço marisesan.com.",
    },
    areas: {
      software: "Software",
      "ai-software": "Software com IA",
      "ai-products": "Produtos de IA",
    },
    designSystem: {
      title: "Design system",
      description:
        "Design system do site, gerado dos tokens: paleta com contraste WCAG calculado, tipografia, espaçamento, forma e efeitos.",
      lead: [
        "Todos os valores desta página vêm dos tokens em",
        "Os contrastes são calculados pela fórmula da WCAG 2.2, a mesma que o build usa para barrar pares abaixo do mínimo.",
      ],
      sectionsLabel: "Seções",
      sections: {
        palette: "Paleta",
        contrast: "Contraste",
        typography: "Tipografia",
        spacing: "Espaçamento",
        shape: "Forma",
        effects: "Efeitos",
        components: "Componentes",
      },
      colorGroups: {
        backgrounds: {
          title: "Fundos",
          note: "Superfícies sobre as quais o texto e a interface aparecem.",
        },
        foregrounds: {
          title: "Texto e interface",
          note: "Cada uma declara os fundos em que é usada; o build confere o contraste de todos os pares.",
        },
        decoratives: {
          title: "Decorativas",
          note: "Nunca carregam texto ou informação sozinhas; por isso ficam fora da checagem de contraste.",
        },
      },
      colorUsage: {
        "bg-page": "Fundo da página.",
        "bg-surface": "Fundo de cards e blocos.",
        "bg-inverse": "Fundo do botão principal.",
        "bg-inverse-hover": "Fundo do botão principal sob o mouse.",
        "bg-selection": "Fundo do texto selecionado.",
        text: "Texto principal.",
        "text-muted": "Texto secundário e legendas.",
        "text-inverse": "Texto sobre os fundos invertidos.",
        "text-software": "Texto em destaque na área de software.",
        "text-ai-software": "Texto em destaque na área de software com IA.",
        "text-ai-products": "Texto em destaque na área de produtos de IA.",
        "border-control": "Borda de elementos de interface.",
        focus: "Indicador de foco do teclado.",
        divider: "Divisores e bordas decorativas.",
        "neon-software": "Detalhe decorativo da área de software.",
        "neon-ai-software": "Detalhe decorativo da área de software com IA.",
        "neon-ai-products": "Detalhe decorativo da área de produtos de IA.",
      },
      contrastNote:
        "Valores truncados em duas casas, para nunca parecerem maiores do que são. Mínimos: texto 4,5:1; texto grande, interface e foco 3:1.",
      contrastColumns: {
        sample: "Amostra",
        color: "Cor",
        background: "Fundo",
        ratio: "Contraste",
        minimum: "Mínimo",
        level: "Nível",
        result: "Resultado",
      },
      levels: {
        text: "Texto",
        largeText: "Texto grande",
        ui: "Interface",
      },
      passes: "Passa",
      fails: "Não passa",
      families: "Famílias",
      scale: "Escala",
      roles: {
        heading: "Títulos",
        body: "Texto",
        code: "Código",
      },
      files: "arquivos",
      italic: "itálico",
      defaultWeight: "peso padrão",
      typeSample: "Engenharia de contexto",
      lineHeight: "altura de linha",
      spacingNote: "Escala em múltiplos de 4 px.",
      chamferSmall: "Canto chanfrado pequeno",
      chamferMedium: "Canto chanfrado médio",
      focusRing: "Anel de foco",
      reducedMotion:
        "Com movimento reduzido no sistema, a duração das transições vai a zero.",
      link: "Link",
      linkText: "Links usam a cor do texto, sublinhado e anel de foco:",
      linkExample: "exemplo de link",
      areaCard: "Card de área",
      areaCardText: "Título na cor de texto da área e linha no neon da área.",
      code: "Código",
      inlineCode: "Código em linha:",
      codeBlockLabel: "Exemplo de bloco de código",
    },
  },
  en: {
    decimal: ".",
    layout: {
      skipToContent: "Skip to content",
      navLabel: "Main",
      designSystem: "Design system",
      languageName: "English",
      sourceCode: "Source code on GitHub",
      shareImageAlt:
        "Marise Santana, with cyan, magenta and yellow bars and the address marisesan.com.",
    },
    areas: {
      software: "Software",
      "ai-software": "Software with AI",
      "ai-products": "AI products",
    },
    designSystem: {
      title: "Design system",
      description:
        "The site's design system, generated from its tokens: palette with calculated WCAG contrast, typography, spacing, shape and effects.",
      lead: [
        "Every value on this page comes from the tokens in",
        "Contrast ratios use the WCAG 2.2 formula, the same one the build uses to reject pairs below the minimum.",
      ],
      sectionsLabel: "Sections",
      sections: {
        palette: "Palette",
        contrast: "Contrast",
        typography: "Typography",
        spacing: "Spacing",
        shape: "Shape",
        effects: "Effects",
        components: "Components",
      },
      colorGroups: {
        backgrounds: {
          title: "Backgrounds",
          note: "Surfaces that text and interface elements sit on.",
        },
        foregrounds: {
          title: "Text and interface",
          note: "Each one declares the backgrounds it is used on; the build checks the contrast of every pair.",
        },
        decoratives: {
          title: "Decorative",
          note: "They never carry text or information on their own, so they are left out of the contrast check.",
        },
      },
      colorUsage: {
        "bg-page": "Page background.",
        "bg-surface": "Background of cards and blocks.",
        "bg-inverse": "Background of the main button.",
        "bg-inverse-hover": "Background of the main button on hover.",
        "bg-selection": "Background of selected text.",
        text: "Main text.",
        "text-muted": "Secondary text and captions.",
        "text-inverse": "Text on the inverse backgrounds.",
        "text-software": "Highlighted text in the software area.",
        "text-ai-software": "Highlighted text in the software with AI area.",
        "text-ai-products": "Highlighted text in the AI products area.",
        "border-control": "Border of interface elements.",
        focus: "Keyboard focus indicator.",
        divider: "Dividers and decorative borders.",
        "neon-software": "Decorative detail of the software area.",
        "neon-ai-software": "Decorative detail of the software with AI area.",
        "neon-ai-products": "Decorative detail of the AI products area.",
      },
      contrastNote:
        "Values are truncated to two decimals, so they never look higher than they are. Minimums: text 4.5:1; large text, interface and focus 3:1.",
      contrastColumns: {
        sample: "Sample",
        color: "Color",
        background: "Background",
        ratio: "Contrast",
        minimum: "Minimum",
        level: "Level",
        result: "Result",
      },
      levels: {
        text: "Text",
        largeText: "Large text",
        ui: "Interface",
      },
      passes: "Passes",
      fails: "Fails",
      families: "Families",
      scale: "Scale",
      roles: {
        heading: "Headings",
        body: "Body",
        code: "Code",
      },
      files: "files",
      italic: "italic",
      defaultWeight: "default weight",
      typeSample: "Context engineering",
      lineHeight: "line height",
      spacingNote: "Scale in multiples of 4 px.",
      chamferSmall: "Small chamfered corner",
      chamferMedium: "Medium chamfered corner",
      focusRing: "Focus ring",
      reducedMotion:
        "When the system asks for reduced motion, transition duration drops to zero.",
      link: "Link",
      linkText: "Links use the text color, an underline and the focus ring:",
      linkExample: "sample link",
      areaCard: "Area card",
      areaCardText:
        "Title in the area's text color and a line in the area's neon.",
      code: "Code",
      inlineCode: "Inline code:",
      codeBlockLabel: "Code block example",
    },
  },
};
