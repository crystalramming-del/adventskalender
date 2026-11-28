#!/usr/bin/env bash
# launch.sh — Adventskalender im LAN erreichbar (Handy im selben WLAN)
cd "$(dirname "$0")"
python3 -m http.server 8085 --bind 0.0.0.0
