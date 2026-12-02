# ModernWork Korea · 주간 코파일럿 웹진 & 팀 포털

한국마이크로소프트 Modern Work 전문가 팀이 운영하는 **주간 코파일럿 웹진 & 팀 포털** (`https://microsoft.github.io/mwkorea/`) 저장소입니다.  
Astro 정적 사이트 생성기 + GitHub Actions → GitHub Pages로 자동 빌드 및 배포됩니다.

---

## 1. 글 작성 방법 (기존 방식 그대로 유지)

* `_posts/` 아래 기존처럼 마크다운(`.md`) 파일을 작성하고 `master` 브랜치에 push/PR 머지하면 **GitHub Actions가 자동으로 빌드·배포**합니다.
* 이미지는 `assets/images/...`에 저장합니다.
* 글의 `date` 값을 기준으로 **주간 코파일럿(ISO 주차, 월~일)**이 자동 편성됩니다.

### 선택 프론트매터 옵션 (주간 매거진 큐레이션)
기본적으로 해당 주차의 대표 글과 핵심 픽은 자동 선정되지만, 특정 글을 고정하고 싶을 때 아래 옵션을 추가할 수 있습니다.

```yaml
featured: true   # 해당 주의 커버 스토리(대표 기사)로 우선 배치
pick: true       # 해당 주의 핵심 픽(Editor's Picks)으로 우선 배치
```

---

## 2. 팀원 블로그 · 사이트 포털 링크 추가

HTML 코드를 수정하지 않고 [`_data/portal.yml`](./_data/portal.yml) 파일에 항목을 추가하면 메인 화면과 `/portal/` 페이지에 자동으로 카드로 표시됩니다.

```yaml
- name: 팀원 사이트 이름
  badge: 기술 블로그
  tone: cobalt # cobalt | indigo | teal | rose | violet | emerald | slate
  icon: ✍️
  owner: 작성자 이름
  description: 한 줄 소개
  url: https://example.com
```

---

## 3. 필진 정보 관리

[`_data/authors.yml`](./_data/authors.yml)에서 필진 이름, 직함, 아바타 이미지, 외부 링크를 관리합니다.

---

## 4. 로컬 미리보기 실행

Node.js 22.23.4 이상, npm 9.6.5 이상 환경에서:

```bash
npm ci
npm run dev
```

브라우저에서 `http://localhost:4321/mwkorea/` 를 열면 실시간으로 확인할 수 있습니다.
