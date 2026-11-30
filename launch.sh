#!/usr/bin/env bash
# launch.sh — Adventskalender im LAN erreichbar (Handy im selben WLAN)
# Start: einmal git pull; danach holt der Server alle 60 s frische Commits,
# damit das Handy nach einem push nur neu laden muss.
cd "$(dirname "$0")"

git pull --ff-only github master >/dev/null 2>&1 &

(
  while true; do
    sleep 60
    git pull --ff-only github master >/dev/null 2>&1
  done
) &

python3 serve.py
