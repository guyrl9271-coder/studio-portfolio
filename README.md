# Studio Portfolio (Astro)

독립 크리에이티브 스튜디오 포트폴리오 웹사이트 템플릿입니다.

## 시작하기

```bash
npm install
npm run dev
```

## GitHub Pages 배포

1. GitHub 저장소 `Settings → Pages`에서 **Source**를 **GitHub Actions**로 선택합니다.
2. `astro.config.mjs`의 `site`와 `base` 값을 실제 저장소에 맞게 수정합니다.
   - `username.github.io` 저장소인 경우: `base: '/'`
   - 일반 저장소인 경우: `base: '/저장소이름'`
3. `main` 브랜치에 push하면 자동으로 빌드 및 배포됩니다.

## 콘텐츠 수정

- 스튜디오 정보 / 이메일 / 문의 폼 링크: `src/data/site.ts`
- 포트폴리오 프로젝트 목록: `src/data/projects.ts`
- 제공 서비스 목록: `src/data/services.ts`
- 이미지 파일: `public/images/` 하위에 넣은 뒤 `projects.ts`의 `image` 경로를 연결하세요.
