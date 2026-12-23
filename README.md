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

```bash
git add receitas/
git commit -m "Adicionar/atualizar receitas"
git push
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
- Dark mode com botão no cabeçalho (segue o sistema por defeito; preferência guardada no browser).
- Versão para impressão: ao imprimir uma receita, só o conteúdo da receita é impresso (sem navegação nem filtros).
- Termos de taxonomias apresentados com só a primeira letra maiúscula («Prato de carne», «Pão de forma»).
- Para uma receita pertencer a várias categorias, basta adicionar mais valores à lista, ex.: `tipos: [Massa, Prato Vegetariano]`.

## Publicação

O site é publicado no Cloudflare Pages com:
- **Build command**: `hugo`
- **Publish directory**: `public`

Detalhes do deploy na secção seguinte do projeto (Wrangler ou ligação direta).
