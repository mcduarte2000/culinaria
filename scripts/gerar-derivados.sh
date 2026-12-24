#!/bin/sh
# Gera as derivadas de uma fotografia já otimizada, para o cartão da home
# e para a galeria de miniaturas da página da receita.
#
# Uso:
#   scripts/gerar-derivados.sh receitas/imagens/<slug>/<nome>.jpg
#
# Cria, no mesmo diretório (sobrescrevendo derivadas anteriores — a imagem
# original nunca é alterada):
#   <nome>-card.jpg   lado maior <= 640 px, qualidade 80  (cartão da home)
#   <nome>-thumb.jpg  lado maior <= 400 px, qualidade 80  (miniatura da galeria)
#
# Os templates usam a derivada quando ela existe e, caso contrário, recorrem
# à original como fallback (verify com fileExists).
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

magick "$origem" -auto-orient -resize '640x640>' -strip -quality 80 "${base}-card.jpg"
magick "$origem" -auto-orient -resize '400x400>' -strip -quality 80 "${base}-thumb.jpg"

echo "${base}-card.jpg"
echo "${base}-thumb.jpg"
