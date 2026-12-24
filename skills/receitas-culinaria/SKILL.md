---
name: receitas-culinaria
description: Load this skill when the user wants to create, edit, structure, search or list cooking recipes. Each recipe is a Markdown file with a consistent structure, using European Portuguese (pt-PT) language and measurement units (g, dl, colheres de sopa/chá, chávenas). Also use when the user asks to find, filter or browse existing recipes.
user-invocable: true
---

# Receitas de Culinária

Skill para criar, estruturar, pesquisar e gerir receitas de culinária em Markdown, em português europeu (pt-PT) com unidades de medida portuguesas.

## Quando usar

- Criar uma nova receita
- Editar ou formatar uma receita existente
- Pesquisar receitas por ingrediente, tipo, tag ou nome
- Listar todas as receitas
- Converter unidades de medida para o sistema português

## Estrutura de uma receita

Cada receita é um ficheiro `.md` com a seguinte estrutura:

```markdown
---
nome: Nome da Receita
descricao: Breve descrição em uma ou duas frases.
tipos:
  - Prato de Carne
cozinhas:
  - Portuguesa
dificuldade: Fácil
preparacao: 15 min
confeccao: 30 min
repouso: 0 min
doses: 4
tags:
  - carne
  - forno
  - tradicional
data: 2025-01-15
imagem: imagens/nome-da-receita/prato.jpg  # opcional — foto principal (cartão + galeria)
imagem_alt: Prato de carne no forno        # opcional — texto alternativo
---

## Ingredientes

- 500 g de carne de porco
- 2 dl de vinho branco
- 1 colher de sopa de banha
- 3 dentes de alho
- 1 folha de louro
- sal q.b.
- pimenta q.b.

## Preparação

1. Começar por temperar a carne com sal, pimenta, alho picado e louro.
2. Deixar marinar durante pelo menos 30 minutos.
3. Aquecer a banha numa caçarola e alourar a carne de todos os lados.
4. Regar com o vinho branco e deixar cozinhar em lume brando durante 30 minutos.
5. Servir quente, acompanhado de batata frita ou arroz.

## Notas

- Pode substituir-se o vinho branco por cerveja para um sabor mais intenso.
- A receita pode ser feita na véspera e reaquecida no dia seguinte.

## Informação Nutricional (opcional)

- Calorias por dose: 450 kcal
- Proteínas: 35 g
- Hidratos de carbono: 10 g
- Gorduras: 28 g
```

**Importante — sem duplicação:** o `nome` e a `descricao` do frontmatter são apresentados automaticamente no topo da página pelo template do site (título, descrição e metadados) e nos cartões da página inicial. Por isso, o corpo do Markdown **não deve repetir** o título (`# Nome da Receita`) nem a descrição: o corpo começa diretamente em `## Ingredientes`. Opcionalmente, pode incluir-se antes de `## Ingredientes` um breve texto de **contexto adicional** — fonte original com ligação, memória afetiva, dicas ou avisos — desde que não repita o nome nem a `descricao`.

**Fotografias (opcional):** as imagens ficam em `receitas/imagens/<slug>/`
(com `<slug>` = nome do ficheiro da receita), com nomes em kebab-case sem acentos
e numerados (`01-...`, `02-...`), em JPEG com o lado maior ≤ 1600 px e **sem
EXIF/GPS**. A **primeira** foto define-se no frontmatter (`imagem:` + `imagem_alt`)
e é usada no **cartão da home** e na **galeria «Fotografias»** no fim da página
(miniaturas clicáveis com lightbox, geradas pelo template); **não se repete no
corpo**. Mais fotos entram em `fotos:` (lista no frontmatter). Em ambiente local,
usar `scripts/otimizar-foto.sh <foto> <slug> <nome>` e depois
`scripts/gerar-derivados.sh <imagem>` (cria `-card.jpg` em 800×450/16:9 e
`-thumb.jpg` em 400×400/1:1, com crop centrado; na falta delas os templates
recorrem à original). Os dois scripts aplicam um filtro suave de uniformização
(normalização de níveis, saturação +3 %, nitidez) para as fotos ficarem
consistentes. **Não guardar fotografias de receitas
originais por defeito** — só quando o utilizador o pedir explicitamente.

## Campos do frontmatter

| Campo | Obrigatório | Descrição | Exemplos de valores |
|-------|-------------|-----------|---------------------|
| `nome` | Sim | Nome da receita | `Feijoada Vegana`, `Bacalhau à Brás` |
| `descricao` | Sim | Breve descrição (1-2 frases) | `Prato tradicional alentejano...` |
| `tipos` | Sim | Categoria(s) da receita, em lista (taxonomia Hugo). Valores: `Entrada`, `Petisco`, `Sopa`, `Salada`, `Prato de Carne`, `Prato de Peixe`, `Prato Vegetariano`, `Massa`, `Acompanhamento`, `Sobremesa`, `Pequeno-almoço`, `Lanche`, `Bebida`, `Molho`, `Base` |
| `cozinhas` | Não | Cozinha(s), em lista (taxonomia Hugo) | `Portuguesa`, `Mediterrânica`, `Italiana`, `Asiática`, `Mexicana`, `Brasileira`, `Francesa` |
| `dificuldade` | Sim | Nível de dificuldade | `Muito fácil`, `Fácil`, `Média`, `Difícil` |
| `preparacao` | Sim | Tempo de preparação | `15 min`, `1 h`, `30 min` |
| `confeccao` | Sim | Tempo de confeção | `30 min`, `1 h 30 min`, `2 h` |
| `repouso` | Não | Tempo de repouso/descanso | `30 min`, `2 h`, `1 noite` |
| `doses` | Sim | Número de doses | `2`, `4`, `6`, `8` |
| `tags` | Não | Lista de etiquetas | `carne`, `peixe`, `vegetariano`, `forno`, `grelhado`, `tradicional`, `rápido`, `festa` |
| `data` | Não | Data de criação (YYYY-MM-DD) | `2025-01-15` |
| `imagem` | Não | Foto principal: cartão da home e galeria (em `receitas/imagens/<slug>/`) | `imagens/humus/prato.jpg` |
| `imagem_alt` | Não | Texto alternativo da foto principal | `Taça de humus com azeite` |
| `fotos` | Não | Fotos adicionais da galeria, em lista | `[imagens/humus/detalhe.jpg]` |

## Unidades de medida (pt-PT)

Usar sempre as unidades usuais em Portugal:

| Unidade | Abreviatura | Equivalência | Exemplo |
|---------|-------------|--------------|---------|
| Grama | g | — | `500 g de farinha` |
| Quilograma | kg | 1000 g | `1 kg de batatas` |
| Mililitro | ml | — | `100 ml de leite` |
| Decilitro | dl | 100 ml | `2 dl de natas` |
| Litro | l | 1000 ml | `1 l de água` |
| Colher de sopa | — | ~15 ml | `1 colher de sopa de azeite` |
| Colher de chá | — | ~5 ml | `1 colher de chá de sal` |
| Colher de café | — | ~2-3 ml | `1 colher de café de fermento` |
| Chávena | — | ~240 ml (chá) ou ~50 ml (café) | `1 chávena de arroz` |
| Pitada | — | quantidade pequena | `uma pitada de sal` |
| Dente | — | unidade de alho | `3 dentes de alho` |
| Folha | — | louro, gelatina | `2 folhas de louro` |
| Ramo | — | ervas aromáticas | `1 ramo de salsa` |
| Fatia | — | pão, queijo, fiambre | `4 fatias de pão` |
| Lata | — | conservas | `1 lata de atum` |
| Pacote | — | natas, leite | `1 pacote de natas (200 ml)` |
| Cubo | — | caldos concentrados | `1 cubo de caldo de galinha` |
| Fio | — | azeite, mel | `um fio de azeite` |
| q.b. | — | quanto baste | `sal q.b.` |

## Convenções de escrita

1. **Língua**: Português europeu (pt-PT), de acordo com o Acordo Ortográfico de 1990 (AO90).
2. **Termos brasileiros a evitar**: usar `natas` em vez de `creme de leite`, `pequeno-almoço` em vez de `café da manhã`, `sumo` em vez de `suco`, `gelado` em vez de `sorvete`, `casa de banho` em vez de `banheiro`, `autocarro` em vez de `ônibus`.
3. **Ingredientes**: listar por ordem de utilização na preparação, com quantidades alinhadas.
4. **Preparação**: passos numerados, frases curtas e diretas, verbo no infinitivo ou imperativo.
5. **Temperaturas**: usar Celsius (°C). Para forno, indicar também o nível se aplicável (ex: `180 °C, nível médio`).
6. **Termos culinários**: usar termos como `alourar`, `refogar`, `cozer`, `assar`, `grelhar`, `estriar`, `desfiar`.
7. **Equipamento**: não incluir no título da receita (ex.: «(Bimby)»); usar antes a etiqueta `robô de cozinha` nas `tags`.
8. **Equivalentes métricos (obrigatório):** toda a medida de volume (`chávena`,
   `colher de sopa`, `colher de chá`, `colher de café`, incl. meias e quartos)
   leva o equivalente métrico aproximado entre parêntesis — líquidos em ml,
   sólidos com `≈ g`. Padrão de líquidos: 1 chávena = 240 ml (½ = 120, ⅓ = 80,
   ¼ = 60, 1⅓ = 300, 1½ = 360); 1 c. sopa = 15 ml; 1 c. chá = 5 ml;
   1 c. café = 2,5 ml. Nas receitas que já documentam outro tamanho de chávena
   em ml, manter esse tamanho nas marcações. Essências e extratos em gramas
   (densidade ≈ 1 g/ml). Excluem-se «pitada», «q.b.», «fio», unidades contáveis
   e porções informais. Sólidos (≈ g por chávena / c. sopa / c. chá):
   farinha de trigo 120/7,5/2,5; farinha de arroz 160/10/3; pão ralado 100/6/2;
   amido de milho 130/8/2,5; açúcar 200/12/4; açúcar mascavado compactado
   220/14/4,5; manteiga 227/14/5; mel 340/21/7; tahine 240/15/5;
   fermento em pó —/—/4; bicarbonato de sódio —/—/5; sal —/—/6;
   canela —/—/2,5; cacau em pó 90/5/2; cominhos —/—/2; orégãos secos —/—/1;
   manjericão seco —/—/1; coentros moídos —/—/2; açafrão-das-índias —/—/3;
   cravo-da-índia —/—/2; noz-moscada —/—/2; pimenta preta —/—/2;
   lentilhas vermelhas secas 190/12/4; lentilhas demolhadas ≈200/—/—;
   grão-de-bico cozido 160/10/3; arroz 200/12/4; ervilhas 145/9/3;
   avelãs 130/8/2,5; nozes picadas 120/7,5/2,5; marshmallows miniatura 50/3/1;
   queijo ralado 100/6/2; ricotta 240/15/5; salsa ou hortelã picadas 60/4/1,5;
   raspa de limão —/6/2; levedura de cerveja —/5/1,5; linhaça moída 110/7/2;
   polpa de tomate concentrada 240/16/5.

## Organização de ficheiros

As receitas devem ser guardadas na pasta `receitas/` na raiz do projeto, com nomes de ficheiro em kebab-case baseados no nome da receita:

```
receitas/
├── feijoada-vegana.md
├── bacalhau-a-bras.md
├── caldo-verde.md
├── pasteis-de-nata.md
└── ...
```

## Pesquisa de receitas

Para pesquisar receitas, o utilizador pode pedir:
- Por ingrediente: «receitas com frango»
- Por tipo: «receitas de sobremesa»
- Por tag: «receitas vegetarianas»
- Por tempo: «receitas rápidas» (preparação + confeção < 30 min)
- Por nome: «receita de bacalhau»

## Sincronização Git

O projeto tem **dois repositórios remotos** e devem ser **sempre sincronizados os dois** depois de criar ou editar receitas (ou de atualizar este skill):

- `origin` — servidor interno: `https://git.miguelduarte.eu/miguel/culinaria`
- `github` — GitHub: `https://github.com/mcduarte2000/culinaria` (este dispara o deploy automático do site no Cloudflare Pages)

Executar **os dois pushes**, por esta ordem:

```bash
git add receitas/
git commit -m "Adicionar/atualizar receitas"
git push origin main
git push github main
```

Não basta um só push: se apenas um remoto for atualizado, os dois ficam dessincronizados e o site pode não refletir a alteração. No fim, confirmar que ambos apontam para o mesmo commit:

```bash
git ls-remote origin main
git ls-remote github main
```

**Sessões cloud (fora de casa):** publicar **apenas no `github`** (o `origin`
interno não é alcançável fora da rede caseira) e avisar no fim que o `origin`
fica por sincronizar. Antes de push, fazer `git pull github main`; se o push for
recusado (non-fast-forward), integrar com **merge** — nunca `--force`. As entradas
cloud seguem o formato desta skill (frontmatter completo, `imagem:` no
frontmatter, fotos JPEG sem EXIF/GPS em `receitas/imagens/<slug>/`); se não for
possível optimizar as imagens na cloud, sinalizar para tratamento local.

**Sincronizar em casa** (quando o utilizador pedir): `git fetch github main` →
integrar com **merge** → correr `hugo` e verificar o HTML gerado → `git push
origin main` e `git push github main` → confirmar os hashes com `git ls-remote`.

## Publicação (Cloudflare Pages)

As receitas podem ser publicadas através do Cloudflare Pages ligando o repositório Git. O visualizador pode ser um site estático gerado a partir dos ficheiros Markdown.
