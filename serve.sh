#!/bin/bash
# Quick local preview — runs at http://localhost:8080
cd "$(dirname "$0")"
python3 -m http.server 8080 && xdg-open http://localhost:8080
