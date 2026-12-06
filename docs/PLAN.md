# Plan (phases from the spec)
1. Audit/plan/schema (this commit): stack, Postgres schema, RLS, source registry.
2. Encyclopedia: crops, trees, pests/diseases. Each record needs source + reviewed_at; records without a source are rejected by a DB constraint.
3. Camera diagnosis: real vision model call via free tier, confidence-ranked, must refuse on low confidence.
4. MI'ZAR AI assistant: retrieval over the knowledge base, cites sources.
5. MY FARM + smart calendar: per-user data isolated by RLS; offline queue + sync.
6. Weather (Open-Meteo, free) and alerts.
7. Tests, security, performance, Android (PWA + APK wrapper).

Stack (decided): PWA (vanilla JS modules, RTL/LTR, Cairo + Inter, light/dark), Supabase free tier (Postgres + Auth + Storage + RLS), Cloudflare Worker for AI keys/cache, GitHub Pages hosting.
Rollback: git tags per phase.
