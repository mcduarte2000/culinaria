# Culinária

Coleção pessoal de receitas de culinária em português europeu (pt-PT).

## Estrutura

Cada receita é um ficheiro Markdown na pasta [`receitas/`](receitas/), seguindo uma estrutura consistente definida no skill `receitas-culinaria`.

## Como usar

### Criar uma nova receita

Pedir ao assistente para criar uma receita, por exemplo:
- «Cria uma receita de bacalhau à Brás»
- «Adiciona uma receita de bolo de chocolate»

### Pesquisar receitas

- «Receitas com frango»
- «Receitas de sobremesa»
- «Receitas rápidas» (menos de 30 minutos)
- «Receitas vegetarianas»

### Listar todas as receitas

Ver a pasta [`receitas/`](receitas/) ou pedir ao assistente para listar.

## Unidades de medida

Todas as receitas usam as unidades usuais em Portugal:
- **Peso**: gramas (g), quilogramas (kg)
- **Volume**: mililitros (ml), decilitros (dl), litros (l)
- **Colheres**: colher de sopa (~15 ml), colher de chá (~5 ml), colher de café (~2-3 ml)
- **Outros**: chávenas, pitadas, dentes de alho, folhas de louro, ramos de ervas, fatias, latas, pacotes

## Sincronização Git

O projeto tem **dois remotos**, e devem ser sincronizados **os dois** após cada alteração:

- `origin` — servidor interno: `https://git.miguelduarte.eu/miguel/culinaria`
- `github` — GitHub: `https://github.com/mcduarte2000/culinaria` (este dispara o deploy automático do site)

```bash
git add receitas/
git commit -m "Adicionar/atualizar receitas"
git push origin main
git push github main
```

## Skill

A estrutura das receitas é definida pelo skill `receitas-culinaria` (âmbito global, em `~/.vibe/skills/`).
Uma **cópia de referência versionada** está em [`skills/receitas-culinaria/`](skills/receitas-culinaria/), com instruções para a reutilizar noutro computador ou projeto.

## Site (Hugo)

O visualizador é um site estático gerado com [Hugo](https://gohugo.io), sem dependências npm.

### Comandos

```bash
hugo              # gerar o site em public/
hugo server       # pré-visualizar em http://localhost:1313
```

### Estrutura

- `config.toml` — configuração do site e taxonomias (`tipos`, `tags`, `cozinhas`)
- `receitas/` — conteúdo: cada receita é uma página do site
- `receitas/imagens/` — fotografias, servidas em `/imagens/`
- `layouts/` — templates (home com pesquisa e filtros, página de receita, taxonomias)
- `static/` — CSS e JavaScript (pesquisa e filtros no browser)
- `public/` — site gerado (não versionado)

### Notas técnicas

- O frontmatter usa `tipos:` e `cozinhas:` **em lista e no plural**, porque o Hugo lê as taxonomias pelo nome plural do campo.
- URLs sem acentos (`removePathAccents = true`), ex.: `/tipos/pequeno-almoco/`.
- A pesquisa incide sobre o texto integral de cada receita (nome, ingredientes, preparação), ignorando acentos e maiúsculas.
- O texto integral fica em `index.json`, carregado apenas quando a pesquisa é usada,
  e não em blocos ocultos no HTML. As decisões e os testes estão em
  [docs/SEO.md](docs/SEO.md).
- Dark mode com botão no cabeçalho (segue o sistema por defeito; preferência guardada no browser).
- Versão para impressão: ao imprimir uma receita, só o conteúdo da receita é impresso (sem navegação nem filtros).
- Termos de taxonomias apresentados com só a primeira letra maiúscula («Prato de carne», «Pão de forma»).
- Para uma receita pertencer a várias categorias, basta adicionar mais valores à lista, ex.: `tipos: [Massa, Prato Vegetariano]`.

## Licenças e fontes

Ferramentas e recursos de terceiros utilizados no projeto:

| Recurso | Fonte | Licença | Ficheiro de licença |
|---|---|---|---|
| **Hugo** (gerador do site) | [gohugo.io](https://gohugo.io) | Apache 2.0 | — |
| **Klee One** (tipografia) | [Klee Project](https://github.com/fontworks-fonts/Klee) | SIL Open Font License 1.1 (OFL) | [`static/fonts/OFL.txt`](static/fonts/OFL.txt) |
| **Chef Hat** (ícone e favicon) | [Lucide — Chef Hat](https://lucide.dev/icons/chef-hat) · [SVG original](https://github.com/lucide-icons/lucide/blob/main/icons/chef-hat.svg) | ISC | [`static/favicon-LICENSE.txt`](static/favicon-LICENSE.txt) |
| **Rotate CCW Clock**, **Users** e **Gauge** (cartões) | [Rotate CCW Clock](https://lucide.dev/icons/rotate-ccw-clock) · [Users](https://lucide.dev/icons/users) · [Gauge](https://lucide.dev/icons/gauge) | ISC | [`static/favicon-LICENSE.txt`](static/favicon-LICENSE.txt) |

O Hugo é usado apenas como ferramenta de build e não é distribuído com o site.

## Publicação

O site está no ar em **https://receitas.miguelduarte.eu**, com **deploy automático**: cada `git push github main` dispara um novo build no Cloudflare Pages.

Configuração no Cloudflare Pages:
- **Build command**: `hugo`
- **Publish directory**: `public`
- **Environment variables**: `HUGO_VERSION` = `0.170.1`; `HUGO_BASEURL` = `https://receitas.miguelduarte.eu/`
- **Custom domain**: `receitas.miguelduarte.eu` (CNAME `receitas` → `culinaria-az7.pages.dev`, com proxy)

## Reconstrução do zero

Para refazer o site (código, conteúdo e infraestrutura) a partir do Git, sem dados confidenciais, ver [docs/REBUILD.md](docs/REBUILD.md).
