# devTheKiwi.log

> AI 시대 개발자 생존 노트 — SI 출신 10년차 개발자 **devTheKiwi**가 직접 써 보고 검증한 내용만 정리하는 한국어 블로그입니다.

- 운영 주소: https://devthekiwi.github.io
- 호스팅: GitHub Pages (Jekyll, `main` 브랜치 루트에서 자동 빌드)
- 글쓴이 표기: `devTheKiwi` (실명·회사명·개인정보·비공개 프로젝트 내용은 절대 넣지 않습니다)

---

## 1. 이 블로그의 운영 방향

- **주제**: AI 시대에 개발자로 살아남기 위한 일하는 방식 + AI 워크플로우 + 개발/AI 도구 비교 + 자동화
- **비율**: 에버그린 글 70% : 최신 AI 도구 비교·동향 30%
- **카테고리** (`_data/categories.yml`)

  | slug | 이름 | 내용 |
  | --- | --- | --- |
  | `survival` | 🌱 생존기·커리어 | AI 시대의 일하는 방식, 문제 정의, 책임과 검증, 커리어 |
  | `ai-workflow` | 🧠 AI 워크플로우 | AI 코딩·문서 도구 활용법과 검증 루틴 |
  | `tool-compare` | ⚖️ 도구 비교 | 요금·한도·기능을 같은 기준으로 비교 |
  | `automation` | ⚙️ 자동화·에버그린 | 오래 가는 자동화·배포·운영 노하우 |

- **글쓰기 원칙**: 지어낸 1인칭 경험담 금지 · 수치/요금은 기준일과 공식 출처 링크 · 과장/공포 마케팅 지양 · 광고·제휴는 글에서 미리 밝힘

---

## 2. 새 글 추가하는 방법 (자동 연재용)

### 2-1. 글 파일 만들기

`_posts/` 폴더에 `YYYY-MM-DD-영문-슬러그.md` 파일을 만들고 아래 front matter를 붙입니다.

```markdown
---
layout: post
title: "글 제목"
description: "검색 결과·SNS 미리보기에 쓰이는 1~2문장 요약 (150자 안팎, 글마다 다르게)"
date: 2026-12-30 09:00:00 +0900
categories: [ai-workflow]          # survival | ai-workflow | tool-compare | automation 중 하나
tags: [AI 코딩, 코드 리뷰]
permalink: /posts/영문-슬러그/        # 파일명의 날짜를 뺀 부분과 맞추면 주소가 고정됨
---
본문 (마크다운, GFM 표·코드블록·인용 지원)
```

- **`date`에 `+0900`을 꼭 붙입니다.** (없으면 UTC로 해석되어 날짜가 밀릴 수 있음)
- **미래 날짜 글은 빌드 시점에 발행되지 않습니다.** 예약 발행하려면 해당 날짜 이후에 빌드되도록 둡니다.
- 본문에 Liquid 문법 예시(`{ % ... % }` / `{ { ... } }`)를 코드블록으로 보여 줄 때는 `{ % raw % }` … `{ % endraw % }`로 감쌉니다.
- 내용을 최신화한 글은 새 글 대신 front matter에 `updated: 2027-01-15` 를 추가하고 본문을 고칩니다. (JSON-LD `dateModified`·sitemap `lastmod`에 반영됨)

### 2-2. 푸시 → 자동 배포

```bash
git add _posts/2026-12-30-새-글.md
git commit -m "post: 새 글 제목"
git push origin main
```

- 푸시 후 1~2분 내에 GitHub Pages가 자동으로 다시 빌드합니다.
- 빌드 결과 확인: 레포 **Actions** 탭의 `pages build and deployment`, 또는
  `gh api repos/devTheKiwi/devTheKiwi.github.io/pages/builds/latest --jq '.status, .error.message'`
- 확인 URL: https://devthekiwi.github.io/ , https://devthekiwi.github.io/sitemap.xml , https://devthekiwi.github.io/feed.xml

### 2-3. 자동 연재 시 지킬 것

1. 글 1편 = 마크다운 파일 1개 (다른 파일 수정 불필요)
2. 공개 글에 개인 식별 정보(실명·회사명·직장 내부 용어·이메일·전화번호·거주지·가족 등 사적 정보·비공개 레포 내용) 절대 금지
3. 요금·한도·버전 등 변하는 수치는 기준일과 공식 문서 링크를 함께 기재
4. 한 번에 여러 편을 푸시해도 됨 (빌드는 1회로 묶임, 시간당 10회 소프트 한도)

---

## 3. 사이트 설정 (`_config.yml`)

| 설정 | 설명 |
| --- | --- |
| `title`, `tagline`, `description`, `url` | 사이트 이름·부제·설명·주소 |
| `author.name`, `author.role`, `author.bio`, `author.github` | 글쓴이 표기 (공개용: `devTheKiwi`, SI 출신 10년차 개발자) |
| `permalink: /posts/:title/` | 글 주소 형식 |
| `home_posts` | 홈에 보여 줄 최신 글 개수 |

---

## 4. 수익화 연결 체크리스트 (AdSense · Search Console)

> 계정 가입·본인인증·정산 계좌는 **본인 명의 Google 계정**으로만 할 수 있습니다. 발급된 값만 `_config.yml`에 넣으면 코드가 자동 삽입됩니다.

### 4-1. Google Search Console

1. https://search.google.com/search-console → 속성 추가 → **HTML 태그** 인증
2. `<meta name="google-site-verification" content="여기 값">` 의 **content 값**을 복사
3. `_config.yml` → `verification.google_site_verification: "여기 값"` → 커밋·푸시
4. Search Console → **Sitemaps** → `https://devthekiwi.github.io/sitemap.xml` 제출

### 4-2. 네이버 서치어드바이저

1. https://searchadvisor.naver.com → 사이트 등록 → 소유확인(HTML 태그) 값 복사
2. `_config.yml` → `verification.naver_site_verification: "여기 값"` → 커밋·푸시
3. 사이트맵 `https://devthekiwi.github.io/sitemap.xml` 제출

### 4-3. Google AdSense

1. 글을 충분히 쌓은 뒤(경험상 두 자릿수 이상) https://adsense.google.com 에서 신청
2. 사이트 소유 확인 방법 중 하나: **광고 코드**를 `<head>`에 넣기 (`_config.yml`의 `adsense.enabled: true`, `adsense.client_id: "ca-pub-..."`), 또는 **ads.txt**, 또는 **메타 태그**, 또는 Search Console 인증
3. 사이트 루트에 `ads.txt` 추가 (권장):
   ```text
   google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0
   ```
4. `_config.yml`의 `adsense` 값 채우기:
   ```yaml
   adsense:
     enabled: true
     client_id: "ca-pub-0000000000000000"
     auto_ads: false
     slot_article_top: "광고 단위 ID"
     slot_article_bottom: "광고 단위 ID"
     slot_list_top: "광고 단위 ID"
   ```
   - `auto_ads: true` → 자동 광고(코드 한 줄)만으로 동작
   - 수동 단위는 `_includes/ad-slot.html`이 글 상단·하단, 홈 상단에 삽입합니다.
5. 승인 후에도 **개인정보처리방침**(`/privacy/`)에 Google 제3자 광고 쿠키 고지 문구가 유지되어야 합니다. (현재 반영되어 있음)

### 4-4. (선택) 방문 분석 · 커스텀 도메인

- GA4: `analytics.google_analytics_id: "G-XXXXXXXXXX"` 를 넣으면 gtag 스크립트가 삽입됩니다.
- 커스텀 도메인: 레포 루트에 `CNAME` 파일(도메인만 한 줄)을 추가하고 Settings → Pages → Custom domain 에서 설정. `_config.yml`의 `url`도 새 도메인으로 바꾸세요.
  - 애드센스는 플랫폼 서브도메인(`*.github.io`)보다 **커스텀 도메인**으로 신청하는 편이 안전합니다.

---

## 5. 폴더 구조

```text
_config.yml            사이트·광고·인증 설정
_data/categories.yml   카테고리 정의
_layouts/              default · post · page · category
_includes/             head · header · footer · post-card · category-chips · ad-slot
_posts/                마크다운 글 (연재할 곳)
assets/                css/main.css · js/main.js · img/(og-default.png, favicon.svg)
index.html             홈
about.md               블로그 소개
privacy.md             개인정보처리방침 (AdSense 필수 페이지)
404.html               없는 페이지
categories/            카테고리별 글 모음 (index + slug 4개)
tags/                  태그별 글 모음
sitemap.xml feed.xml robots.txt
```

## 6. 로컬 미리보기 (선택)

Ruby와 Bundler가 있다면:

```bash
bundle install
bundle exec jekyll serve   # http://127.0.0.1:4000
```

레포에 `Gemfile`이 없어도 GitHub Pages에서는 기본 Jekyll로 자동 빌드됩니다.
