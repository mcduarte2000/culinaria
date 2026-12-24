# Reconstruir o site do zero

Este documento permite recriar **As Receitas do Miguel** (https://receitas.miguelduarte.eu)
a partir do repositório Git, sem depender de qualquer máquina ou configuração anterior.
**Não contém credenciais nem dados confidenciais** — chaves e tokens nunca vão para o Git.

## Pré-requisitos

- **Git** (qualquer versão recente).
- **Hugo v0.170.1** — <https://github.com/gohugoio/hugo/releases/tag/v0.170.1>
  (o site não usa npm nem outras dependências de build).
- Uma conta **Cloudflare** (para o alojamento) e acesso ao **DNS** do domínio.

## 1. Obter o código e o conteúdo

```bash
git clone https://github.com/mcduarte2000/culinaria
cd culinaria
```

O repositório contém **tudo o que é preciso para o site**: as receitas em `receitas/`,
as fotografias em `receitas/imagens/`, os templates em `layouts/`, o CSS/JS e as
fontes em `static/`, a configuração em `config.toml` e as instruções para
assistentes de AI em `AGENTS.md` (com a skill de referência em `skills/receitas-culinaria/`).

Se usares **dois remotos** (GitHub + servidor interno), a sincronização entre eles
está descrita no `AGENTS.md`, secção «Git».

## 2. Construir e verificar localmente

```bash
hugo                 # gera o site em public/
hugo server          # pré-visualização em http://localhost:1313/
```

Verifica que o build termina sem erros e que a home lista todas as receitas de
`receitas/`, com as fotografias, os filtros e as taxonomias a funcionar.
A pasta `public/` é **gerada** e está no `.gitignore` — não precisa de backup.

## 3. Publicar no Cloudflare Pages

1. No dashboard da Cloudflare, vai a **Pages** e cria um projeto ligado ao
   repositório GitHub (ou faz upload direto da pasta `public/`).
2. Configuração de build:
   - **Build command**: `hugo`
   - **Publish directory**: `public`
   - **Environment variables**:
     - `HUGO_VERSION` = `0.170.1`
     - `HUGO_BASEURL` = `https://receitas.miguelduarte.eu/`
       (substitui pelo domínio que for usado; é o que torna os URLs absolutos
       no canonical, Open Graph, JSON-LD e sitemap).
3. Faz deploy. Cada `git push` para o ramo `main` do GitHub dispara depois
   um novo build automático.

## 4. Ligar o domínio personalizado

1. Em **Pages → Custom domains**, adiciona o domínio (ex.: `receitas.miguelduarte.eu`).
2. No **DNS** da zona, cria um registo **CNAME** com o nome do subdomínio
   (ex.: `receitas`) para o endereço `*.pages.dev` que o Cloudflare indicar,
   com o **proxy ativo** («Proxied») para SSL automático.
3. Aguarda a validação do certificado SSL (pode demorar alguns minutos) e
   confirma que o site abre em HTTPS.

## 5. Verificação final

- Abre o site em HTTPS e percorre algumas receitas e taxonomias.
- Confirma que a **meta description**, o **title**, o **canonical**, o
  **Open Graph** e o **JSON-LD** estão presentes no `<head>`.
- Confirma que `https://<domínio>/sitemap.xml` e `/robots.txt` respondem.
- Faz um pequeno commit de teste e verifica que o deploy automático corre.

## Segurança

- **Nunca** faças commit de tokens, API keys, credenciais de DNS ou de contas.
  Este repositório não tem segredos e deve continuar assim.
- As credenciais do Cloudflare e do DNS ficam **fora do Git**, nas respetivas contas.
- Podes partilhar o repositório com outra pessoa ou outra AI com confiança:
  o código, o conteúdo e as instruções não contêm dados confidenciais.

## Documentos relacionados

- `README.md` — visão geral e publicação.
- `AGENTS.md` — instruções completas do projeto para assistentes de AI.
- `skills/receitas-culinaria/SKILL.md` — referência da skill de receitas.
