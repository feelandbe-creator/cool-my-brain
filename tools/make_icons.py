#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""GamesOnDevice PWA 아이콘 PNG 생성 (PIL)

2026-12-30 v=20261230b 단순 스페이드 도안 적용:
- 원본 도안 `assets/favicon.svg`(자체 SVG, 128×128 · 딥그린 둥근 사각 배경 #0e3a2f→#071f19 +
  큰 흰색 스페이드 #ffffff 하나)을 Chromium 캔버스로 1024×1024 PNG(`tools/icon-source-1024.png`)로 렌더한 뒤,
- 512 · 192 · 180(apple-touch-icon) 규격으로 Pillow LANCZOS 리샘플링해 `assets/`에 덮어쓴다.
- 1024 원본은 둥근 사각 바깥 모서리를 딥그린(#071f19)으로 채운 불투명 전체 채움이라 maskable 아이콘 안전 영역
  (가운데 80% 원) 안에 스페이드가 들어옵니다.

실행: python3 tools/make_icons.py
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets"
SRC = Path(__file__).resolve().parent / "icon-source-1024.png"
SIZES = [(512, "icon-512.png"), (192, "icon-192.png"), (180, "apple-touch-icon.png")]


def make_icons():
    src = Image.open(SRC).convert("RGB")
    if src.size != (1024, 1024):
        raise SystemExit(f"원본 도안은 1024×1024여야 합니다: {src.size}")
    for size, name in SIZES:
        src.resize((size, size), Image.LANCZOS).save(OUT / name, "PNG")
        print("wrote", name)


if __name__ == "__main__":
    make_icons()
