---
title: "한 번 묶고 조직에서 관리하기: Ignite 2026 Copilot 플러그인 가이드"
date: 2026-11-17T00:00:00 KST
categories:
  - Copilot
tags:
  - Plugins
  - Skills
  - Ignite2026
  - Governance
excerpt: "Copilot 플러그인은 스킬·도구·에이전트를 조합해 배포하는 패키지입니다. 공개 Plugin Catalog와 조직 레지스트리의 차이, 사용자 탐색 변화, 개발·거버넌스 학습 세션을 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 한 번 묶고 조직에서 관리하기: Ignite 2026 Copilot 플러그인 가이드

업무에 쓸 AI 기능이 늘수록 사용자는 무엇을 찾아야 할지, IT는 무엇을 승인했는지 파악하기 어려워집니다. Copilot 플러그인은 관련 역량을 하나의 제공 단위로 묶는 방법입니다.

원문은 Ignite 2026의 플러그인 경험과 세션을 안내합니다. 행사는 11월 17~20일 미국 샌프란시스코와 온라인에서 열리는 일정으로 소개됐으며, 이 글에서는 이후 참고할 개발·관리 학습 주제로 정리합니다.

---

## 플러그인 안에는 무엇이 들어가나요?

| 구성요소 | 역할 |
|---|---|
| Skills | 일관된 작업 수행을 위한 재사용 지침 |
| Tools | 명확한 입출력·권한을 가진 정보 조회·실행 작업. 커넥터 포함 |
| Agents | 목표를 향해 추론하고 스킬·도구를 조합해 수행 |

플러그인은 이 요소를 필요한 조합으로 묶습니다. 세 가지를 모두 포함해야 한다거나 도구를 설치하면 새 데이터 권한이 자동 부여된다는 뜻은 아닙니다.

![Copilot에서 플러그인을 발견하는 사용자 경험](/mwkorea/assets/images/2026-11-17-CopilotPluginsIgnite2026/image1.png)

## 공개 Catalog와 조직 registry의 차이

9월 소개된 plugin registry는 게시·발견·거버넌스를 연결하는 기반입니다. 새 Copilot Home에서 Chat과 Cowork가 가까워지며 탐색 메뉴에서도 플러그인이 더 잘 보이게 됩니다. 원문은 이 탐색 변경을 위해 IT가 별도 백엔드 변경을 할 필요는 없다고 설명합니다.

공개 **Plugin Catalog**는 생태계에 무엇이 있는지 찾는 출발점입니다. 원문은 11월 17일 공개를 안내하며 [aka.ms/plugins](https://aka.ms/plugins)를 제공합니다. 공개 카탈로그에 있다는 것과 회사에서 사용이 승인됐다는 것은 다릅니다.

![Copilot 플러그인 카탈로그 안내](/mwkorea/assets/images/2026-11-17-CopilotPluginsIgnite2026/image2.png)

## 개발자·관리자별로 볼 세션

| 관심 분야 | 원문 세션 |
|---|---|
| 공통 게시·승인·발견·거버넌스 | BRK221, BRK237 |
| 기업 데이터와 커넥터 | BRK220, LAB654 |
| 법률·재무·HR 등 직무별 경험 | BRK222, BRK223 |
| 스킬 작성·공유 | THR851, LTG1181 |
| Cowork의 스킬·플러그인·자동화 실습 | LAB652 |
| Work IQ Dev Tools로 빌드·검증·게시 | LTG1220 |

일정과 세션 링크는 [원문 가이드](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/plugins-at-microsoft-ignite-2026/4569951) 또는 [공식 세션 카탈로그](https://ignite.microsoft.com/en-US/sessions)에서 확인할 수 있습니다. 원문은 대부분 세션을 녹화·주문형 제공할 예정이라고 설명하지만, 모든 세션의 실제 영상 URL이 공개됐다고 단정하지는 않습니다.

## 조직 도입 체크포인트

기존 카탈로그에서 필요한 역량을 찾은 뒤, 조직 고유의 지침만 스킬로 만들고 필요한 최소 도구를 묶는 방식이 좋습니다. 유지보수 담당자, 인증 범위, 승인 절차, 평가와 업데이트 기준을 패키지 배포와 함께 정하세요.

플러그인은 단순 설치 목록이 아니라 **조직이 신뢰할 수 있는 역량을 재사용하게 하는 단위**입니다. 관리 방법은 [플러그인·스킬·MCP 서버 관리 문서](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-plugins-skills-mcp-servers?view=o365-worldwide)를 참고하세요.

> 출처: [Plugins at Microsoft Ignite 2026](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/plugins-at-microsoft-ignite-2026/ba-p/4569951) — Microsoft Copilot Blog. 자세한 내용은 원문 참조.
