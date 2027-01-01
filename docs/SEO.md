# SEO, metadados e pesquisa

Este guia regista as decisões tomadas em **2027-01-01** e as boas práticas que
devem acompanhar futuras alterações. Os números indicados são um **ponto de
referência dessa data**, não limites fixos: devem ser recalculados quando o
conteúdo mudar.

## 1. Princípios

1. **O Markdown e o frontmatter são a fonte única.** Não duplicar ingredientes,
   passos ou metadados em JSON escrito à mão. Hugo gera o HTML, o JSON-LD e o
   índice de pesquisa a partir dessa fonte.
2. **Não inventar conteúdo.** Ingredientes, passos, tempos, doses, datas e
   imagens só entram nos dados estruturados quando existem realmente. Campos
   indisponíveis ficam omitidos.
3. **Validar o artefacto gerado**, não apenas os templates. Inspecionar `public/`,
   validar a estrutura do HTML e do JSON e testar a interação num navegador.
4. **Preservar a base técnica:** um `<h1>` por página, `lang="pt-PT"`, canonical
   absoluto e autorreferente, URLs internos válidos, `robots.txt` e sitemap.
5. **Não confundir JSON válido com elegibilidade para resultados enriquecidos.**
   O Google aplica requisitos próprios, nomeadamente a presença de `name` e `image`
   em `Recipe`.

## 2. Implementação atual

| Área | Decisão | Ficheiros principais |
|---|---|---|
| Metadados | Títulos e descrições calculados por tipo de página | `layouts/partials/seo-meta.html`, `taxonomy-meta.html`, `head.html` |
| Dados estruturados | `WebSite`, `BreadcrumbList` e `Recipe` em JSON-LD | `structured-data.html`, `breadcrumb-schema.html`, `recipe-schema.html`, `nutrition-schema.html` |
| Tempos | Conversão e soma de durações em ISO 8601 | `duracao-iso.html`, `duracao-minutos.html`, `duracao-total-iso.html` |
| Partilhas sociais | Imagem original, texto alternativo e dimensões nas receitas com fotografia | `layouts/partials/head.html` |
| Imagens | Dimensões reais e arrays com original, 16:9, 4:3 e 1:1 | `imagem-dimensoes.html`, `recipe-schema.html`, `scripts/gerar-derivados.sh` |
| Navegação | `/livros/` e `/websites/` ligados em todas as páginas | `layouts/partials/header.html`, `static/css/style.css` |
| Pesquisa | Índice JSON gerado pelo Hugo e carregado apenas quando necessário | `config.toml`, `layouts/index.json`, `static/js/pesquisa.js` |
| Página 404 | `noindex, follow`, sem canonical, description, Open Graph ou JSON-LD | `layouts/partials/head.html` |
| Ligações internas | Permalinks com caminho desde a raiz em vez de caminhos relativos para `.md` | `receitas/brownies-de-chocolate.md`, `receitas/quinoa-e-salsa-bimby.md` |

## 3. Dados estruturados

### 3.1 `WebSite`

A home mantém um único bloco `WebSite`, com nome, URL absoluto, descrição e
`inLanguage="pt-PT"`. Não adicionar `SearchAction`: a pesquisa é feita no
navegador e não existe um URL de resultados rastreável que essa ação pudesse representar.

### 3.2 `BreadcrumbList`

Todas as páginas de receita recebem um `BreadcrumbList` no mesmo `@graph` do
JSON-LD. A lista contém:

1. «Início», com a URL absoluta da home;
2. o **primeiro** valor de `tipos`, usado como categoria primária, tanto no HTML
   visível como no JSON-LD;
3. a receita atual, com nome e permalink.

As posições são sequenciais e todos os destinos são absolutos. Quando uma
receita tem vários tipos, os restantes continuam na lista «Tipo» da receita, mas
não no caminho do breadcrumb, evitando uma hierarquia fictícia na marcação.

### 3.3 `Recipe`

Os dados estruturados são gerados apenas quando existirem **um nome, pelo menos
um ingrediente e pelo menos um passo**. Assim, em 2027-01-01:

- 44 páginas têm `BreadcrumbList`;
- 42 páginas têm `Recipe`;
- `bolo-de-chocolate.md` e `cuscuz-com-legumes.md` não têm `Recipe`, porque a
  preparação ainda contém apenas «Por adicionar».

Campos gerados quando disponíveis:

- `name`, `url`, `description` e `inLanguage`;
- `author`, como `Person` com o nome definido em `params.autor`;
- `recipeIngredient`, como lista de texto;
- `recipeInstructions`, como lista de `HowToStep`;
- `image`, como array com a original e as derivadas `-card` (16:9), `-4x3` (4:3)
  e `-thumb` (1:1) que existirem;
- `recipeYield`, com singular e plural corretos, `prepTime`, `cookTime` e
  `totalTime`;
- `recipeCategory`, `recipeCuisine` e `keywords`;
- `dateCreated` e `datePublished`, derivados do campo editorial `data`;
- `nutrition`, apenas quando a receita documenta valores nutricionais visíveis.

Por decisão editorial confirmada em 2027-01-01, `author` identifica **Miguel
Duarte** como autor da coleção e `data` preenche tanto `dateCreated` como
`datePublished`. Esta decisão não atribui automaticamente a autoria original de
livros ou sítios de terceiros às adaptações.

`totalTime` soma preparação, confeção e repouso quando todos os valores são
convertíveis. Na ausência de repouso, soma apenas preparação e confeção. O campo
é gerado em 41 receitas; no risotto de lentilhas fica omitido enquanto «1 noite
(demolho das lentilhas)» não tiver uma duração convertível.

`nutrition` é lido da secção visível `## Informação nutricional`. Apenas o
gratinado de courgette tem essa secção, com calorias, gorduras, hidratos de
carbono, proteínas, colesterol e sódio por dose. Não se estimam valores para as
outras receitas.

Não são criados `aggregateRating`, `video` ou metadados por passo sem dados reais
e visíveis. Avaliações devem ser genuínas e estar presentes na página; atualmente
não existe esse conteúdo, nem vídeo nem uma associação consistente de títulos,
URLs e imagens a cada passo.

A extração usa as secções exatas `## Ingredientes` e `## Preparação`, converte o
Markdown em HTML e obtém o texto dos `<li>`. Se estes cabeçalhos mudarem, é
obrigatório atualizar `recipe-schema.html` e repetir a comparação com o Markdown.

**Limitação importante:** apenas 11 receitas têm fotografia principal. Nas 31
receitas completas sem imagem, o campo `image` fica omitido; isso pode impedir a
elegibilidade para resultados enriquecidos de receitas no Google, mesmo com JSON
sintaticamente válido.

## 4. Metadados e taxonomias

Os títulos e as descrições das receitas mantêm os valores editoriais do
frontmatter. As taxonomias passaram a ter metadados próprios, também apresentados
como texto visível na listagem:

| Taxonomia | Padrão do título |
|---|---|
| `tipos` | `Receitas de <termo>` |
| `cozinhas` | `Receitas de cozinha <termo>` |
| `tags` | `Receitas com a etiqueta «<termo>»` |
| `livros` | `Receitas do livro «<título>»` |
| `websites` | `Receitas de «<nome>»` |

As páginas-índice têm títulos e descrições próprios para `tipos`, `cozinhas`,
`tags`, `livros` e `websites`. Em 2027-01-01, as 131 páginas de taxonomia tinham
131 títulos e 131 descrições únicos.

A formulação das etiquetas evita construções agramaticais como «receitas com
rápido». Os títulos longos devem ser revistos editorialmente, mas 60 ou 160
carateres são apenas heurísticas, não regras rígidas do Google.

**Não foi aplicada qualquer regra nova de `noindex` às taxonomias ou às receitas
incompletas.** Essa é uma decisão editorial separada. Se for adotada no futuro:

- manter as páginas rastreáveis para o `noindex` ser detetado;
- retirar esses URLs do sitemap;
- não usar apenas `robots.txt` para tentar remover páginas do índice.

## 5. Partilhas sociais, imagens e navegação

- Só as 11 receitas com `imagem` recebem `og:image`, `og:image:alt`,
  `og:image:width`, `og:image:height` e `twitter:card=summary_large_image`.
- A imagem social é a **original**, não a derivada `-card`.
- No JSON-LD, `image` é um array com a original, `-card`, `-4x3` e `-thumb`.
  As 11 derivadas 4:3 têm 800×600, foram geradas pelo script e revistas
  visualmente; a imagem usada em `og:image` continua a ser a original.
- Ainda não existe uma imagem social predefinida para a home ou para receitas
  sem fotografia.
- `imagem-dimensoes.html` usa `imageConfig` sobre o ficheiro real. Não fixar
  dimensões à mão nem presumir que todas as originais têm o mesmo tamanho.
- Os cartões usam `-card`, as miniaturas usam `-thumb` e o lightbox usa a
  original. A galeria guarda as dimensões da original em `data-width` e
  `data-height`; `galeria.js` transfere-as para a imagem ampliada.
- O `alt=""` dos cartões é intencional: a fotografia é decorativa e o título
  adjacente já identifica a receita. As imagens de conteúdo e da galeria mantêm
  texto alternativo descritivo.
- A navegação inclui «Livros» e «Sítios web». O cabeçalho e a navegação têm
  `flex-wrap` para evitar transbordo horizontal; o comportamento foi testado a 320 px.

## 6. Pesquisa sem texto integral oculto

A home publica dois formatos: HTML e JSON. O ficheiro `/index.json` contém uma
entrada por receita, com URL, nome, descrição, dificuldade, doses, tempos,
tipos, cozinhas, etiquetas e conteúdo integral em texto simples. Não entra no
sitemap.

O bloco `.para-pesquisa` foi eliminado dos cartões. O conteúdo integral deixa de
existir em blocos ocultos na home e nas listagens.

```text
Markdown → Hugo (/index.json) → primeira pesquisa com texto → pedido único
         → Map normalizado no navegador → pesquisa e filtros
```

Comportamento implementado em `static/js/pesquisa.js`:

- só a home, que tem `#pesquisa`, pode carregar o índice;
- o pedido ocorre apenas quando existe texto para pesquisar;
- o índice e o pedido são reutilizados; não há um pedido por tecla;
- um contador de versão impede que uma pesquisa antiga sobreponha uma mais recente;
- a normalização NFD permite pesquisar «acucar» e encontrar «açúcar»;
- os filtros por tipo, cozinha e etiqueta continuam a funcionar sem o índice;
- se o índice falhar, a pesquisa simples pelo texto visível continua disponível
  e o contador informa que a pesquisa completa está indisponível;
- as listagens não carregam o índice.

Referência de 2027-01-01: 44 entradas e 69.904 bytes em `index.json`. Face à
auditoria inicial, a home reduziu 51.420 bytes e `/tags/vegetariano/` reduziu
42.256 bytes. Estes valores são históricos, não metas permanentes.

Ao adicionar campos ao índice, atualizar **tanto** `layouts/index.json` como a
função `textoIndice` do JavaScript e repetir os testes no navegador.

## 7. Escapagem e parciais Hugo

Parciais que são capturados por outros templates devem **devolver valores** com
`return`, em vez de devolver HTML já renderizado. É o caso de `titulo-livro.html`
e `titulo-website.html`, além dos novos parciais de metadados e dados estruturados.

Capturar HTML renderizado e inseri-lo novamente pode dobrar a escapagem. O caso
de teste é «Infinymix+»: o HTML deve conter `Infinymix&#43;`, nunca
`Infinymix&amp;#43;`. Verificar também `&`, acentos e a ausência de marcação
residual no texto.

JSON-LD é gerado com `jsonify` e `safeJS`; não marcar conteúdo editorial
arbitrário como seguro sem necessidade.

## 8. Verificação após alterações

### 8.1 Build e análise estática

```bash
HUGO_BASEURL=https://receitas.miguelduarte.eu/ hugo --cleanDestinationDir
node --check static/js/pesquisa.js
node --check static/js/galeria.js
git diff --check
```

O `baseURL = "/"` do `config.toml` produz URLs relativos num build local simples.
Para reproduzir a produção, usar `HUGO_BASEURL` como acima. Não publicar um
artefacto gerado sem o URL base correto.

### 8.2 O que inspecionar em `public/`

- Uma `<h1>` por página e `lang="pt-PT"`.
- Canonical absoluto e autorreferente em todas as páginas, exceto a 404.
- A 404 com `noindex, follow` e sem canonical, description, Open Graph ou JSON-LD.
- Títulos e descrições únicos nas taxonomias e descrições visíveis nas listagens.
- Todo o JSON-LD sintaticamente válido; ingredientes e passos com contagens iguais
  às do Markdown, sem HTML ou ligações Markdown residuais.
- `prepTime`, `cookTime`, `totalTime`, doses (incluindo «1 dose» no singular),
  `author`, `dateCreated`, `datePublished`, `nutrition` e arrays de imagem
  coincidentes com o Markdown, o frontmatter e a configuração.
- `og:image` apenas nas receitas com fotografia, com URL absoluto existente.
- Todas as imagens HTML com `width` e `height`; confirmar uma amostra com
  `magick identify`.
- Verificar todas as referências internas, **incluindo URLs relativos** resolvidos
  com `urljoin`; testar apenas caminhos iniciados em `/` pode esconder ligações `.md`.
- `/index.json` válido, com uma entrada por receita e destinos existentes;
- Nenhum bloco `.para-pesquisa` no HTML e `/index.json` fora do sitemap.

Referência de 2027-01-01: 177 páginas HTML, 44 receitas, 42 `Recipe`, 44
`BreadcrumbList`, 131 taxonomias, 11 páginas com `twitter:card`, 4.867 referências
internas sem erros, 31 ficheiros locais de imagem com dimensões confirmadas e
176 URLs no sitemap. Há ainda 41 `totalTime`, 42 `author`, 42 `datePublished`,
uma `nutrition`, 11 arrays com quatro URLs e 11 derivadas 4:3 de 800×600.

### 8.3 Testes funcionais no navegador

Depois de alterações à pesquisa, navegação ou galeria, testar num navegador real
ou headless:

1. A home começa sem pedido a `/index.json`.
2. Duas pesquisas rápidas consecutivas aplicam apenas a mais recente.
3. «cobertura de chocolate» encontra as três receitas esperadas.
4. «acucar» encontra 15 receitas; «rápido» encontra as receitas com essa etiqueta
   ou esse texto.
5. O filtro «vegetariano» mostra 35 receitas; uma pesquisa sem correspondência
   mostra zero.
6. Várias pesquisas fazem apenas um pedido ao índice.
7. Uma listagem não faz esse pedido nem contém texto integral oculto.
8. A 320 px, `scrollWidth` não excede `innerWidth`.
9. O lightbox recebe as mesmas dimensões da original.
10. Não existem exceções JavaScript. Parar todos os servidores e navegadores
    temporários no fim.

### 8.4 Depois da publicação

- Confirmar com `curl` a home, uma receita, `/index.json`, `robots.txt`,
  `sitemap.xml` e a 404; comparar amostras com `public/` por hash.
- Validar `Recipe` e `BreadcrumbList` no teste de resultados enriquecidos do
  Google e acompanhar o Search Console. Avisos por falta de `image` são esperados
  nas receitas sem fotografia.
- Medir Core Web Vitals quando houver uma ferramenta disponível. A API do
  PageSpeed devolveu limite de quota durante esta auditoria; não foi obtida uma
  pontuação Lighthouse nem se deve presumir uma melhoria apenas pela redução de bytes.

## 9. Regras de manutenção

- **Nova receita:** manter nome, descrição, ingredientes e passos estruturados.
  Adicionar fotografia e `imagem_alt` quando possível. Uma receita incompleta não
  deve receber `Recipe` até ter passos reais.
- **Tempos e nutrición:** `totalTime` é calculado automaticamente, mas fica
  omitido se algum repouso for ambíguo. `nutrition` só é gerado a partir de uma
  secção visível com valores reais; nunca estimar nutrientes.
- **Autoria e datas:** alterar `params.autor` ou o significado de `data` exige
  confirmação editorial explícita e atualização deste guia.
- **Novo termo de taxonomia:** os metadados são gerados automaticamente; rever
  gramática, comprimento e utilidade antes de decidir a indexação.
- **Mudança de cabeçalhos:** atualizar a extração de `recipe-schema.html` e os
  testes de contagem.
- **Novas fotografias:** correr os scripts de otimização e de geração de derivadas,
  preservar o texto alternativo e verificar as dimensões lidas dos ficheiros.
- **Derivadas:** o script sobrescreve ficheiros existentes. Ao acrescentar apenas
  um formato, preservar as derivadas anteriores, comparar hashes antes e depois e
  rever os cortes para não alterar imagens antigas nem enquadrar os pratos.
- **Pesquisa:** nunca reintroduzir o texto integral oculto no HTML; preservar o
  carregamento diferido, a reutilização do pedido, a proteção contra condições de
  corrida e a alternativa quando o índice falha.
- **Ligações entre receitas:** usar permalinks com caminho desde a raiz, como
  `/cobertura-de-chocolate/`, em vez de caminhos relativos para ficheiros `.md`.
- **Sitemap:** adicionar `<lastmod>` apenas quando a data refletir uma modificação
  significativa e verificável; não reutilizar automaticamente o campo `data`.
- **Documentação:** atualizar este guia quando uma decisão ou um teste mudar.

## 10. Pendências e limites conhecidos

- 33 receitas não têm fotografia principal; 31 delas têm `Recipe` sem `image` e
  duas estão incompletas e sem `Recipe`.
- O `totalTime` do risotto de lentilhas fica omitido enquanto «1 noite (demolho
  das lentilhas)» não tiver uma duração convertível.
- As duas receitas incompletas continuam publicadas e no sitemap; a decisão de as
  marcar como rascunho ou `noindex` fica pendente.
- A indexação de etiquetas com pouco conteúdo continua por decidir. Na auditoria,
  59 das 106 etiquetas tinham apenas uma receita; nenhuma regra de `noindex` foi
  aplicada neste pacote.
- Não existe imagem social predefinida; várias imagens originais são retrato ou
  quadradas e convém avaliar uma derivada social 16:9 ou 1200×630.
- O slug `/livros/infinymix+/` contém `+`. Uma futura mudança para `infinymix`
  deve ser planeada com redirecionamentos e atualização das ligações.
- Alguns títulos editoriais continuam longos.
- As ligações externas que ainda usam HTTP e outras questões de conteúdo
  assinaladas na auditoria ficam fora deste pacote.
- O URL direto `/404` pode continuar a devolver 200 no alojamento; o `noindex` e a
  limpeza de metadados reduzem o risco, mas o estado HTTP é uma configuração de
  infraestrutura separada. Os pedidos a páginas inexistentes devolvem 404
  corretamente.
- O lightbox declara `aria-modal="true"`, mas ainda não mantém o foco dentro do
  diálogo; esta correção de acessibilidade fica pendente.
- A lasanha repete a fotografia principal no corpo e usa fotografias de terceiros;
  a remoção do duplicado e a confirmação da licença ficam pendentes.
- Não foram medidos posicionamentos, ligações de entrada ou Core Web Vitals; o
  Search Console não foi consultado.

## 11. Publicação e conservação

Seguir a secção «Git» do `AGENTS.md`: commit descritivo, push para `origin` e
`github`, e confirmação de que os dois remotos e `HEAD` apontam para o mesmo
commit. `public/` não é versionado. Atualizar este guia sempre que as decisões ou
os testes documentados mudarem.
