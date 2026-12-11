---
title: "Moody’s·LSEG·FactSet과 사내 문맥을 함께: Copilot의 금융 리서치 활용"
date: 2026-11-11T00:00:00 KST
categories:
  - Copilot
tags:
  - Finance
  - CopilotConnectors
  - WorkIQ
  - FactSet
  - LSEG
excerpt: "금융 데이터 커넥터와 Work IQ를 결합하면 신용 메모·실적 비교·고객 브리핑을 근거 중심으로 준비할 수 있습니다. 원문 데모와 함께 제공자 사용권, 연합형 연결, 전문가 검토·관리자 통제를 설명합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Moody’s·LSEG·FactSet과 사내 문맥을 함께: Copilot의 금융 리서치 활용

고객 리뷰를 준비할 때 최신 시장 데이터만으로는 부족합니다. 내부 투자 가정, 고객이 보낸 메일, 과거 분석과 지금의 금융 증거를 함께 봐야 합니다.

Copilot 커넥터는 전문 금융 데이터와 연구를 Work IQ의 조직 문맥에 연결합니다. 원문의 시나리오는 **설명용 예시이며 고객 사례나 측정된 생산성 성과가 아닙니다.**

---

## 세 가지 데모로 보는 업무 흐름

**Moody’s: 신용·리스크 브리핑.** Outlook 대화에 흩어진 대상 기업과 조사 요구를 신용 정보와 합쳐 출처가 있는 Word 메모를 준비합니다.

<div style="position: relative; width: 100%; height: 0; padding-bottom: 56.34%; overflow: hidden;"><iframe src="https://medius.microsoft.com/Embed/video-nc/d3cde7c9-3b99-4d3c-8772-b5c97e9f0b99?r=636980598258" title="Moody’s 금융 리서치 데모" allowfullscreen allow="fullscreen; picture-in-picture" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" sandbox="allow-scripts allow-same-origin allow-forms"></iframe></div>

**LSEG: 시장 예상과 내부 추정 비교.** Excel에서 시장 컨센서스와 회사의 자체 추정치를 비교하고 차이를 계산해 어떤 가정을 다시 검토할지 살핍니다.

<div style="position: relative; width: 100%; height: 0; padding-bottom: 56.34%; overflow: hidden;"><iframe src="https://medius.microsoft.com/Embed/video-nc/2dae313c-f9e1-4778-8c53-ad233755047b?r=620216136517" title="LSEG 재무 데이터 분석 데모" allowfullscreen allow="fullscreen; picture-in-picture" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" sandbox="allow-scripts allow-same-origin allow-forms"></iframe></div>

**FactSet: 성장 기업 조사.** Cowork에서 기업 선별과 자금 조달 필요성을 조사하고 Excel 후보 목록과 PowerPoint 브리핑을 병렬로 준비합니다.

<div style="position: relative; width: 100%; height: 0; padding-bottom: 56.34%; overflow: hidden;"><iframe src="https://medius.microsoft.com/Embed/video-nc/b3688f61-2e30-4175-8f7d-65c054889a79?r=912753957071" title="FactSet 투자은행 업무 데모" allowfullscreen allow="fullscreen; picture-in-picture" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" sandbox="allow-scripts allow-same-origin allow-forms"></iframe></div>

## 결과물의 기준까지 프롬프트에 포함하세요

원문의 예시를 한국 업무에 맞게 응용하면 다음처럼 요청할 수 있습니다. 아래는 설명용 요청이며 실제 데이터를 확인해 작성한 분석 결과가 아닙니다.

> LSEG에서 대상 기업의 지역별 매출을 가져와 통화·단위를 표시한 Excel 표를 만들어 줘. 비중은 수식으로 계산하고 출처와 기준 회계연도, 누락 데이터를 명시해 줘.

> Moody’s 신용 정보를 바탕으로 대상 기업과 비교기업의 등급·전망·핵심 재무 지표를 정리해 줘. 각 회사의 보고 기간과 결산일을 구분하고 검토해야 할 가정을 표시해 줘.

원문은 M&A 거래 조사, 포트폴리오 리뷰, EPS 컨센서스 비교도 제시합니다. 숫자와 기간, 단위, 출처를 검토 가능한 형태로 요구하는 것이 공통점입니다.

![금융 서비스 커넥터 활용 안내](/mwkorea/assets/images/2026-11-11-CopilotConnectedFinancialIntelligence/image4.png)

## 연결은 제공자 사용권을 늘려 주지 않습니다

사용자는 자신의 금융 데이터 제공자 계정으로 인증하며 그 계정의 권한만 사용할 수 있습니다. Copilot에 소스를 연결했다고 추가 구독 데이터 접근권이 생기지는 않습니다.

연합형 커넥터는 외부 데이터를 Microsoft 365에 색인하지 않고 원본에서 직접 조회합니다. 그러나 **색인하지 않는다는 사실이 결과물의 사용·공유·보존 의무까지 없애는 것은 아닙니다.** 제공자 약관과 조직 정책이 계속 적용됩니다.

![제공자 권한과 관리자 통제를 고려한 활용](/mwkorea/assets/images/2026-11-11-CopilotConnectedFinancialIntelligence/image9.png)

관리자는 연합형 커넥터를 켜거나 끄고 Entra ID 그룹으로 대상을 제한할 수 있습니다. 계산·가정·결론의 검토와 고객 조언에 대한 책임은 금융 전문가에게 남습니다.

## 시작 절차

1. 조직의 커넥터·플러그인 허용, 필요한 Copilot 라이선스와 제공자 계정 권한을 확인합니다.
2. Chat·Cowork에서는 **Home > Agents & Plugins**에서 해당 탭과 제공자를 선택해 로그인합니다.
3. Excel에서는 Copilot을 열고 **+ > Choose plugins**에서 제공자를 연결합니다.
4. 출처·날짜·수식·누락값을 검토한 뒤 승인된 범위에서 결과물을 공유합니다.

![금융 소스 연결을 시작하는 안내](/mwkorea/assets/images/2026-11-11-CopilotConnectedFinancialIntelligence/image10.png)

커넥터와 기능은 계정과 Copilot 경험에 따라 다릅니다. [연합형 커넥터 관리 문서](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/manage-federated-connectors)와 실제 계약 조건을 함께 확인하세요.

> 출처: [Use connected financial intelligence with Copilot in real financial workflows](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/use-connected-financial-intelligence-with-copilot-in-real/ba-p/4571099) — Microsoft Copilot Blog. 자세한 내용은 원문 참조.
