# KJV Words of Truth – Faith & AI Study Tool

말씀을 바르게 나누어(딤후 2:15) 대상·상황·지식 수준에 맞게 진리를 전하는 [Next.js](https://nextjs.org) 도구입니다.  
`kjv-faith-ai` 스타일을 참고하여, **KJV + 흠정역** 구절을 주제별로 정리하고 **AI용 프롬프트**를 자동 생성합니다.

## Features

- **주제별 성경 공부**: 25+ 주제 (생명과 선택, 좁은 문, 거짓 사역자 분별, 영생과 믿음, 박해와 성도의 생활, 동과 서, 교회는 건물이 아님, 선택의 기준, 성경 해석의 원칙, 왜 비극을 허락하시는가, 진리의 기둥과 예정, 멜기세덱, 선악과, 창세기 6 하나님의 아들들, 성찬식, 기도, 잘 사는 방법, 구약·신약 개관, 주의 날, 왜 소수만 천국에, 선물로 받는 믿음, 하나님의 약속, 예수님 말씀과 교훈 등)
- **KJV + 흠정역** 각 구절 동시 표기
- **대상 / 상황 / 성경 지식 수준** 선택 UI (불신자·새신자·성도·교사·신학생·목회자 | 전도·의심·고난·제자훈련·일반 | 낮음·중간·높음)
- **AI 프롬프트 자동 생성** — **한 번 클릭으로 복사** 후 ChatGPT·Claude 등에 붙여넣기
- API 키 없음. 브라우저에서만 동작하는 프롬프트 설계·정리 도구

## Getting Started

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 열기.

- **왼쪽**: 주제 리스트 (카테고리·제목·한 줄 설명)
- **오른쪽 상단**: 대상/상황/지식 수준 설정
- **오른쪽 중간**: 선택한 주제의 말씀 (KJV & 흠정역)
- **오른쪽 하단**: AI 대화를 위한 프롬프트 제안 (복사 버튼 + textarea)

## Documentation

| 문서 | 설명 |
|------|------|
| [docs/QUICKSTARTER.md](docs/QUICKSTARTER.md) | 5단계 빠른 시작 |
| [docs/MANUAL.md](docs/MANUAL.md) | 전체 사용 설명서 |
| [docs/TUTORIAL.md](docs/TUTORIAL.md) | 단계별 튜토리얼 |
| [docs/ADS.md](docs/ADS.md) | 광고/홍보용 문구 (Facebook, Instagram, Threads, Blogger, Naver Blog, Tistory, WordPress, Newsletter, Email) |

## How to Use for Ministry / Study

1. 주제와 구절을 읽고, 하단 **프롬프트 제안문**을 복사합니다.
2. ChatGPT·Claude 등에 붙여넣고, “이 말씀을 이 대상·상황에 맞게 설명/적용/기도문으로 풀어 달라”고 요청합니다.
3. 대상/상황/지식 수준을 바꾸면 프롬프트가 자동으로 다시 생성됩니다.

## Project Structure

- `src/app/layout.tsx` – 앱 껍데기 (header/footer)
- `src/app/page.tsx` – 주제 선택, 대상/상황 설정, 프롬프트 생성 UI
- `src/data/types.ts` – Verse, Topic 타입
- `src/data/topics.ts` – 주제 목록 (기존 + verses-* import)
- `src/data/verses-*.ts` – 주제별 구절 데이터 (east-west, church, interpretation, tragedy, truth-pillar, melchizedek, selection, tree-of-knowledge, communion, prayer, living-well, bible-reading, day-of-lord, why-few-heaven, faith-as-gift, gods-promise, sons-of-god, core-teachings 등)
- `tasks/todo.md` – 작업 체크리스트

## Build & Deploy

```bash
npm run build
npm run start
```

정적/서버 배포 가능. API·DB 없이 동작하므로 Vercel·Netlify 등에 배포할 수 있습니다.

