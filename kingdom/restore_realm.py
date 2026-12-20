from pathlib import Path
import base64
root=Path(__file__).resolve().parent
(root/'dist/assets').mkdir(exist_ok=True)
(root/'dist/assets/realm.webp').write_bytes(base64.b64decode(''.join(p.read_text() for p in sorted((root/'assets').glob('realm.*.b64')))))
