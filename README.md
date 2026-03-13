KJV Words of Truth – Faith & AI Study Tool
=========================================

This project is a [Next.js](https://nextjs.org) app inspired by the structure and style of `kjv-faith-ai`.  
It helps you **organize KJV passages + 흠정역** under clear topics and generate **ready-to-use AI prompts**  
for different audiences, situations, and Bible knowledge levels.

### Features

- **Topic-based Bible study**: curated topics (예: 생명과 선택, 좁은 문과 진리를 찾는 태도, 박해와 성도의 생활 등)
- **KJV + 흠정역 동시 표기** for each passage
- **Audience / 상황 / 지식 수준 선택** UI
- **AI 프롬프트 제안문 자동 생성** – 복사해서 ChatGPT/Claude 등 어떤 AI에도 붙여넣기만 하면 사용 가능
- Simple, clean UI modeled after the `kjv-faith-ai` layout (header, content area, footer).

## Getting Started

Install dependencies (if not already done):

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

You will see:

- Left: **주제 리스트** (Korean description + category)
- Right top: **대상/상황/지식 수준 설정**
- Right middle: **선택된 주제의 말씀 (KJV & 흠정역)**
- Right bottom: **AI 대화를 위한 프롬프트 제안** (복사 전용 textarea)

## Project Structure (relevant parts)

- `src/app/layout.tsx` – App shell (header/footer) with **faith & AI** branding.
- `src/app/page.tsx` – Main page with **topic selector**, **audience/situation selectors**, and **prompt generator**.
- `src/data/topics.ts` – **Topic + verse data** (KJV + 흠정역, Korean prompt text).
- `tasks/todo.md` – Simple planning checklist following the CLAUDE workflow.

## How to Use for Ministry / Study

- 선택된 주제와 구절들을 먼저 읽고, 오른쪽 하단의 **프롬프트 제안문**을 복사합니다.
- 원하는 AI 도구(예: ChatGPT, Claude 등)에 붙여넣고,  
  “이 프롬프트를 바탕으로 대화/설명/기도문을 더 발전시켜 달라”라고 요청합니다.
- **대상/상황/지식 수준**을 바꾸면 문맥이 달라진 프롬프트가 자동으로 재생성됩니다.

> Note: 이 앱 자체는 API 키를 사용하지 않고, **프롬프트 설계/정리 도구** 역할에 집중합니다.

