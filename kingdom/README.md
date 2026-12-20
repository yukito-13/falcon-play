# FALCON PLAY — The Kingdom of Code
v0.1 playable browser preview. Static build in dist/. No paid services, no student PII, no server-side accounts. Local fictional avatar and progress. RU/UZ. Run with any static HTTP server. Main is the deployed source; development changes should be tested before promotion. Preview is intentionally single-player; Python interpreter, registration, multiplayer and instructor portal are future milestones. Target 50 simultaneous players must be measured when the server-backed modes exist.

## Reproduce preview
Run `python restore_assets.py` in `kingdom/` to reconstruct the original WebP from the Base64 chunks, then `python -m http.server 8000 --directory dist`. Open http://localhost:8000. Published v0.1: https://falcon-play-kingdom.kytkka13.chatgpt.site (owner preview). Keep the existing legacy main branch intact. The GitHub release snapshot is mirrored manually; deployment is managed by Sites.
