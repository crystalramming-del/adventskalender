#!/usr/bin/env bash
# push.sh — Sperren ist Pflicht: prüft mit PUSH=1, dass kein preview:true mehr gesetzt ist.
cd "$(dirname "$0")"
PUSH=1 node check.js || { echo "Nicht gepusht: erst preview:true entfernen (Türchen sperren)."; exit 1; }
git add -A && git commit -m "$1" || true
git push github master && git push origin master
