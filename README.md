# Next.js 15 Starter Kit

Next.js 15, TypeScript, TailwindCSS v4, shadcn/ui로 구성된 모던 웹 애플리케이션 스타터킷입니다.

## 기술 스택

- **Next.js 15** - App Router, React 19, 서버 컴포넌트
- **TypeScript** - 타입 안정성
- **TailwindCSS v4** - CSS-first 설정 방식 (tailwind.config 파일 없음)
- **shadcn/ui** - 접근성 우수한 UI 컴포넌트
- **next-themes** - 다크 모드 지원
- **Pretendard** - 한글 폰트 최적화
- **lucide-react** - 아이콘 라이브러리

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

### 빌드

```bash
npm run build
npm run start
```

## 프로젝트 구조

```
├── app/                # Next.js App Router
│   ├── fonts.ts       # 폰트 설정
│   ├── globals.css    # TailwindCSS v4 설정
│   ├── layout.tsx     # 루트 레이아웃
│   └── page.tsx       # 홈 페이지
├── components/        # React 컴포넌트
│   ├── ui/           # shadcn/ui 컴포넌트
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
├── lib/              # 유틸리티 함수
│   └── utils.ts
└── public/
    └── fonts/        # Pretendard 폰트 파일
```

## 주요 기능

- ✅ Next.js 15 App Router
- ✅ TypeScript 완전 지원
- ✅ TailwindCSS v4 (설정 파일 불필요)
- ✅ shadcn/ui 기본 컴포넌트 (Button, Card, Input)
- ✅ 다크 모드 (시스템 설정 자동 감지)
- ✅ 한글 폰트 최적화 (Pretendard)
- ✅ 반응형 디자인
- ✅ ESLint 설정

## 커스터마이징

### 컴포넌트 추가

shadcn/ui 컴포넌트를 추가하려면:

```bash
npx shadcn@latest add [component-name]
```

예시:
```bash
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add form
```

### 테마 색상 변경

`app/globals.css`의 `@theme` 섹션에서 색상 변수를 수정합니다:

```css
@theme {
  --color-primary: 222.2 47.4% 11.2%;
  --color-secondary: 210 40% 96.1%;
  /* ... */
}
```

### 다크 모드 설정

다크 모드 색상은 `globals.css`의 `.dark` 클래스에서 설정합니다.

## TailwindCSS v4 주의사항

이 프로젝트는 TailwindCSS v4를 사용합니다:

- **tailwind.config.js 파일이 없습니다**
- `@import "tailwindcss"` 방식으로 CSS 파일에서 직접 import
- `@theme` 지시어로 커스텀 색상 정의
- PostCSS 플러그인: `@tailwindcss/postcss` 사용

## 확장 가능성

추가할 수 있는 기능:

- 인증 시스템 (NextAuth.js, Clerk, Supabase Auth)
- 데이터베이스 (Prisma, Drizzle ORM)
- 상태 관리 (Zustand, Jotai, React Query)
- 폼 처리 (React Hook Form + Zod)
- 애니메이션 (Framer Motion)
- 테스팅 (Vitest, Playwright)

## 참고 자료

### 공식 문서
- [Next.js 공식 문서](https://nextjs.org/docs)
- [TailwindCSS v4 문서](https://tailwindcss.com/docs)
- [shadcn/ui 문서](https://ui.shadcn.com)
- [next-themes GitHub](https://github.com/pacocoursey/next-themes)

### 커뮤니티
- [Next.js GitHub](https://github.com/vercel/next.js)
- [TailwindCSS v4 Discussion](https://github.com/tailwindlabs/tailwindcss/discussions)
- [shadcn/ui GitHub](https://github.com/shadcn-ui/ui)

## 라이선스

MIT

---

**Made with ❤️ using Next.js 15, TailwindCSS v4, and shadcn/ui**
