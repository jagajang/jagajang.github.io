# jagajang 블로그

Node.js 22.19 이상인 22.x 버전을 사용합니다. `blog/`에서 `npm ci`를 실행해 의존성을 설치하고, `npm run dev`로 로컬에서 확인합니다. `npm run build`는 `dist/`에 정적 페이지를 생성합니다.

새 글은 `src/content/posts/`에 Markdown 파일로 추가합니다. 파일 이름이 글 URL에 사용되고, 메타데이터에는 `title`과 `pubDate`가 필요합니다. `description`과 `tags`는 선택 항목이며 `draft: true`를 지정하면 발행에서 제외됩니다. 이미지 파일은 글 옆에 저장하고 Markdown 상대 경로로 참조할 수 있습니다.

GitHub 저장소의 Settings → Pages에서 Source를 **GitHub Actions**로 설정합니다. 이후 `master`에 블로그 파일을 푸시하면 배포 워크플로가 실행됩니다.
