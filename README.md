# enolcasielles.com

Web personal y blog de Enol Casielles. Next.js (App Router), TypeScript,
Tailwind y MDX, en español e inglés con `next-intl`. Desplegada en Vercel.

## Desarrollo

Requiere Node 22 y pnpm, el único gestor de paquetes del proyecto.

```bash
pnpm install
pnpm dev        # servidor de desarrollo
pnpm typecheck  # comprobación de tipos
pnpm test       # tests
pnpm build      # build de producción
```

No hace falta ninguna variable de entorno.

## Contenido

Los artículos están en `content/es` y `content/en`. Cada uno debe existir en los
dos idiomas con el mismo nombre de archivo, y llevar `title`, `publishedAt` y
`summary` en el frontmatter.

## Publicar

Los cambios entran por PR contra `main`. Al mergear, Vercel despliega en
producción.
