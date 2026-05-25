# Fontes locais em producao

A opcao recomendada para este storefront e usar fonte local com `next/font/local`.

Isso evita chamadas externas para Google Fonts ou outros CDNs, melhora privacidade, reduz dependencia de terceiros e deixa a fonte otimizada pelo Next.js durante o build.

## Arquivos esperados

Coloque os arquivos em `app/fonts/`:

```txt
app/fonts/bern-sans-regular.woff2
app/fonts/bern-sans-medium.woff2
app/fonts/bern-sans-semibold.woff2
app/fonts/bern-sans-bold.woff2
```

## Ativacao

O projeto ja possui `app/fonts.ts` com:

```ts
import localFont from "next/font/local";

export const bernSans = localFont({
  src: [
    { path: "./fonts/bern-sans-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/bern-sans-medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/bern-sans-semibold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/bern-sans-bold.woff2", weight: "700", style: "normal" }
  ],
  variable: "--font-bern-sans",
  display: "swap",
  fallback: ["Segoe UI", "Arial", "sans-serif"],
  preload: true
});
```

O `app/layout.tsx` importa:

```tsx
import { bernSans } from "./fonts";
```

E aplica no `body`:

```tsx
<body className={`${bernSans.variable} font-sans antialiased`} suppressHydrationWarning>
```

O `tailwind.config.ts` aponta a fonte principal para:

```ts
fontFamily: {
  sans: ["var(--font-bern-sans)", "Segoe UI", "ui-sans-serif", "system-ui"]
}
```

## Estado atual

O projeto ja esta usando fonte local via `next/font/local`.

Os arquivos atuais sao Poppins em WOFF2, baixados para uso local. O browser nao precisa chamar Google Fonts ou outro CDN para carregar a fonte principal.
