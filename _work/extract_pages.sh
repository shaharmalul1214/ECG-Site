#!/bin/bash
# usage: extract_pages.sh <lecture> <page numbers...>
lec=$1; shift
dir=/Users/smalul/Desktop/LeeOr/_work/transcripts/$lec
for p in "$@"; do
  n=$(printf "%03d" $p)
  for f in $dir/*.md; do
    awk -v pat="^## p$n " 'BEGIN{on=0} /^## p[0-9]+ /{ on = ($0 ~ pat) } on' "$f"
  done
done
