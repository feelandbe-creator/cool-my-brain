#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Cool My Brain PWA 아이콘 PNG 생성 (PIL)

2026-12-30 v2 확정 도안(뇌 + 스페이드 두 카드) 적용:
- 원본 도안 `work/icon-preview/icon-candidate.svg`(자체 SVG, 128×128 · 짙은 녹색 배경 + 금색 테두리 두 카드 +
  유기적 뇌 반구 + 큰 금색 스페이드)을 Chromium 캔버스로 1024×1024 PNG(`tools/icon-source-1024.png`)로 렌더한 뒤,
- 512 · 192 · 180(apple-touch-icon) 규격으로 Pillow LANCZOS 리샘플링해 `assets/`에 덮어쓴다.
- 전체 채움(배경까지 가득)이라 maskable 아이콘 안전 영역(가운데 80% 원) 안에 두 카드가 들어옵니다.

실행: python3 projects/classic-games/tools/make_icons.py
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
