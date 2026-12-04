# API Changelog

## 2026-12-04
- Non-breaking documentation: recorded Phase 1 route inventory and Contract A/B in `/docs`.
- No runtime API behavior changed during discovery.
- Non-breaking security: `GET /api/products` and barcode item responses hide `cost` for public and client users; admin and stock_manager retain it.
- Non-breaking security: public registration ignores supplied roles and always creates `client`.
- Test tooling: added PGlite and fixed test discovery.
