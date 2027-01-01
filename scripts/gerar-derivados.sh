#!/bin/sh
# Gera as derivadas de uma fotografia já otimizada, para o cartão da home,
# para a galeria de miniaturas e para os dados estruturados da receita.
#
# Uso:
#   scripts/gerar-derivados.sh receitas/imagens/<slug>/<nome>.jpg
#
# Cria, no mesmo diretório (sobrescrevendo derivadas anteriores — a imagem
# original nunca é alterada):
#   <nome>-card.jpg   800x450 (16:9), crop centrado, qualidade 80  (cartão)
#   <nome>-4x3.jpg    800x600 (4:3),  crop centrado, qualidade 80  (JSON-LD)
#   <nome>-thumb.jpg  400x400 (1:1),  crop centrado, qualidade 80  (miniatura)
#
# Proporções fixas de propósito: todos os cartões ficam com a mesma forma e
# todas as miniaturas quadradas, sem cortes diferentes feitos pelo browser.
# As derivadas levam o mesmo filtro suave de uniformização da original:
#   -colorspace sRGB -contrast-stretch 0.5%x0.5% -modulate 100,103,100
#   -unsharp 0x0.5+0.5+0.02
#
# Se as derivadas não existirem, os templates usam a original como fallback
# (verify com fileExists).
#
# Requere ImageMagick (magick).

set -eu

if [ $# -ne 1 ]; then
  echo "Uso: $0 <imagem-otimizada.jpg>" >&2
  exit 1
fi

origem=$1
if [ ! -f "$origem" ]; then
  echo "Erro: ficheiro não encontrado: $origem" >&2
  exit 1
fi

case "$origem" in
  *.jpg|*.jpeg|*.JPG|*.JPEG) base="${origem%.*}" ;;
  *) echo "Erro: usar uma imagem JPEG já otimizada." >&2; exit 1 ;;
esac

if ! command -v magick >/dev/null 2>&1; then
  echo "Erro: é necessário ImageMagick (magick)." >&2
  exit 1
fi

magick "$origem" -auto-orient -resize '800x450^' -gravity center -extent 800x450 \
  -colorspace sRGB -contrast-stretch 0.5%x0.5% -modulate 100,103,100 \
  -unsharp 0x0.5+0.5+0.02 -strip -quality 80 "${base}-card.jpg"

magick "$origem" -auto-orient -resize '400x400^' -gravity center -extent 400x400 \
  -colorspace sRGB -contrast-stretch 0.5%x0.5% -modulate 100,103,100 \
  -unsharp 0x0.5+0.5+0.02 -strip -quality 80 "${base}-thumb.jpg"

magick "$origem" -auto-orient -resize '800x600^' -gravity center -extent 800x600 \
  -colorspace sRGB -contrast-stretch 0.5%x0.5% -modulate 100,103,100 \
  -unsharp 0x0.5+0.5+0.02 -strip -quality 80 "${base}-4x3.jpg"

echo "${base}-card.jpg"
echo "${base}-4x3.jpg"
echo "${base}-thumb.jpg"
