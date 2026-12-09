---
title: "Researcher 보고서, 별도 창 대신 대화에서 읽고 같은 메뉴로 내보냅니다"
date: 2026-12-09T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - Researcher
  - Research
  - Reports
  - Export
excerpt: "Microsoft 365 Copilot의 Researcher가 보고서를 별도 뷰어가 아닌 대화 안에서 보여 주도록 바뀝니다. 기존 Convert to는 More options의 Export to 메뉴로 대체됩니다. 웹·데스크톱 사용자가 알아둘 변경점과 모바일 제외 범위, 사내 교육 자료 수정 포인트를 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Researcher 보고서, 별도 창 대신 대화에서 읽고 같은 메뉴로 내보냅니다

Researcher가 조사한 내용을 읽고 팀에 전달할 때, 보고서를 어디서 열고 어떤 버튼으로 파일을 만들었는지 기억하는 것도 작은 업무였습니다. Microsoft는 이 과정을 Copilot의 일반 대화 흐름과 맞추는 업데이트를 안내했습니다.

이번 변화는 **Researcher의 조사 기능 종료가 아니라 읽기·내보내기 인터페이스의 변경**입니다. 별도 보고서 뷰어와 보고서 아래의 **Convert to** 옵션은 사라지고, 대화 안에서 전체 보고서를 읽으며 공통 메뉴로 내보내게 됩니다. 이 글은 2026년 12월 8일 공지 MC1584662 기준입니다.

---

## 보고서 전체를 Copilot 대화 안에서 읽습니다

앞으로 웹과 데스크톱에서는 별도 보고서 뷰어를 열지 않고 **Copilot 대화 안에서 전체 보고서를 스크롤하며 읽는 방식**이 됩니다. 이에 따라 기존 뷰어 전용 탐색·읽기 컨트롤도 더 이상 제공되지 않습니다.

![Copilot 대화 안에서 전체 Researcher 보고서를 읽는 화면](/mwkorea/assets/images/2026-12-09-ResearcherReportsReadAndExport/image1.png)

새로 생성한 보고서만의 변화도 아닙니다. **이전 Researcher 대화를 다시 열었을 때도 전체 보고서가 대화 안에 표시**됩니다. “예전 대화의 보고서가 다른 위치에서 열린다”는 문의에 대응할 수 있도록 사내 지원팀에도 알려 두면 좋습니다.

## Convert to 대신 More options에서 내보냅니다

기존에는 보고서 아래의 **Convert to**를 이용했다면, 업데이트 후에는 다음 경로를 사용합니다.

1. 보고서 응답의 **More options (…)**를 선택합니다.
2. **Export to**를 선택합니다.
3. 메뉴에 제공되는 형식 중 필요한 것을 선택합니다.

![Researcher 보고서의 More options에서 Export to를 선택하는 화면](/mwkorea/assets/images/2026-12-09-ResearcherReportsReadAndExport/image2.png)

원문은 “사용 가능한 형식을 선택한다”고 설명하며 지원 파일 형식 전체를 확정적으로 열거하지 않습니다. 따라서 모든 테넌트에서 특정 형식이 반드시 제공된다고 안내하기보다 **실제 메뉴에 표시되는 형식**을 기준으로 교육하는 것이 정확합니다.

## 프롬프트로 파일 생성을 요청할 수도 있습니다

사용자는 처음 조사 요청을 할 때 또는 보고서를 받은 뒤 후속 요청으로 **보고서에 기반한 새 파일 생성과 원하는 형식**을 지정할 수 있습니다.

예를 들어 “이 보고서를 경영진 검토용 파일로 만들어 줘. 우리 팀에서 사용하는 형식으로 정리해 줘”처럼 산출물 목적을 덧붙일 수 있습니다. 이는 활용 예시이며, 프롬프트에 쓴 모든 형식의 생성이 보장된다는 의미는 아닙니다.

중요한 점은 **Researcher의 핵심 조사와 보고서 생성 능력은 계속 제공**된다는 사실입니다. 별도 뷰어나 Convert to 버튼이 없어지는 것을 에이전트 자체의 폐지와 혼동하지 않아야 합니다.

## 누가 영향을 받고 언제 바뀌나요?

| 구분 | 공지 내용 |
|---|---|
| 대상 | Microsoft 365 Copilot 라이선스를 보유하고 웹·데스크톱에서 Researcher를 사용하는 사용자 |
| 영향 없는 플랫폼 | iOS·Android용 Microsoft 365 Copilot 모바일 앱 |
| 배포 단계 | General Availability |
| 대상 환경 | Worldwide, GCC, GCC High |
| 일정 | 2026년 12월 중순 시작, 12월 하순 완료 예상 |

같은 조직 안에서도 사용자가 업데이트를 받는 시점은 다를 수 있습니다.

관리자 설정 변경은 필요하지 않으며, 새 관리자 설정도 도입되지 않습니다. **테넌트의 별도 옵트인 없이 서비스 업데이트의 일부로 기본 적용**될 예정입니다.

## 사내 교육 자료는 이 부분을 고치세요

이번 변경은 [기존 Researcher 경험 개편 공지 MC1476269](https://mc.merill.net/message/MC1476269)에 이어지는 업데이트입니다. 정기적으로 보고서를 읽거나 내보내는 사용자에게 우선 안내하는 것이 좋습니다.

사내 가이드에서 “보고서 뷰어를 연다”, “뷰어 전용 탐색을 사용한다”, “Convert to를 누른다”는 설명과 캡처를 찾아 새 흐름으로 바꾸세요. 모바일 앱까지 동일하게 바뀐다고 안내하지 않는 것도 중요합니다.

## 마무리

Researcher는 계속 조사하고 보고서를 만듭니다. 달라지는 것은 **대화에서 바로 읽고, 공통 메뉴에서 내보내거나 파일 생성을 요청하는 사용 경로**입니다. 기능이 사라졌다는 혼란을 줄이려면 배포 기간에 맞춰 자주 쓰는 사내 매뉴얼부터 업데이트해 두세요.

> **출처**: [MC1584662 — Microsoft 365 Copilot: Updates to reading and exporting Researcher reports](https://mc.merill.net/message/MC1584662). 일정 확인: [Microsoft 365 Roadmap](https://www.microsoft.com/microsoft-365/roadmap) — 해당 공개 공지에는 개별 Roadmap ID가 명시되어 있지 않습니다. **실제 출시 일정·기능은 변경될 수 있습니다.**
