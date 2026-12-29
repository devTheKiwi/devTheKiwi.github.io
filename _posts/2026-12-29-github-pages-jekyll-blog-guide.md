---
layout: post
title: "GitHub Pages로 개발·AI 블로그 무료로 열기 — Jekyll·SEO·애드센스 준비까지 한 번에"
description: "GitHub Pages와 Jekyll로 무료 정적 블로그를 만들고, 검색 노출에 필요한 title·description·canonical·sitemap·robots·RSS와 Google AdSense·Search Console에 필요한 설정 자리를 잡는 방법을 정리했습니다. 레포 생성부터 첫 글 발행까지 순서대로 따라 할 수 있습니다."
date: 2026-12-29 08:00:00 +0900
categories: [automation]
tags: [GitHub Pages, Jekyll, SEO, Google AdSense, 블로그 자동화]
permalink: /posts/github-pages-jekyll-blog-guide/
---
> **먼저 결론** — GitHub Pages는 공개 레포에 마크다운 글을 푸시하면 자동으로 정적 사이트를 빌드해 주는 무료 호스팅입니다. 서버 관리가 필요 없고, HTTPS와 커스텀 도메인을 기본으로 지원합니다. 이 글에서는 레포 이름을 정하는 것부터 시작해서, 검색 노출(SEO)용 파일 3종(sitemap·robots·RSS)과 나중에 Google AdSense·Search Console을 붙일 자리까지 한 번에 세팅합니다.

이 블로그(`devTheKiwi.log`)도 이 구조로 운영됩니다. 글은 `_posts/` 폴더에 마크다운 파일 하나를 추가하고 푸시하는 것이 전부입니다.

## 1. GitHub Pages, 이 블로그에 맞는 이유와 한계

**장점**

- **무료** — 공개 레포면 비용이 0원입니다. (GitHub Docs 기준: GitHub Free 플랜에서는 공개 레포에서만 GitHub Pages 사용 가능)
- **자동 빌드** — Jekyll이 마크다운과 템플릿을 HTML로 빌드합니다. 글을 푸시하면 몇 분 안에 다시 배포됩니다.
- **HTTPS 기본 제공, 커스텀 도메인 연결 가능**
- **서버·DB 관리 없음** — 정적 파일만 제공하므로 보안 패치·서버 운영 부담이 거의 없습니다.

**공식 문서에 명시된 사용 한도** ([GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), 2026년 12월 기준)

| 항목 | 한도 |
| --- | --- |
| 계정당 사용자/조직 사이트 수 | 1개 |
| 공개되는 사이트 크기 | 최대 1 GB |
| 대역폭 | 월 100 GB (소프트 한도) |
| 빌드 횟수 | 시간당 10회 (소프트 한도, 브랜치 배포 기준) |
| 배포 타임아웃 | 10분 |

**알아 둘 한계**

- **정적 사이트만 가능합니다.** PHP·DB·서버 사이드 로그인 같은 기능은 돌릴 수 없습니다. (댓글·검색이 필요하면 외부 서비스를 붙여야 합니다.)
- GitHub Pages 이용 한도 문서에는 "온라인 비즈니스·전자상거래·SaaS를 위한 무료 웹호스팅 용도가 아니다"라는 문구가 있습니다. 정보 블로그와 광고 수익화는 일반적으로 문제가 되지 않지만, 상거래 기능이 붙는다면 다른 호스팅을 검토하는 게 안전합니다.
- 빌드는 **시간당 10회** 소프트 한도가 있습니다. 글을 여러 개 한꺼번에 푸시하면 빌드가 1회로 묶이니, 글은 모았다가 한 번에 커밋하는 편이 효율적입니다.

## 2. 레포 만들기 + GitHub Pages 켜기

1. https://github.com/new 에서 새 레포지토리를 만듭니다.
   - Repository name: **`<본인 GitHub 아이디>.github.io`** (예: `devTheKiwi.github.io`)
   - 공개 범위: **Public**
   - README·.gitignore·license는 추가하지 않아도 됩니다. (빈 레포로 시작)
   - 이 이름으로 만들면 주소가 `https://<아이디>.github.io/`인 **사용자 사이트**가 됩니다. (계정당 1개)
2. 레포의 **Settings → Pages** 로 이동합니다.
3. **Build and deployment → Source** 를 `Deploy from a branch` 로 선택하고, **Branch** 를 `main` / `/ (root)` 로 저장합니다.
4. 1~2분 뒤 `https://<아이디>.github.io/` 에 접속해 확인합니다.

> **참고** — GitHub 문서는 최근 GitHub Actions 배포를 권장합니다. "Deploy from a branch + Jekyll 자동 빌드"는 지금도 동작하고, 워크플로 파일 없이 마크다운만 푸시하면 자동으로 빌드되는 장점이 있습니다. 빌드 횟수 한도가 부담되거나 빌드 단계를 직접 제어하고 싶다면 Actions 워크플로로 옮기면 됩니다. (Actions 배포에는 시간당 빌드 횟수 한도가 적용되지 않습니다.)

## 3. 블로그 뼈대: Jekyll 폴더 구조

```text
<아이디>.github.io/
├─ _config.yml            # 사이트 제목·주소·광고 슬롯 자리
├─ _data/categories.yml   # 카테고리 이름·설명
├─ _layouts/              # default(공통) · post(글) · page(페이지) · category
├─ _includes/             # head · header · footer · post-card · ad-slot
├─ _posts/                # ★ 마크다운 글은 여기에만 추가
├─ assets/                # CSS · JS · 이미지
├─ index.html             # 홈 (최신 글 목록)
├─ about.md  privacy.md   # 소개 / 개인정보처리방침
├─ categories/  tags/     # 카테고리·태그 모아보기
├─ sitemap.xml  feed.xml  robots.txt
└─ 404.html
```

GitHub Pages의 Jekyll은 **안전 모드(safe)** 로 동작하고 GitHub Pages가 허용한 플러그인만 쓸 수 있습니다. 그래서 sitemap과 RSS는 플러그인 대신 **Liquid 템플릿 몇 줄로 직접** 만드는 편이 의존성이 없고 관리하기 쉽습니다.

`_config.yml`의 핵심 설정은 이 정도면 충분합니다.

```yaml
title: "내 블로그 제목"
description: "사이트 전체를 설명하는 한두 문장"
url: "https://<아이디>.github.io"
baseurl: ""
timezone: Asia/Seoul
permalink: /posts/:title/     # 글 주소: /posts/슬러그/
markdown: kramdown
kramdown:
  input: GFM                  # 표·취소선 등 GitHub 문법 사용
defaults:
  - scope: { path: "", type: "posts" }
    values: { layout: "post" }
```

## 4. 글 쓰는 법 — 마크다운 1개 = 글 1편

`_posts/` 폴더에 `YYYY-MM-DD-슬러그.md` 이름으로 파일을 만들고, 맨 위에 front matter를 붙입니다.

```markdown
---
layout: post
title: "초보자를 위한 Jekyll front matter 정리"
description: "검색 결과에 보여질 1~2문장 요약 (150자 안팎)"
date: 2026-12-29 09:00:00 +0900
categories: [automation]
tags: [Jekyll, GitHub Pages]
permalink: /posts/jekyll-front-matter-guide/
---

본문은 마크다운으로 씁니다. 표, 코드 블록, 인용, 이미지 모두 가능합니다.
```

- **`description`** 은 meta description, SNS 미리보기, 카드 요약에 그대로 쓰입니다. 글마다 서로 다른 문장으로 쓰세요.
- **`date`** 에는 시간대(`+0900`)를 꼭 붙이세요. 안 붙이면 UTC 기준으로 해석되어 날짜가 하루 밀릴 수 있습니다.
- **`categories`** 는 `_data/categories.yml`에 정의한 slug와 맞춰야 카테고리 칩·배지가 제대로 표시됩니다.
- **`permalink`** 로 주소를 직접 정하면 나중에 제목을 고쳐도 URL이 바뀌지 않습니다.
- 커밋하고 푸시하면 Pages가 자동으로 다시 빌드합니다(보통 1~2분). 레포의 **Actions** 탭에서 `pages build and deployment` 성공/실패를 확인하세요.
- 표·코드블록 등 GitHub 문법(GFM)을 쓸 수 있고, 코드블록의 언어 이름은 **소문자**로 써야 색상 강조가 적용됩니다. (예: `python`, `bash`, `yaml`)

> **주의** — 마크다운 본문에 `중괄호 두 개 { {` 나 `{ %` 가 들어가면 Jekyll이 먼저 Liquid 코드로 실행합니다. 코드 예시를 보여 줄 때는 `{ % raw % }` 와 `{ % endraw % }` 로 감싸세요.

## 5. SEO 기본기 — 이 7가지만 세팅하면 끝

검색에 잘 노출되기 위한 기술적 기본은 사실 정해져 있습니다.

1. **페이지마다 고유한 `<title>`과 `<meta name="description">`** — 글마다 다르게.
2. **`<link rel="canonical">`** — 대표 주소 하나만 색인되게 합니다.
3. **Open Graph / Twitter 카드** — 카카오톡·SNS에 공유할 때 제목·설명·이미지가 예쁘게 보입니다.
4. **`sitemap.xml`** — 모든 글의 주소 목록. 아래처럼 Liquid로 10줄이면 됩니다.
5. **`robots.txt`** — 크롤링 허용 + 사이트맵 위치.
6. **RSS(`feed.xml`)** — 구독과 재방문 유도에 도움.
7. **구조화 데이터(JSON-LD, BlogPosting)** — 글의 제목·작성일·작성자를 검색엔진에 명시합니다.

`sitemap.xml` 예시입니다. (화면에 Liquid 코드를 그대로 보여 주려면 아래처럼 `raw` 태그로 감쌉니다.)

{% raw %}
```xml
---
layout: null
sitemap: false
---
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
{% for post in site.posts %}
  <url>
    <loc>{{ post.url | absolute_url }}</loc>
    <lastmod>{{ post.date | date_to_xmlschema }}</lastmod>
  </url>
{% endfor %}
</urlset>
```
{% endraw %}

`robots.txt`도 비슷하게 Liquid로 만들 수 있습니다.

{% raw %}
```text
---
layout: null
---
User-agent: *
Allow: /

Sitemap: {{ site.url }}/sitemap.xml
```
{% endraw %}

**검색엔진에 등록하기**

- **Google Search Console** — https://search.google.com/search-console 에서 사이트를 추가합니다. "HTML 태그" 인증 방식을 고르면 `<meta name="google-site-verification" content="...">` 코드가 나옵니다. 이 `content` 값을 `_config.yml`의 `verification.google_site_verification`에 넣고 푸시하면 `<head>`에 자동으로 들어갑니다. 이어서 **Sitemaps** 메뉴에 `sitemap.xml`을 제출합니다.
- **네이버 서치어드바이저** — https://searchadvisor.naver.com 에서 사이트를 등록합니다. 소유확인 값은 `verification.naver_site_verification`에 넣으면 `<meta name="naver-site-verification">`으로 자동 삽입됩니다. 사이트맵도 함께 제출하세요.
- 사이트맵 제출은 **색인을 보장하지 않습니다.** 색인까지는 보통 며칠에서 몇 주가 걸릴 수 있으니, 등록 후에는 글을 꾸준히 쓰면서 기다리는 것이 정석입니다.

## 6. 애드센스: 코드 붙일 자리는 미리 만들어 두고, 심사는 글을 쌓은 뒤에

Google은 **사이트의 HTML 소스에 직접 광고 코드를 넣을 수 있는지**를 소유권 확인의 전제로 삼습니다. GitHub Pages는 파일을 직접 고칠 수 있으므로 이 조건은 충족합니다.

다만 심사는 "코드가 있느냐"만 보지 않습니다. Google 공식 도움말이 꼽는 준비 조건은 다음과 같습니다.

- **독창적이고 충분한 콘텐츠** — 다른 곳에서 볼 수 없는 내 경험·검증·정리가 있어야 합니다.
- **명확한 내비게이션** — 메뉴, 카테고리, 이전/다음 글 이동.
- **필수 페이지** — 소개, 개인정보처리방침, 문의 경로.
- **크롤러 접근 가능** — `robots.txt`로 Google 크롤러나 애드센스 크롤러(`Mediapartners-Google`)를 막지 않아야 합니다.
- **HTTPS** — GitHub Pages는 기본 제공합니다.

**개인정보처리방침에 꼭 들어가야 하는 문구** ([Required content](https://support.google.com/adsense/answer/1348695) 기준)

1. Google을 포함한 제3자 벤더가 쿠키를 사용해 방문자의 이전 방문 기록을 기반으로 광고를 표시한다는 사실
2. Google의 광고 쿠키 사용으로 Google과 파트너가 방문자의 방문 기록을 기반으로 광고를 제공할 수 있다는 사실
3. 사용자가 **Google 광고 설정(Ads Settings)** 에서 맞춤 광고를 해제하거나, **www.aboutads.info** 에서 제3자 벤더의 쿠키 사용을 해제할 수 있다는 안내

이 블로그의 [`/privacy/`](/privacy/) 페이지에 위 내용을 그대로 반영해 두었습니다.

**준비 순서 제안**

1. 글을 충분히 쌓습니다. 공식 최소 편수 기준은 없지만, 경험상 한 자릿수보다는 **두 자릿수 이상의 글이 쌓인 뒤** 신청하는 편이 안전합니다. (심사는 보통 며칠, 길면 2~4주 걸릴 수 있습니다.)
2. Google 애드센스에 본인 명의 Google 계정으로 가입하고 사이트를 추가합니다. 소유 확인은 **광고 코드 / ads.txt / 메타 태그 / Search Console 인증** 중 하나로 이루어집니다.
3. `_config.yml`의 `adsense` 값만 채웁니다.

```yaml
adsense:
  enabled: true
  client_id: "ca-pub-0000000000000000"   # 본인 게시자 ID
  auto_ads: false                        # 자동 광고만 쓸 땐 true
  slot_article_top: "0000000000"         # 글 상단 광고 단위 ID
  slot_article_bottom: "0000000000"      # 글 하단 광고 단위 ID
  slot_list_top: "0000000000"            # 홈 상단 광고 단위 ID
```

4. 사이트 루트에 `ads.txt`를 둡니다. (없어도 신청은 되지만 두는 것을 권장합니다.)

```text
google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0
```

5. **자동 광고 vs 수동 광고**: 자동 광고는 코드 한 줄로 Google이 위치를 알아서 잡아 주고, 수동 광고는 `<ins class="adsbygoogle">` + `(adsbygoogle = window.adsbygoogle || []).push({});` 를 원하는 자리에 넣습니다. 처음에는 자동 광고로 시작해 성과를 보고, 수동 단위를 고르는 편이 관리하기 쉽습니다.
6. 승인 후에도 **대량 생성된 저품질 글**은 Google 검색 스팸 정책과 애드센스 정책에 반할 수 있습니다. 사람이 검토한 1차 자료와 직접 검증한 내용 위주로 쓰세요.

> **github.io 주소로 신청해도 될까?** — 애드센스는 사이트 소유 확인을 위해 코드 삽입·ads.txt·메타 태그를 사용합니다. `https://<아이디>.github.io`는 본인 계정의 사용자 사이트라 루트에 `ads.txt`를 둘 수 있고 코드도 넣을 수 있지만, 어디까지나 **플랫폼 서브도메인**입니다. 승인·정책 리스크를 줄이려면 **커스텀 도메인을 연결한 뒤 신청하는 것을 권장**합니다. (Settings → Pages → Custom domain → DNS에 레코드 설정 → HTTPS 체크. 도메인 비용은 별도)

## 7. 자동 운영을 위한 체크리스트

| 주기 | 할 일 |
| --- | --- |
| 글 발행 시 | 마크다운 1개 추가 → `description`·`date`·`categories`·`permalink` 확인 → 푸시 → Actions 빌드 성공 확인 |
| 매월 | AI 도구 요금·한도·정책 변경을 공식 문서에서 확인해 비교 글의 `updated` 날짜와 내용 갱신 |
| 매월 | Search Console·네이버 서치어드바이저에서 색인 수·오류 확인 |
| 분기 | 애드센스 성과와 광고 위치 점검, 수익화 문구·제휴 표시 점검 |

마지막으로, **한 번 맡겨 둘 규칙**을 정해 두면 운영이 쉬워집니다.

- 글마다 `description`은 서로 다르게, 한 줄로 요약
- 숫자·요금·버전은 **기준일**과 공식 출처 링크를 함께 적기
- 바뀐 글은 새 글을 쓰지 말고 `updated` 날짜를 갱신해 최신화
- 공개 글에 개인정보·회사 내부 정보·비공개 프로젝트 내용은 절대 넣지 않기

## 8. 정리

GitHub Pages + Jekyll 조합은 **"마크다운 파일 하나를 푸시하면 글이 배포되는"** 가장 단순한 블로그 구조입니다. 서버 관리도, 빌드 도구 설치도 필요 없습니다. 처음에 `_config.yml`과 레이아웃, sitemap·robots·RSS, 개인정보처리방침만 잡아 두면 그다음부터는 글만 추가하면 됩니다.

다음 글에서는 이 블로그의 실제 카테고리 구조와, 최신 AI 도구 비교 글을 오래 유지하는 방법을 다뤄 보겠습니다.

**참고 자료**
- [GitHub Pages limits (GitHub Docs)](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [About GitHub Pages and Jekyll (GitHub Docs)](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/about-github-pages-and-jekyll)
- [Eligibility requirements for AdSense (Google AdSense Help)](https://support.google.com/adsense/answer/9724)
- [Required content — privacy policy (Google AdSense Help)](https://support.google.com/adsense/answer/1348695)
- [Make sure your site's pages are ready for AdSense (Google AdSense Help)](https://support.google.com/adsense/answer/7299563)
