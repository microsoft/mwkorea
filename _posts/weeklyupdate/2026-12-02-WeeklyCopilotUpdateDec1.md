---
title: "주간 코파일럿 업데이트 · 12월 1주차: 노트북 종합부터 Work IQ·Ignite 2026까지 5가지 변화"
date: 2026-12-02T09:00:00 KST
categories:
  - weeklyupdate
tags:
  - WeeklyUpdate
  - Microsoft365Copilot
  - OneNote
  - WorkforceInsights
  - WorkIQ
  - CopilotCowork
  - Ignite2026
  - Agent365
excerpt: "2026년 12월 첫째 주 Microsoft 365 Copilot 핵심 변화 5가지를 정리했습니다. OneNote 노트북 전체 추론과 문서화, 출처와 함께 복사 설정, Workforce Insights 조직 맥락 관리, Work IQ·CRM 교차 분석, 그리고 Ignite 2026 새 Copilot 앱과 Agent 365까지 한 번에 살펴봅니다."
cover: true
featured: true
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 주간 코파일럿 업데이트 · 12월 1주차: 노트북 종합부터 Work IQ·Ignite 2026까지 5가지 변화

![What's New in Microsoft 365 Copilot 2026년 12월 1주차 핵심 변화 5가지](/mwkorea/assets/images/2026-12-02-WeeklyCopilotUpdateDec1/01-cover.webp)

이번 주 **AI Business Solutions Community Call(Week of December 1, 2026)** 발표 자료를 중심으로, 브리핑 영상의 핵심 설명까지 더해 현업과 고객 대화에서 바로 활용할 수 있는 Microsoft 365 Copilot 핵심 변화 5가지를 정리했습니다.

단순히 "AI에게 물어보는 단계"를 넘어, **흩어진 내 기록을 문서로 연결하고, 우리 회사의 용어·업무 시스템(CRM·ERP)을 맥락으로 연결하며, 새 Copilot 앱 한 곳에서 위임·제작·자동화와 비용 통제까지 이어 가는 흐름**이 이번 주 업데이트의 중심입니다.

> **읽기 전에 · 출시 단계 안내**  
> 각 기능은 **GA(일반 공급)**, **Public Preview(공개 프리뷰)**, **Frontier(조기 체험 프로그램)**, **로드맵 예정** 등 제공 단계가 다릅니다. 실제 테넌트 반영 시점과 지원 범위는 배포 채널과 라이선스에 따라 달라질 수 있습니다.

---

## 한눈에 보는 이번 주 5가지 업데이트

| # | 주제 | 핵심 변화 | 출시 단계 · 일정 |
|---|---|---|---|
| **01** | **OneNote의 Copilot** | 페이지 하나가 아닌 노트북 전체(필기·주석·첨부 포함)를 종합해 Office 문서로 연결 | Frontier 우선 제공 · GA 2027년 1월 |
| **02** | **출처와 함께 복사** | Copilot 설정에서 답변 복사 시 인용 링크 포함 여부를 직접 켜고 끄기 | GA · 2026년 12월 중순 순차 배포 |
| **03** | **Workforce Insights Agent** | 조직 정의·속성 설명·지표 계산 기준을 입력하고 실제 질문으로 검증 | Frontier · 공개 프리뷰 |
| **04** | **Work IQ · 업무 데이터 확장** | 메일·회의·문서에 Dynamics 365 CRM·ERP·Power Platform 맥락 연결 | Sales 플러그인 GA · Cowork 업무 앱 12월 예정 · ERP 프리뷰 |
| **05** | **Ignite 2026 · M365 Copilot** | 새 Copilot 앱 한 곳에서 묻고·맡기고·만들고·자동화 + 부서 스킬·Agent 365 | 기능별 GA / Frontier 순차 제공 |

---

## 01. OneNote의 Copilot: 흩어진 노트북 전체를 종합해 바로 문서로

회의 메모, 손으로 적어 둔 아이디어, 문서 위 주석, 첨부 파일이 여러 페이지에 흩어져 있으면 결국 사람이 다시 모아서 정리해야 했습니다. 이번 OneNote 업데이트의 핵심은 **Copilot이 페이지 하나가 아니라 노트북 전체를 근거로 답한다**는 점입니다.

![OneNote 오른쪽 Copilot 창에서 노트북 전체를 읽고 구조를 잡아 1페이지 요약 문서를 생성하는 화면](/mwkorea/assets/images/2026-12-02-WeeklyCopilotUpdateDec1/02-onenote-copilot.webp)

### 무엇이 달라지나요?

1. **노트북 전체가 근거** — 일반 텍스트뿐 아니라 **잉크(손) 필기, 주석, 첨부 파일**까지 함께 읽고 여러 노트에 흩어진 내용을 찾아 종합합니다.
2. **읽기 → 구조 잡기 → 문서 생성** — 예를 들어 *"지속가능성 이니셔티브 관련 노트를 모아 1페이지 경영진 요약 문서를 만들어 줘"*라고 요청하면, Copilot이 노트를 읽고(`Reading notes`), 구조를 잡고(`Mapping it out`), 문서를 만드는(`Creating your document`) 과정을 단계별로 보여 줍니다.
3. **Office 문서 연결 & 편집 위임** — 결과물은 **Word, Excel, PowerPoint** 파일로 바로 이어져 노트 맥락 그대로 계속 다듬을 수 있습니다. 또한 **‘편집 허용(Allow editing)’** 모드를 켜면 노트를 정리하고 재구성하는 편집 작업까지 맡길 수 있습니다. 생성·편집된 결과는 반드시 검토한 뒤 공유하세요.

새로 빈 화면에서 글을 쓰는 기능이 아니라, **그동안 쌓아 둔 내 기록을 업무 결과물로 다시 살려 내는 확장**이라는 점이 실무에서 체감되는 변화입니다.

### 제공 일정과 확인 사항

- **출시 일정**: Frontier 프로그램에서 먼저 제공되며, 정식 **GA는 2027년 1월** 예정입니다.
- **지원 플랫폼**: **Windows와 iPad**에서 먼저 제공되고, Mac·iPhone·Android·웹은 이후 순차 제공됩니다.
- **관리자 준비**: 별도 관리자 조치는 필요하지 않으며, 세부 파일 형식과 용량별 지원 범위는 도입 전 확인이 필요합니다.
- **더 자세히 보기**: [OneNote의 Copilot, 필기와 첨부 파일까지 연결해 생각하는 도우미로]({{ '/copilot/OneNoteCopilotReasoning/' | relative_url }})

---

## 02. 출처와 함께 복사: 인용 링크 포함 여부를 직접 고릅니다

작지만 매일 업무에서 바로 체감하는 사용성 개선입니다. 그동안 Copilot 답변을 복사해 메일이나 공지문에 붙여 넣을 때, 문장마다 따라오는 인용 링크를 일일이 지워야 했던 번거로움을 줄여 줍니다.

![Copilot 설정 일반 화면의 출처와 함께 복사 토글 옵션](/mwkorea/assets/images/2026-12-02-WeeklyCopilotUpdateDec1/03-copy-with-sources.webp)

### 설정 방법과 동작 차이

**Copilot › 설정 › 일반** 메뉴에 **‘출처와 함께 복사(Copy with sources)’** 스위치가 추가됩니다. 직접 끄지 않으면 **기본값은 켜짐**입니다.

| 설정 상태 | 복사 시 안내 메시지 | 붙여 넣기 결과 예시 | 추천 상황 |
|---|---|---|---|
| **켜짐 (기본값)** | `출처와 함께 복사됨` | `…총 4일간 개최되었습니다. [partner.mi...rosoft.com]` | 근거와 원문 링크를 남겨야 하는 **보고서·검토 자료** |
| **꺼짐** | `출처 없이 복사됨` | `…총 4일간 개최되었습니다.` | 깔끔한 문장만 필요한 **이메일·사내 공지** |

- **주의할 점**: 출처를 끄고 복사하더라도 **본문 내용은 그대로** 유지됩니다. 외부 공유나 보고 전 민감 정보 여부와 사실 관계 확인은 별도로 챙겨야 합니다.
- **출시 일정**: **GA** 기능으로 **2026년 12월 중순**부터 순차 배포됩니다.
- **더 자세히 보기**: [Copilot 답변 복사, 이제 출처를 함께 가져올지 직접 선택하세요]({{ '/copilot/CopilotCopyWithSources/' | relative_url }})

---

## 03. Workforce Insights Agent: 우리 회사 기준으로 조직 질문에 답하도록 맞추기

조직도에 부서명과 직책이 정리되어 있어도 AI가 우리 회사 구조를 정확히 이해하기는 쉽지 않습니다. 같은 용어나 약어라도 기업마다 뜻이 다르고, 인원수(헤드카운트) 같은 핵심 지표를 집계하는 기준도 다르기 때문입니다.

**Workforce Insights Agent**에는 에이전트 관리자가 **조직의 정의, 속성 설명, 사용 지침, 비즈니스 맥락**을 직접 입력하고 검증할 수 있는 전용 작업 공간이 제공됩니다.

![Workforce Insights Agent가 회사 기본 기준인 정규직 861명과 전체 근로자 유형 합계 962명을 함께 답변하는 예시](/mwkorea/assets/images/2026-12-02-WeeklyCopilotUpdateDec1/04-workforce-insights.webp)

### 우리 회사 기준으로 맞추는 3단계 흐름

1. **속성의 의미 설명**: 직원 유형, 사내 약어, 특정 필드 값이 무엇을 뜻하는지 Copilot 해석 기준을 입력합니다.
2. **회사 기준을 맥락으로 추가**: *“헤드카운트는 정규직(Regular employees) 기준”*처럼 지표 계산 규칙과 사내 용어집을 추가합니다.
3. **실제 질문으로 검증·조정**: *“이 숫자 어떻게 계산했어?”*처럼 실제 질문을 던져 에이전트의 해석 과정을 확인하고, 예상과 다르게 답하면 기준을 진단해 바로 조정합니다.

예를 들어 특정 조직의 헤드카운트를 물으면, 에이전트는 회사 기본 기준대로 **정규직 861명**이라고 우선 답하고, 동시에 벤더(94명)와 미기록(7명)을 포함한 **전체 근로자 유형 합계 962명** 표를 함께 보여 줍니다.

### 권한과 제공 범위

- **설치 및 접근 권한**: 관리자 정책이 허용하면 Copilot 또는 Teams 에이전트 스토어에서 설치할 수 있습니다. 다만 **설치만으로 기존 권한 밖의 데이터를 조회할 수는 없으며**, 기존 조직 권한 모델이 그대로 유지됩니다.
- **출시 단계**: **Frontier 공개 프리뷰**로 제공됩니다.
- **더 자세히 보기**: [우리 회사의 조직 용어를 Copilot이 이해하도록: Workforce Insights 관리자 작업 공간]({{ '/copilot/WorkforceInsightsAdminWorkspace/' | relative_url }})

---

## 04. Work IQ · 업무 데이터 확장: 메일·회의에 CRM·ERP 데이터까지 함께 읽는다

**Work IQ**는 Copilot과 에이전트에 우리 회사의 업무 맥락을 공급하는 인텔리전스 계층입니다. Ignite 2026 발표를 통해 Work IQ의 범위가 이메일·회의·문서를 넘어 **Dynamics 365 CRM·ERP와 Power Platform 데이터**까지 하나의 맥락으로 넓어졌습니다.

![Microsoft 365, Dynamics 365, Power Platform 및 커넥터 데이터를 Work IQ가 Context, Memory, Skills로 연결해 Copilot과 에이전트에 공급하는 구조도](/mwkorea/assets/images/2026-12-02-WeeklyCopilotUpdateDec1/05-work-iq-architecture.webp)

### 핵심 아키텍처와 일정

- **기존 보안·권한 그대로**: CRM과 ERP에 설정된 보안과 접근 권한을 그대로 준수하며, **읽기 권한과 실행 권한을 분리**해 관리합니다.
- **MCP 기반 공통 연결**: Copilot, Cowork, Copilot Studio 에이전트가 모두 **MCP(Model Context Protocol)**를 통해 같은 업무 맥락을 공유합니다.
- **단계별 제공 일정**:
  - **Dynamics 365 Sales 플러그인**: **GA**
  - **Cowork의 업무 앱 연결**: 로드맵상 **2026년 12월 예정**
  - **ERP 연결**: **프리뷰**

### 실전 시나리오: Cowork가 CRM 단계와 실제 고객 접점을 함께 교차 분석

`Cowork › Customize`에서 **Sales 플러그인**을 켜면 **Dynamics 365 Sales MCP 서버**와 **영업 스킬(`d365-sales`)**이 함께 들어옵니다. 사용자는 플러그인 이름을 외울 필요 없이 평소처럼 영업 질문을 하면 Cowork가 알아서 영업 스킬을 호출합니다.

![Cowork Customize 화면에서 Dynamics 365 Sales MCP와 영업 스킬이 포함된 Sales 플러그인 구성 화면](/mwkorea/assets/images/2026-12-02-WeeklyCopilotUpdateDec1/06-cowork-sales-plugin.webp)

예를 들어 **“다음 두 분기 오픈 파이프라인에서 위험한 딜을 찾아 줘”**라고 요청하면, Cowork는 CRM 데이터와 Outlook·Teams·일정의 실제 활동 이력을 함께 교차 분석합니다.

![다음 두 분기 오픈 파이프라인 19.5M 달러 중 Microsoft 365 고객 접점이 없는 15.3M 달러(79%)의 위험 딜을 CRM과 Outlook·Teams·일정 교차 분석으로 식별한 결과](/mwkorea/assets/images/2026-12-02-WeeklyCopilotUpdateDec1/07-cowork-pipeline-risk.webp)

위 예시에서는 전체 오픈 파이프라인 **$19.5M(25건)** 가운데 CRM 단계만 보면 문제없어 보이는 딜이라도, 최근 Microsoft 365 내 고객 소통 접점이 전혀 없는 금액이 **$15.3M(전체의 79%)**에 달한다는 사실을 근거와 함께 짚어 줍니다.

### 도입 전 준비할 것 3가지

| 구분 | 준비 사항 |
|---|---|
| **사용자 라이선스** | Dynamics 365 Sales Enterprise 또는 Premium + Microsoft 365 Copilot |
| **관리자 설정** | Dataverse MCP 및 Sales 플러그인 허용 |
| **CRM이 없는 경우** | `Sales for Cowork`로 업로드한 영업 자료를 분석해 활용 가능 |

- **안전장치 및 과금**: CRM 레코드 수정, 메일 발송, 작업 생성 같은 실행 액션은 **사용자 확인 후 실행**되며, Cowork는 **Copilot Credits 사용량 기반**으로 과금됩니다.
- **더 자세히 보기**: [업무 맥락을 아는 에이전트로: Ignite 2026 Work IQ의 실행과 거버넌스]({{ '/copilot/WorkIQIgniteUpdates/' | relative_url }})

---

## 05. Ignite 2026 · Microsoft 365 Copilot 한눈에 보기

마지막 주제는 Ignite 2026에서 공개된 Microsoft 365 Copilot의 큰 그림입니다. 핵심은 **새 Copilot 앱 한 곳에서 묻고·맡기고·만들고·자동화하는 통합 업무 경험**, 그리고 이를 뒷받침하는 **부서별 스킬과 Agent 365 거버넌스**입니다.

### 새 Copilot 앱 한 곳에서 끝내는 4가지 흐름

1. **묻기 — Chat**: Home에서 Chat과 Cowork가 하나의 입력창으로 통합됩니다. 질문하면 **Auto**가 작업 성격에 맞는 모델과 추론 강도를 자동으로 선택합니다.
2. **맡기기 — Cowork**: 여러 단계가 필요한 복잡한 업무를 위임합니다. Chat에서 복잡한 요청을 입력하면 Cowork 전환을 추천하고, 기존 대화 맥락을 그대로 이어 갑니다.
3. **만들기 — Office in Copilot**: Word·Excel·PowerPoint 문서를 별도 앱으로 오가지 않고 Copilot 앱 안에서 바로 만들고 함께 편집합니다.
4. **자동화 — Autopilot (Frontier 순차 제공)**: 자체 ID, 메모리, 도구를 갖춘 개인 상시 에이전트가 후속 조치와 반복 업무를 지속적으로 처리합니다.

### 함께 발표된 주요 기능과 통제 원칙

- **Today** *(Frontier 비공개 프리뷰)*: 메일·일정·Teams를 살펴 오늘 챙겨야 할 일과 답장 초안을 미리 준비합니다.
- **Workspaces · Pages** *(Frontier)*: 기존 Notebooks가 발전한 협업 공간으로, Pages에서 리포트와 대시보드를 생성합니다.
- **Code · Managed Runtime** *(GA)*: 자연어로 앱과 대시보드를 만들고 조직 테넌트 안에서 호스팅합니다. *(다음 주 주간 업데이트에서 자세히 다룰 예정입니다.)*
- **보안·통제는 그대로**: 생성된 파일은 OneDrive에 저장되고 기존 민감도 레이블을 상속합니다. Autopilot은 자체 **Entra Agent ID**를 가지며 관리자가 지정하고, IT는 언제든 접근 범위를 제한하거나 차단할 수 있습니다.

### 부서별 플러그인·스킬 확장

Copilot과 Cowork에서 바로 활용할 수 있는 업무별 기본 스킬과 주요 업무 앱 연동이 대폭 확대되었습니다.

| 영역 | 기본 스킬 · 플러그인 규모 |
|---|---|
| **영업 (Sales)** | 기본 스킬 **44개** |
| **재무 (Finance)** | 기본 스킬 **30개** |
| **법무 (Legal)** | 기본 스킬 **20개+** |
| **고객 서비스 (Customer Service)** | 기본 스킬 **13개** |
| **Dynamics 365 in Copilot** | Sales · Service · F&O 플러그인, **100+ 스킬** |
| **Salesforce in Copilot** | 새 플러그인, **38+ 영업 스킬** |
| **플러그인 카탈로그** | 통합 레지스트리에서 탐색·배포·관리 |

### Agent 365 · 비용 통제, 비즈니스 가치 측정, 거버넌스

에이전트와 모델이 늘어나면서 IT와 리더가 가장 많이 묻는 질문은 “비용을 어떻게 통제하고, 실제 성과를 어떻게 증명할 것인가”입니다. **Agent 365**는 Microsoft뿐 아니라 타사 에이전트와 모델 사용까지 한 곳에서 관찰하고 통제합니다.

- **Cost Management**: 사용자·에이전트·모델별 AI 지출을 추적하고, 한도와 알림을 설정하며 사용 가능한 모델을 제어합니다.
- **Business Analytics** *(Frontier)*: 단순 토큰 사용량이 아니라 **‘완료된 업무’** 기준으로 AI 투자 가치를 측정합니다. Copilot 라이선스 50개 이상 테넌트부터 시작해 **12월 중순에는 1개 이상 테넌트**로 대상이 확대됩니다.
- **거버넌스 확장**: 타사 AI 플랫폼과 멀티 테넌트 에이전트까지 가시성을 넓히고, MCP·플러그인·스킬 통제와 로컬 에이전트 보안을 강화합니다.
- **과금 구조**: 사용자당 구독에 사용량 기반 소비를 더한 모델이며, Cowork는 팀 단위로 지출 한도를 지정해 예상 밖 비용을 예방할 수 있습니다.

---

## 영상으로 다시 보기: 12월 1주차 주간 코파일럿 업데이트 브리핑

이번 주 업데이트의 전체 흐름과 실제 화면은 **매일매일코파일럿** 채널의 10분 요약 영상으로도 확인하실 수 있습니다.

{% include video id="ahESjq2NM-s" provider="youtube" %}

### 영상 챕터 바로가기

| 시간 | 챕터 |
|---|---|
| [00:00](https://youtu.be/ahESjq2NM-s?t=0) | 오프닝 · 이번 주 5가지 변화 소개 |
| [00:22](https://youtu.be/ahESjq2NM-s?t=22) | OneNote 노트북 전체를 근거로 문서화 |
| [01:38](https://youtu.be/ahESjq2NM-s?t=98) | 출처와 함께 복사 (Copy with sources) |
| [02:41](https://youtu.be/ahESjq2NM-s?t=161) | Workforce Insights Agent — 회사 기준 입력과 검증 |
| [04:17](https://youtu.be/ahESjq2NM-s?t=257) | Work IQ 업무 데이터 확장 |
| [05:20](https://youtu.be/ahESjq2NM-s?t=320) | Cowork로 CRM과 고객 접점을 함께 분석 |
| [06:42](https://youtu.be/ahESjq2NM-s?t=402) | Ignite 2026 · 새 Copilot 앱 한눈에 보기 |
| [08:22](https://youtu.be/ahESjq2NM-s?t=502) | 부서별 스킬과 Agent 365 |
| [10:18](https://youtu.be/ahESjq2NM-s?t=618) | 핵심 요약 및 다음 주 예고 (Code · Managed Runtime) |

---

## 이번 주 핵심 한 줄 정리

> **노트는 문서로 이어 가고,**  
> **출처는 복사할 때 고르고,**  
> **조직 질문엔 회사 기준을,**  
> **영업은 CRM과 접점을 함께,**  
> **업무는 Copilot 한 곳에서.**

다음 주에는 이번 Ignite 2026에서 함께 발표된 **Code와 Managed Runtime**을 중심으로 더 깊이 살펴보겠습니다.

---

## 참고 자료

- **OneNote Copilot**: [MC1559641](https://mc.merill.net/message/MC1559641) · [Office at Ignite 2026: From apps to agentic system of work](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/office-at-ignite-2026-from-apps-to-agentic-system-of-work/4572226) · [MW Korea 상세 글]({{ '/copilot/OneNoteCopilotReasoning/' | relative_url }})
- **출처와 함께 복사**: [MC1568700](https://mc.merill.net/message/MC1568700) · [MW Korea 상세 글]({{ '/copilot/CopilotCopyWithSources/' | relative_url }})
- **Workforce Insights Agent**: [MC1560929](https://mc.merill.net/message/MC1560929) · [Microsoft Learn — Workforce Insights Agent 관리](https://learn.microsoft.com/ko-kr/copilot/manage/workforce-insights-agent) · [Copilot that understands your organization](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/copilot-that-understands-your-organization-introducing-people-and-org-context-in/4573356) · [MW Korea 상세 글]({{ '/copilot/WorkforceInsightsAdminWorkspace/' | relative_url }})
- **Work IQ & Dynamics 365 Sales**: [What's new in Work IQ at Ignite 2026](https://techcommunity.microsoft.com/blog/microsoft_365blog/whats-new-in-work-iq-at-ignite-2026-agents-that-get-work-done/4572219) · [Microsoft Learn — Dynamics 365 Sales skills in Copilot Cowork](https://learn.microsoft.com/en-us/dynamics365/sales/use-copilot-cowork-sales-skills) · [Introducing Dynamics 365 in Copilot](https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/11/17/microsoft-ignite-2026-introducing-dynamics-365-in-copilot/) · [MW Korea 상세 글]({{ '/copilot/WorkIQIgniteUpdates/' | relative_url }})
- **Ignite 2026 Copilot & Agent 365**: [Copilot at Microsoft Ignite](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/) · [Home: your starting place for work in the Microsoft Copilot app](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/home-your-starting-place-for-work-in-the-microsoft-copilot-app/4573945) · [Introducing Microsoft Agent 365 Business Analytics](https://techcommunity.microsoft.com/blog/ai-finops-blog/introducing-microsoft-agent-365-business-analytics-turn-ai-investment-into-busin/4574149)
- **요약 영상**: [주간 코파일럿 업데이트 \| 2026년 12월 1일 — 코비가 전하는 5가지 변화 (YouTube)](https://youtu.be/ahESjq2NM-s)
