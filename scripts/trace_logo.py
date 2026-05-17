"""Trace IOVE logo PNG to SVG path."""
from pathlib import Path

import cv2
import numpy as np

SRC = Path(
    r"C:\Users\hp_user\.cursor\projects\c-Users-hp-user-Desktop-IOVE\assets"
    r"\c__Users_hp_user_AppData_Roaming_Cursor_User_workspaceStorage_"
    r"60f8a2050bad6d505803046b258ef0cb_images_IOVE_logo-33705658-a8d8-4cc2"
    r"-af66-23b988208041.png"
)
OUT = Path(__file__).resolve().parent.parent / "public" / "iove-mark.svg"

img = cv2.imread(str(SRC), cv2.IMREAD_GRAYSCALE)
_, bw = cv2.threshold(img, 200, 255, cv2.THRESH_BINARY)
contours, _ = cv2.findContours(bw, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
cnt = max(contours, key=cv2.contourArea)
epsilon = 0.0006 * cv2.arcLength(cnt, True)
approx = cv2.approxPolyDP(cnt, epsilon, True)

h, w = img.shape
pts = approx.reshape(-1, 2).astype(float)
pts[:, 0] = pts[:, 0] / w * 100
pts[:, 1] = pts[:, 1] / h * 100

parts = [f"M {pts[0,0]:.3f} {pts[0,1]:.3f}"]
for x, y in pts[1:]:
    parts.append(f"L {x:.3f} {y:.3f}")
parts.append("Z")
d = " ".join(parts)

svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <path fill="currentColor" d="{d}"/>
</svg>
"""
OUT.write_text(svg, encoding="utf-8")
print(f"Wrote {OUT} ({len(pts)} points)")
