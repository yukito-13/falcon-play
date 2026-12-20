from pathlib import Path
import base64
root = Path(__file__).resolve().parent
p = root / 'dist/assets/village.webp'
p.parent.mkdir(parents=True, exist_ok=True)
p.write_bytes(base64.b64decode(''.join(f.read_text().strip() for f in sorted((root/'assets').glob('village.*.b64')))))
print(p)
