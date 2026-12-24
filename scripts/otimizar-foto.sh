#!/bin/sh
# Otimiza uma fotografia para o site «As Receitas do Miguel».
#
# Uso:
#   scripts/otimizar-foto.sh <foto-original> <slug-da-receita> [nome]
#
# Exemplo:
#   scripts/otimizar-foto.sh ~/Desktop/IMG_1234.HEIC humus prato
#
# Resultado:
#   receitas/imagens/<slug>/<nome>.jpg
#     - JPEG, lado maior limitado a 1600 px (só encolhe, nunca amplia)
#     - qualidade 85 e orientação corrigida (-auto-orient)
#     - metadados EXIF/GPS removidos (-strip) — privacidade
#     - se <nome>.jpg já existir, cria <nome>-2.jpg, <nome>-3.jpg, ...
#       (nunca sobr-escreve uma foto existente)
#
# O slug e o nome ficam em minúsculas e com espaços substituídos por hífens;
# usar sempre kebab-case sem acentos (o slug = nome do ficheiro da receita).
#
# Requere ImageMagick (magick), que lê HEIC/HEIF de iPhone.
# Na falta dele, usa sips (macOS), que NÃO remove todos os metadados —
# nesse caso é emitido um aviso no stderr.

set -eu

if [ $# -lt 2 ]; then
  echo "Uso: $0 <foto-original> <slug-da-receita> [nome]" >&2
  exit 1
fi

origem=$1
slug=$(printf '%s' "$2" | tr '[:upper:]' '[:lower:]' | tr ' ' '-')
nome=$(printf '%s' "${3:-foto}" | tr '[:upper:]' '[:lower:]' | tr ' ' '-')

if [ ! -f "$origem" ]; then
  echo "Erro: ficheiro não encontrado: $origem" >&2
  exit 1
fi

raiz=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
pasta="$raiz/receitas/imagens/$slug"
mkdir -p "$pasta"

alvo="$pasta/$nome.jpg"
n=2
while [ -e "$alvo" ]; do
  alvo="$pasta/$nome-$n.jpg"
  n=$((n + 1))
done

if command -v magick >/dev/null 2>&1; then
  magick "$origem" -auto-orient -resize '1600x1600>' -strip -quality 85 "$alvo"
elif command -v sips >/dev/null 2>&1; then
  sips -s format jpeg -s formatOptions 85 -Z 1600 "$origem" --out "$alvo" >/dev/null
  echo "Aviso: sips não remove todos os metadados EXIF/GPS. Verifica a imagem antes de publicar." >&2
else
  echo "Erro: é necessário ImageMagick (magick) ou sips (macOS)." >&2
  exit 1
fi

echo "$alvo"
