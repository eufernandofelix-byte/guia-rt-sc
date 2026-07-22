# Preview local — BeAgro Experience

Este repositório inclui um preview estático da jornada para permitir validação rápida mesmo quando o ambiente não consegue instalar as dependências do Next.js.

## Executar o preview sem build

A partir da raiz do repositório, rode:

```bash
python3 -m http.server 4173
```

Depois abra:

```text
http://localhost:4173/preview/
```

O preview carrega o mesmo arquivo de conteúdo usado pela aplicação Next.js (`src/content/journey.json`), renderiza a experiência mobile-first e salva o progresso em `localStorage`.

## Executar a aplicação Next.js completa

Em um ambiente com acesso ao registry npm, rode:

```bash
npm install
npm run dev
```

Depois abra:

```text
http://localhost:3000
```
