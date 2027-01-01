# Instruções do projeto — As Receitas do Miguel

Este ficheiro é autossuficiente: uma sessão Vibe (local **ou cloud**) que trabalhe
neste repositório deve conseguir operar corretamente só com ele e com a cópia da
skill em `skills/receitas-culinaria/SKILL.md`. Se a skill global
`receitas-culinaria` estiver disponível, carregá-la também (tem precedência para
tarefas de receitas, em conjunto com este ficheiro).

## O que é este projeto

- Coleção **pessoal** de receitas de culinária em **português europeu (pt-PT, AO90)**,
  publicada como site estático em **https://receitas.miguelduarte.eu**.
- Gerado com **Hugo v0.170.1**, com templates próprios em `layouts/` — **sem npm, sem
  temas externos** (Blowfish, PaperMod, etc. foram rejeitados).
- Título exato do site: **«As Receitas do Miguel»**. Subtítulo exato:
  **«Coleção pessoal de receitas de culinária»**. Não alterar sem pedido explícito.
- Tipografia: **Klee One**, self-hosted em `static/fonts/` (licença OFL). Não trocar.

## Tema claro/escuro

- **Automático pela hora local do dispositivo**: **08:00–20:00 tema claro**,
  fora desse período **tema escuro**. A lógica está no script inline de
  `layouts/partials/head.html` (anti-flash) e em `static/js/tema.js`
  (reaplicado a cada minuto e ao voltar ao separador, mesmo com a página aberta).
  Manter as duas sincronizadas.
- O **botão de tema** (`#toggle-tema`) permite mudar manualmente, como antes:
  a escolha fica em `localStorage` (chave `tema`) e **prevalece sobre o
  automático**. Para voltar ao automático é preciso remover essa chave — não
  há botão «auto» (pode ser adicionado se o utilizador pedir).
- O `meta theme-color` é único e atualizado pelo JS consoante o tema
  (`#faf7f2` claro / `#1d1a16` escuro).
- Nota: o Hugo remove os comentários JS do script inline no HTML gerado; o
  código funcional mantém-se.

## Mapa do repositório

```
receitas/            # uma receita por ficheiro .md, lista PLANA (sem subpastas)
receitas/imagens/    # fotografias das receitas (fonte única, versionada)
layouts/             # templates Hugo próprios (single.html, index.html, partials/)
static/              # CSS, fontes Klee One, javascript
scripts/             # utilitários de imagem (otimizar-foto.sh, gerar-derivados.sh)
docs/                # guias de reconstrução, SEO e manutenção
skills/receitas-culinaria/  # cópia de referência VERSIONADA da skill global
config.toml          # contentDir = "receitas", taxonomias, mounts, removePathAccents
public/              # gerado pelo hugo; ignorado pelo git — nunca editar à mão
```

- As categorias **não** são pastas: são taxonomias do frontmatter (`tipos`,
  `cozinhas`, `tags`, `livros`). Não criar subpastas em `receitas/`.
- As imagens são servidas em `/imagens/...` através de um mount do `config.toml`
  (`receitas/imagens` → `static/imagens`). Referenciá-las como `imagens/<pasta>/<ficheiro>`.
- `README.md` e `AGENTS.md` **não** vão para o site.

## Estrutura de uma receita (obrigatório)

```markdown
---
nome: Nome da Receita
descricao: Breve descrição em uma ou duas frases.
tipos: [Prato de Carne]
cozinhas: [Portuguesa]
dificuldade: Fácil
preparacao: 15 min
confeccao: 30 min
repouso: 0 min        # opcional
doses: 4
tags: [carne, forno, tradicional]   # opcional
livros: [Nome do livro]             # opcional — listagem por livro
data: 2025-01-15      # opcional, AAAA-MM-DD
imagem: imagens/nome-da-receita/prato.jpg  # opcional — foto principal (cartão + galeria)
imagem_alt: Prato de carne no forno        # opcional — texto alternativo
---

## Ingredientes

- 500 g de carne de porco
- 2 dl de vinho branco
- sal q.b.

## Preparação

1. Começar por temperar a carne com sal e pimenta.
2. Deixar marinar durante pelo menos 30 minutos.

## Notas          # opcional

- Pode fazer-se na véspera e reaquecer no dia seguinte.
```

Regras:

1. **Sem duplicação:** `nome` e `descricao` vivem **apenas** no frontmatter — o
   template apresenta-os no topo da página e nos cartões da home. **Nunca** repetir
   `# Nome da Receita` nem a descrição no corpo. Cada página de receita deve ter
   **exatamente um `<h1>`**. O corpo começa diretamente em `## Ingredientes`.
2. Texto introdutório **opcional**, apenas para **contexto adicional** (fonte original
   com ligação, memória afetiva, dicas, avisos como «Receita incompleta»), sem repetir
   o nome nem a `descricao`. Se esse contexto for essencial, fundir na `descricao`.
3. Ingredientes por **ordem de utilização**, com quantidades; preparação em passos
   **numerados**, frases curtas, verbo no infinitivo.
4. Nome do ficheiro em **kebab-case sem acentos**, baseado no nome (ex.: `grao-e-massa.md`).
5. Valores controlados:
   - `tipos`: `Entrada`, `Petisco`, `Sopa`, `Salada`, `Prato de Carne`, `Prato de Peixe`,
     `Prato Vegetariano`, `Massa`, `Acompanhamento`, `Sobremesa`, `Pequeno-almoço`,
     `Lanche`, `Bebida`, `Molho`, `Base`.
   - `dificuldade`: `Muito fácil`, `Fácil`, `Média`, `Difícil`.
   - Tempos: `15 min`, `1 h`, `1 h 30 min`. Temperaturas em °C.
6. **Unidades portuguesas apenas:** `g`, `kg`, `ml`, `dl`, `l`, `colher de sopa`,
   `colher de chá`, `colher de café`, `chávena`, `pitada`, `dente`, `folha`, `ramo`,
   `fatia`, `lata`, `pacote`, `cubo`, `fio`, `q.b.`. **Nunca** `cups`, `oz`, `tbsp`
   nem `xícara` (brasileirismo — usar sempre `chávena`).
7. **Fotografias (opcional):** `imagem: imagens/<slug>/<ficheiro>.jpg` define a
   **foto principal** da receita — aparece no **cartão da home** e como primeira
   miniatura da **galeria «Fotografias»** no fim da página (clicável; abre em
   tamanho real com lightbox). `imagem_alt` define o texto alternativo (por
   defeito, o nome da receita). `fotos:` (lista no frontmatter) adiciona mais
   fotos à galeria. As derivadas `-card.jpg` (800×450, 16:9) e `-thumb.jpg`
   (400×400, 1:1), com crop centrado, geram-se com `scripts/gerar-derivados.sh`,
   incluindo `-4x3.jpg` (800×600, 4:3) para o array `image` do JSON-LD;
   se não existirem, os templates recorrem à original. Todas as imagens
   publicadas levam um filtro suave de uniformização (definido nos scripts):
   normalização de níveis, saturação +3 % e nitidez após redimensionar.
   **Não guardar fotografias de receitas originais por defeito** — só quando o
   utilizador o pedir explicitamente.
   Ver o workflow completo em «Fotografias — workflow por chat» abaixo.

8. **Fonte e livros (opcional):** quando a receita vem de um livro, indicar o
   título exato em `livros` no frontmatter e, na secção `## Fonte`, ligar esse
   título à respetiva página `/livros/<slug>/`, que lista todas as receitas do
   mesmo livro.
9. **Fontes web:** quando a receita vem de um site, indicar o nome exato em
   `websites` no frontmatter (o nome `sites` é reservado pelo Hugo) e, na secção
   `## Fonte`, a citação com ligação para a receita original e data de acesso, no
   formato `- Receita do [Nome do site](URL), por <autor ou equipa>, acedido a
   DD/MM/AAAA.`, seguida da ligação
   `[outras receitas deste site na coleção](/websites/<slug>/)`, cuja página lista
   todas as receitas da coleção desse site.
10. **Equivalentes métricos (obrigatório):** toda a medida de volume (`chávena`,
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

## Escrita (pt-PT, AO90)

- Português europeu do Acordo Ortográfico de 1990; tratamento por **«tu»**.
- Usar: `natas` (não *creme de leite*), `sumo` (não *suco*), `pequeno-almoço`,
   `gelado` (não *sorvete*), `cozer`/`cozedura`, `confeção`, `alourar`, `refogar`,
   `estriar`, `desfiar`, `frigorífico`.
- Se a skill `escrita-pt-pt` estiver disponível, carregá-la antes de escrever ou
  rever texto em português.

## Fotografias — workflow por chat

O utilizador envia fotografias diretamente no chat (anexos, que ficam acessíveis
como ficheiros locais) e pede para as adicionar a uma receita. Procedimentos:

1. **Identificar a receita.** O utilizador indica o nome em texto, descreve a
   receita ou envia uma foto do texto da receita. Se houver dúvida sobre qual a
   receita, **perguntar** — nunca adivinhar. Se for uma receita nova, criar o
   `.md` com a estrutura obrigatória acima. Ao extrair texto de uma fotografia
   (visão ou OCR), **nunca inventar ingredientes ou passos**: se a leitura for
   duvidosa, assinalar como por rever e pedir confirmação ao utilizador.
2. **Otimizar as imagens** com os scripts (JPEG, lado maior ≤ 1600 px, qualidade
   85, orientação corrigida, EXIF/GPS removidos):
   ```bash
   scripts/otimizar-foto.sh <caminho-da-foto> <slug-da-receita> <nome>
   scripts/gerar-derivados.sh receitas/imagens/<slug>/<nome>.jpg
   ```
   Destino: `receitas/imagens/<slug>/`. O primeiro script **nunca sobr-escreve**
   ficheiros existentes (cria `-2`, `-3`, ...); o segundo gera as derivadas
   `-card.jpg` (800×450, 16:9, cartão da home) e `-thumb.jpg` (400×400, 1:1,
   galeria), com crop centrado. Ambos aplicam um filtro suave de uniformização
   (normalização de níveis, saturação +3 %, nitidez), para as fotos ficarem
   consistentes. Requerem ImageMagick (`magick`, lê HEIC de iPhone).
3. **Integrar na receita.** A **primeira** foto vai para o frontmatter:
   `imagem: imagens/<slug>/<nome>.jpg` (cartão da home + primeira da galeria) e,
   quando útil, `imagem_alt`. Fotos adicionais vão em `fotos:` (lista no
   frontmatter). A galeria «Fotografias», com miniaturas clicáveis e lightbox,
   é gerada **pelo template** — não escrever secção de fotos à mão no corpo.
4. **Verificar e publicar.** Correr `hugo`, confirmar que a imagem existe em
   `public/imagens/...` e que a página mantém exatamente 1 `<h1>`; depois commit
   + push nos **dois** remotos e verificação de hashes (secção «Git»).
5. **Privacidade:** nunca publicar imagens com EXIF/GPS (o script remove-os com
   ImageMagick) nem fotografias de pessoas sem autorização.
6. **Fotografias de receitas originais (papel/ecrã):** por defeito **não guardar**
   nem referenciar; eliminar as que existam quando o utilizador o pedir. Só
   guardar quando ele o disser explicitamente.

## Sessões cloud — formato de entrada

O utilizador pode criar receitas **fora de casa, através de uma sessão cloud**
(telemóvel). Nessa sessão **apenas** é possível push para o `github`
(o `origin` interno não é alcançável fora da rede caseira); no fim, **avisar
explicitamente que o `origin` fica por sincronizar**. Mais tarde, em casa, o
utilizador pede «sincronizar» e aplica-se o procedimento da secção Git.

Formato **obrigatório** das entradas cloud:

- `.md` em `receitas/` com o frontmatter completo e a estrutura deste ficheiro
  (sem `# Nome` nem descrição no corpo; o corpo começa em `## Ingredientes`).
- **Foto principal:** a primeira foto vai no frontmatter —
  `imagem: imagens/<slug>/<ficheiro>.jpg` — com `imagem_alt` descritivo; é usada
  no cartão da home e na galeria «Fotografias» (gerada pelo template). **Não** a
  repetir no corpo.
- **Fotos adicionais:** em `fotos:` (lista no frontmatter), guardadas em
  `receitas/imagens/<slug>/`. **Fotografias de receitas originais (papel/ecrã):**
  por defeito **não guardar** — só quando o utilizador o pedir explicitamente.
- Nomes de ficheiros em **kebab-case sem acentos**, numerados (`01-...`, `02-...`);
  o `<slug>` é o nome do ficheiro da receita.
- Imagens em **JPEG**, lado maior ≤ 1600 px, qualidade ~85, **sem EXIF/GPS**;
  derivadas `-card`/`-thumb` com `scripts/gerar-derivados.sh` quando possível.
  Se a sessão cloud não conseguir optimizar as imagens nem gerar as derivadas,
  **sinalizar isso na resposta final** para ser tratado em casa.
- Ao extrair texto de fotografias, **nunca inventar** ingredientes ou passos;
  leitura duvidosa → assinalar como por rever e pedir confirmação.
- Antes de push: `git pull github main` (outras sessões podem ter publicado).
  Se o push for recusado (non-fast-forward), **integrar com merge** — nunca
  `--force`. Mensagem de commit descritiva, em pt-PT.

## Git — sincronização OBRIGATÓRIA com os dois remotos

- `origin` = `https://git.miguelduarte.eu/miguel/culinaria` (servidor interno)
- `github` = `https://github.com/mcduarte2000/culinaria` (**este dispara o deploy
  automático do site**)
- Branch: `main`.

**Sincronizar em casa depois de entradas cloud** (quando o utilizador pedir
«sincronizar»):
1. `git fetch github main` e integrar com **merge** (nunca `--force` nem rebase de
   commits já publicados); em conflitos, preservar o trabalho das duas sessões e,
   em caso de dúvida, perguntar ao utilizador.
2. Correr `hugo` e verificar o HTML gerado (imagens a resolver, 1 `<h1>` por receita).
3. Push para os dois remotos e confirmação de hashes, como abaixo.

Os comandos desta secção correm **em casa** (sessão local com acesso aos dois
remotos). Numa sessão cloud, aplicar apenas o formato da secção anterior e
publicar no `github`.

Depois de **qualquer** alteração (receitas, templates, CSS, skill, este ficheiro):

```bash
git add <ficheiros>
git commit -m "Mensagem descritiva"
git push origin main
git push github main
```

e **verificar** no fim que ambos apontam para o mesmo commit:

```bash
git ls-remote origin main
git ls-remote github main
git rev-parse HEAD    # os três valores têm de ser iguais
```

- **Ambiente cloud / sem acesso ao servidor interno:** se `origin` não estiver
  acessível, fazer push para `github` e **informar explicitamente** o utilizador de
  que o `origin` ficou por sincronizar. Nunca afirmar uma sincronização que não foi
  verificada.
- Inspecionar `git status` antes de commitar (a pasta tem lixo de volume de rede,
  ex.: `*.nsx`, `.smbdelete*`, já cobertos pelo `.gitignore`).

## Build e verificação

```bash
hugo            # na raiz do projeto; gera public/
```

- Após alterações ao site, correr `hugo` e inspecionar o HTML gerado em `public/`
  antes de dar o trabalho por concluído (ex.: uma `<h1>` por receita, taxonomias e
  imagens a resolver).
- Para SEO, metadados, dados estruturados e pesquisa, consultar e manter atualizado
  `docs/SEO.md`, que regista as decisões e verificações do projeto.
- Para pré-visualizar: `hugo server` (porta 1313); **parar o servidor no fim** e
  não deixar processos em segundo plano.

## Publicação (Cloudflare Pages)

Para reconstruir o site do zero (código, conteúdo e infraestrutura), ver `docs/REBUILD.md`.

- Projeto `culinaria`, branch de produção `main`, ligado a `mcduarte2000/culinaria`.
- **Build command:** `hugo` · **Publish directory:** `public`.
- Variáveis de ambiente: `HUGO_VERSION = 0.170.1`,
  `HUGO_BASEURL = https://receitas.miguelduarte.eu/`.
- Domínio próprio: `receitas.miguelduarte.eu` (CNAME `receitas` →
  `culinaria-az7.pages.dev`, com proxy Cloudflare).
- O deploy é **automático** a cada `git push github main`. Não é preciso Wrangler
  nem deploy manual. Se o utilizador reportar conteúdo antigo, pode ser cache de
  edge — verificar com `curl` antes de presumir que o deploy falhou.

## Skill global vs. cópia no repositório

- A skill ativa está em `~/.vibe/skills/receitas-culinaria/SKILL.md` (âmbito global,
  por decisão do utilizador — **não** mover para o âmbito do projeto).
- `skills/receitas-culinaria/SKILL.md` é uma **cópia de referência versionada** e
  deve permanecer **byte-idêntica** à global. Se editares uma, atualiza a outra no
  mesmo commit e confirma com `shasum -a 1` nos dois ficheiros.

## Não fazer

- Não recriar receitas removidas deliberadamente (ex.: **arroz de pato** — o
  utilizador não o cozinha).
- Não migrar o frontmatter para inglês nem mudar os nomes dos campos.
- Não introduzir temas Hugo, npm ou geradores alternativos.
- Não alterar título, subtítulo, tipografia ou a estrutura de taxonomias sem pedido
  explícito.
- Não traduzir receitas para pt-BR nem usar vocabulário brasileiro.
- Não incluir o equipamento no título da receita (ex.: «(Bimby)»): usar antes a
  etiqueta `robô de cozinha` nas `tags`.
- Não commitar `public/`, `resources/` nem `.hugo_build.lock`.
