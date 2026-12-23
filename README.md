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

## Publicação

Este repositório pode ser ligado ao Cloudflare Pages para publicar as receitas como um site estático.
