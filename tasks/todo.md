# KJV Words 1 - Tasks

## Plan
- Build a Next.js app modeled after `kjv-faith-ai` to organize KJV passages and Korean prompts into topics.
- Provide a clean UI to browse topics, view verses (KJV + 흠정역), and prepare content for AI-based discussion by audience/situation.
- Keep implementation simple and self-contained in this repo.

## Checklist
- [x] Initialize new Next.js app in this workspace
- [x] Define structured topic/category data from Korean prompts and grouped KJV passages
- [x] Build main UI page to browse topics and verse groups
- [x] Add API route or helper to generate AI prompt context from selected topic and audience profile
- [x] Update README with project-specific docs

## Review (latest)
- **Data**: All user-provided content is now in the app. Added 7 new topic modules: `verses-east-west.ts` (동과 서), `verses-church.ts` (교회는 건물이 아님), `verses-interpretation.ts` (성경 해석의 원칙), `verses-tragedy.ts` (하나님은 왜 비극을 허락하시는가), `verses-truth-pillar.ts` (진리의 기둥과 예정), `verses-melchizedek.ts` (멜기세덱·제사장/남편 예수), `verses-selection.ts` (선택의 기준). Shared types live in `src/data/types.ts`.
- **Topics**: 15 topics total: 기존 7개(생명과 선택, 좁은 문, 거짓 사역자, 영생과 믿음, 믿음의 확신, 심판과 징계, 박해와 성도의 생활) + 8개 추가(동과 서, 교회는 건물이 아님, 선택의 기준, 성경 해석의 원칙, 왜 비극을 허락하시는가, 진리의 기둥과 예정, 멜기세덱, 예수님 말씀과 핵심 교훈 요약).
- **Style**: Format and flow match kjv-faith-ai: topic list, audience/situation/knowledge selects, KJV + 흠정역 verse display, generated prompt textarea for copy-paste to AI.
- **Build**: `npm run build` succeeds.
- **Docs**: README enhanced; `docs/QUICKSTARTER.md`, `docs/MANUAL.md`, `docs/TUTORIAL.md`, `docs/ADS.md` added. ADS includes copy for Facebook, Instagram, Threads, Blogger, Naver Blog, Tistory, WordPress, Newsletter, and Email.
