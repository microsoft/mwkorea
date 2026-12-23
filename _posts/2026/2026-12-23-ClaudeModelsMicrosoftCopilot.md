---
title: "Microsoft Copilot에 Claude Opus 5.6과 Sonnet 5.6이 추가됩니다"
date: 2026-12-23T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - Claude
  - Anthropic
  - WorkIQ
  - Governance
excerpt: "Microsoft Copilot에서 Anthropic의 Claude Opus 5.6과 Sonnet 5.6 배포가 시작됐습니다. 제공 범위와 Work IQ 활용, 관리자 제어 및 모델별 데이터 보존 조건을 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Microsoft Copilot에 Claude Opus 5.6과 Sonnet 5.6이 추가됩니다

업무에 따라 필요한 AI 모델이 다를 수 있습니다. Microsoft는 Copilot의 모델 선택지에 Anthropic의 **Claude Opus 5.6과 Claude Sonnet 5.6**을 추가하고 적격 사용자에게 배포를 시작한다고 발표했습니다.

원문은 Copilot Cowork, Copilot Studio, Copilot Chat, Word, Excel, PowerPoint를 제공 대상으로 안내합니다. 지역과 조직에 따라 이용 가능 여부가 다를 수 있으므로, 조직 관리자의 설정과 실제 배포 상태를 함께 확인해야 합니다.

---

## 모델 선택과 업무 맥락

![Copilot 모델 선택 화면에 표시된 Claude Sonnet 5.6과 Opus 5.6](/mwkorea/assets/images/2026-12-23-ClaudeModelsMicrosoftCopilot/image1.png)

두 모델은 예산 계획이나 월말 결산 보고서 준비처럼 이미 업무가 이루어지는 Copilot 환경에서 사용할 수 있도록 순차 배포됩니다. Microsoft는 Work IQ가 파일, 회의, 채팅 및 비즈니스 데이터를 모델과 연결해 프롬프트뿐 아니라 업무 맥락을 반영하는 응답을 지원한다고 설명합니다.

화면과 사용 가능 모델은 조직 설정과 배포 상황에 따라 달라질 수 있습니다. 원문은 모든 사용자에게 즉시 동일한 모델 선택권이나 특정 라이선스 포함 여부를 보장하지 않습니다.

## 모델별 데이터 보존 조건을 구분하세요

원문 발표 시점의 조건은 다음과 같습니다.

| 모델 | 원문의 데이터 처리 안내 |
|---|---|
| Claude Sonnet 5.6 | Anthropic이 Microsoft의 하위 처리자로 참여하며 Anthropic은 데이터를 보존하지 않습니다. Microsoft 제품 약관과 데이터 보호 추가 약정(DPA)이 적용됩니다. |
| Claude Opus 5.6 | 적격 조직에는 Anthropic이 Microsoft의 하위 처리자로 참여하는 방식으로 제공됩니다. 그 외 조직은 Opus 5.6을 사용하려면 데이터 보존을 명시적으로 허용해야 합니다. |

데이터 보존은 모든 고객에게 기본적으로 꺼져 있다고 원문은 설명합니다. 따라서 Opus를 켜기 위해 동의가 필요한 조직이라면 단순히 모델을 활성화하기 전에 데이터 보존 조건을 보안·개인정보 담당자와 검토해야 합니다. 최신 조건은 [Anthropic 모델 액세스 제어 문서](https://learn.microsoft.com/en-us/microsoft-365/copilot/connect-to-ai-subprocessor)와 [데이터 보존 사용 동의 안내](https://learn.microsoft.com/en-us/copilot/implement/connect-to-ai-subprocessor#opt-in-to-allow-use-of-anthropic-models-with-data-retention)를 확인하세요.

## 관리자가 시작하기 전에

Microsoft는 제공 모델에 대해 안전성 테스트와 Responsible AI 요구사항 검토를 수행하며, IT 관리자가 조직에서 사용할 모델을 제어할 수 있다고 밝힙니다. 도입 담당자는 먼저 조직의 자격과 지역별 제공 여부, 관리 센터의 모델 액세스 설정, 데이터 처리 조건을 확인하세요.

발표 이후의 배포 상황은 [Microsoft 365 로드맵](https://www.microsoft.com/microsoft-365/roadmap)과 [Copilot 릴리스 정보](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes?tabs=all)에서 확인할 수 있습니다.

> 출처: [Available today: Anthropic's Claude Opus 5.6 and Claude Sonnet 5.6 in Microsoft Copilot](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/available-today-anthropic-s-claude-opus-5-6-and-claude-sonnet-5/ba-p/4584239). 자세한 내용은 원문 참조.
