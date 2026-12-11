---
title: "Copilot·Cowork 보안, 어디까지 준비됐나: Ignite 2026 거버넌스 업데이트"
date: 2026-12-09T00:00:00 KST
categories:
  - Copilot
tags:
  - Security
  - Governance
  - MicrosoftPurview
  - Agent365
  - SharePoint
excerpt: "Agent 365의 도구 거버넌스와 Copilot 메모리 보존은 GA지만, 새로운 SIT 기반 DLP 일부는 2027년 1월 프리뷰 예정입니다. 기능별 제공 상태와 자동 레이블링·웹 검색·SharePoint 관리 변화를 구분합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Copilot·Cowork 보안, 어디까지 준비됐나: Ignite 2026 거버넌스 업데이트

Copilot이 답변을 넘어 업무를 실행하면 보안팀의 질문도 달라집니다. “누가 어떤 도구를 쓸 수 있나”, “레이블이 없는 민감 자료는 어떻게 막나”, “AI가 기억한 정보는 얼마나 남나”가 함께 검토되어야 합니다.

Microsoft의 Ignite 2026 보안 정리는 **Agent 365, Microsoft Purview, SharePoint Advanced Management**를 연결합니다. 발표된 기능을 모두 현재 GA로 받아들이지 않도록 원문의 상태와 예정 시점을 나눠 보겠습니다.

---

## 도구 통제와 메모리 수명 주기는 GA

Agent 365의 Copilot·Cowork 도구 거버넌스는 **GA**입니다. Microsoft 365 관리 센터에서 플러그인과 스킬을 허용·차단하고 사용자·그룹에 할당하며 조직 전용 플러그인도 관리합니다.

![Agent 365의 Copilot Cowork 도구 거버넌스](/mwkorea/assets/images/2026-12-09-CopilotCoworkSecurityGovernanceIgnite/image1.png)

Purview Data Lifecycle Management의 **Copilot memory 보존·삭제 정책도 GA**입니다. 정해진 기간 보존, 삭제 또는 두 정책의 조합으로 관리합니다. “사용자가 기억을 지운다”와 “규정상 보존 의무를 설정한다”는 운영 관점을 함께 확인해야 합니다.

![Copilot 메모리 보존과 삭제 정책](/mwkorea/assets/images/2026-12-09-CopilotCoworkSecurityGovernanceIgnite/image5.png)

## 자동 레이블링은 처리 규모가 커집니다

자동 레이블링의 테넌트별 일일 SharePoint·OneDrive 파일 처리량은 **10만 → 50만 개**, 시뮬레이션의 일치 항목 규모는 **400만 → 2,000만 개**로 확대됐습니다. 속성 기반 Adaptive scope와 함께 GA로 안내합니다. 라이브러리 기본 레이블은 Public Preview입니다.

기본 제공 Sensitive Information Types(SIT)는 400개 이상 중 많이 사용하는 100개 이상부터 정확도를 개선하며, **2027년 1월 롤아웃 예정**입니다.

![Purview 자동 레이블링 규모 확대](/mwkorea/assets/images/2026-12-09-CopilotCoworkSecurityGovernanceIgnite/image2.png)

## DLP는 현재 기능과 다음 프리뷰를 구분하세요

| 기능 | 원문 상태 |
|---|---|
| 레이블이 있는 파일·메일의 grounding 차단 | GA |
| 민감 정보 유형이 포함된 프롬프트 차단 | GA |
| 민감 프롬프트를 외부 웹 검색으로 보내지 않도록 차단 | GA |
| 외부 발신자 메일 제외 | Public Preview |
| 선택한 SIT와 일치하는 내용을 grounding에서 제외 | 2027년 1월 Public Preview 예정 |
| 프롬프트 첨부 파일·링크의 SIT 검사 | 2027년 1월 Public Preview 예정 |
| DLP 정책 팁에 URL 추가 | 2027년 1월 Public Preview 예정 |

새 grounding 제어는 레이블이 없어도 SIT로 제외할 수 있게 하되, **원본에 대한 사용자의 접근 권한 자체를 변경하지는 않습니다.** 허용된 나머지 문맥은 계속 사용할 수 있습니다.

![SIT 기반 grounding 보호](/mwkorea/assets/images/2026-12-09-CopilotCoworkSecurityGovernanceIgnite/image3.png)

![첨부 파일과 링크로 확장되는 DLP 검사](/mwkorea/assets/images/2026-12-09-CopilotCoworkSecurityGovernanceIgnite/image4.png)

## Compliant web search는 향후 공급 일정입니다

새 웹 검색은 Web IQ의 선별 인덱스를 Microsoft 규정 준수 경계 안에서 실행하는 방식입니다. 원문은 질의 데이터의 경계 밖 로깅·저장 방지, 지역 내 처리, 단방향 오프라인 수집으로 갱신되는 인덱스를 설명합니다. 켜면 웹 grounding은 이 선별 인덱스에서만 가져옵니다.

상용 클라우드는 **2027년 1분기 GA**, GCC·GCC-High는 **2027년 2분기 GA 예정**입니다. 기존 웹 검색과 동일한 기능이 이미 제공된다고 보거나 전체 인터넷 실시간 검색과 같은 범위라고 단정하면 안 됩니다.

## SharePoint 콘텐츠 관리도 함께 준비합니다

SharePoint Admin Agent와 관리자용 Content Governance Hub는 GA입니다. 과다 공유·콘텐츠 수명·저장 공간을 조사하고, 실행 전 모의 적용과 예상 영향을 살피며 승인한 관리자를 추적하는 흐름을 제공합니다.

![SharePoint Admin Agent 관리 경험](/mwkorea/assets/images/2026-12-09-CopilotCoworkSecurityGovernanceIgnite/image6.png)

사이트 소유자용 Hub는 Public Preview입니다. Catalog management의 사용자 지정 SharePoint 속성 지원은 GA이며, 부서·지역·사용자 유형 등의 사이트 묶음에 일괄 조치를 적용할 수 있습니다.

![Content Governance Hub](/mwkorea/assets/images/2026-12-09-CopilotCoworkSecurityGovernanceIgnite/image7.gif)

![SharePoint 카탈로그 기반 사이트 관리](/mwkorea/assets/images/2026-12-09-CopilotCoworkSecurityGovernanceIgnite/image8.png)

## 한국 조직의 도입 순서

우선 현재 GA인 도구 할당·메모리 보존·과다 공유 정비를 기준선으로 삼으세요. 새 DLP와 compliant web search는 예정 상태로 별도 관리하고, 테넌트·클라우드·라이선스와 실제 배포 조건을 확인한 뒤 적용해야 합니다.

AI 기능을 켜는 일과 데이터 준비는 별개가 아닙니다. 분류·레이블·접근 권한·도구 승인·감사 증적을 하나의 운영 체계로 검토하는 것이 이번 발표의 핵심입니다.

> 출처: [Secure and govern Microsoft Copilot and Cowork: Ignite 2026 updates](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/secure-and-govern-microsoft-copilot-and-cowork-ignite-2026/ba-p/4580096) — Microsoft Copilot Blog. 자세한 내용은 원문 참조.
