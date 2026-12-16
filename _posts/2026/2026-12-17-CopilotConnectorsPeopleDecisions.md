---
title: "누가 결정했고 다음 담당자는 누구일까? Copilot으로 앱 사이 업무 맥락 연결하기"
date: 2026-12-17T00:00:00 KST
categories:
  - Copilot
tags:
  - Microsoft365Copilot
  - CopilotConnectors
  - Slack
  - Zoom
  - Workday
  - KnowledgeManagement
excerpt: "Microsoft 365 Copilot connectors는 메시지·회의·인사 정보를 Microsoft 365의 업무 맥락과 연결합니다. Slack 비공개 프리뷰를 포함한 제공 상태와 사용자 직접 연결·관리자 동기화의 차이, 권한 및 품질 점검 항목을 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 누가 결정했고 다음 담당자는 누구일까? Copilot으로 앱 사이 업무 맥락 연결하기

휴가에서 돌아와 프로젝트 상태를 파악할 때 어려운 것은 메시지의 양만이 아닙니다. Teams에서 논의하고, Slack에서 협력사와 조율하고, Zoom 회의에서 결론을 냈다면 **결정의 근거와 담당자가 여러 앱에 나뉘어 있기 때문**입니다.

Microsoft 365 Copilot Blog는 한국 시간 **2026년 12월 17일** 공개한 글에서 Copilot connectors로 이런 맥락을 연결하는 시나리오를 소개했습니다. 대화·회의 내용과 Workday 같은 인사 시스템의 역할·보고 체계·기술 정보를 Outlook, Teams, SharePoint, OneDrive 정보와 함께 활용하는 접근입니다.

모든 커넥터가 같은 상태는 아닙니다. 원문은 **Slack을 비공개 프리뷰(private preview)** 로 명시합니다. 연결 앱과 기능의 가용성은 Copilot 경험에 따라 다르며, 결과는 조직이 연결한 데이터와 사용자의 권한에 좌우됩니다.

---

## 문서 검색을 넘어 사람·맥락·결정 찾기

커넥터가 가져오는 정보는 크게 세 종류입니다.

| 정보 | 업무에서 답하려는 질문 |
|---|---|
| 채팅 메시지와 스레드 | 누가 어떤 문제를 논의했는가? |
| 회의 전사·노트·요약 | 무엇을 논의했고 어떤 합의에 도달했는가? |
| 인사·조직 정보 | 누가 담당자이고 어떤 경험과 기술을 갖고 있는가? |

Copilot의 답변에는 원본 메시지·회의·프로필로 돌아가는 인용 링크가 포함됩니다. 단순히 이름이나 키워드를 찾는 것보다, **역할 정보와 실제로 수행한 업무를 함께 살펴 적절한 사람을 찾는 것**이 목표입니다.

## 한국 팀에서 시도해 볼 질문

아래는 원문의 활용 예시를 한국어로 풀어 쓴 것입니다. 프로젝트명과 회사명은 예시이며, 연결되지 않은 데이터까지 검색할 수 있다는 뜻은 아닙니다.

| 상황 | 질문 예시 |
|---|---|
| 전문가 찾기 | “고객이 EU 데이터 레지던시를 묻고 있어. 이 주제를 다뤄 본 사람이 누구야?” |
| 부재 중 변경 확인 | “지난주에 자리를 비웠어. Atlas 프로젝트에서 무엇이 바뀌었고 내가 확인할 것은 뭐야?” |
| 회의 준비 | “내일 로드맵 검토 전에 지난 회의의 미해결 안건을 정리해 줘.” |
| 고객 업무 인수인계 | “Contoso 계정을 인수했어. 알아야 할 상황과 먼저 만날 사람을 알려 줘.” |
| 의사결정 추적 | “3분기 가격 정책은 어떻게 결정했고, 다음 단계 담당자는 누구야?” |

“결정 내용, 이유, 담당자, 원본 링크를 구분해 달라”처럼 요청하면 검토하기 쉬운 결과를 얻는 데 도움이 됩니다. 이는 활용 권고이며 특정 답변 형식을 서비스가 보장한다는 의미는 아닙니다.

## 실제 데모: 복귀한 출시 책임자의 오전

원문 데모는 일주일 만에 복귀해 오후 2시 go/no-go 검토를 준비하는 출시 책임자를 보여줍니다. Copilot은 Slack·Zoom·이메일을 바탕으로 출시일이 바뀐 사실과 그 이유·결정 위치, 휴가 전 약속한 후속 작업을 함께 제시합니다.

<div style="position: relative; width: 100%; height: 0; padding-bottom: 56.34%; overflow: hidden;"><iframe src="https://medius.microsoft.com/Embed/video-nc/6006bf61-1087-4407-97b2-afd34efa0209" title="Copilot Connectors Demo" allowfullscreen allow="fullscreen; picture-in-picture" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" sandbox="allow-scripts allow-same-origin allow-forms"></iframe></div>

*원문에 포함된 Copilot Connectors 데모입니다. 가상의 이름과 샘플 데이터를 사용하며, 실제 결과는 조직 구성에 따라 달라집니다.*

## 연결 방식은 두 가지로 나눠 이해하세요

### Federated connectors: 사용자가 Copilot Chat에서 연결

먼저 조직에서 해당 커넥터를 허용했고, 사용자에게 Microsoft 365 Copilot 라이선스와 원본 앱의 필요한 접근 권한이 있는지 확인해야 합니다.

1. Microsoft Copilot Chat을 엽니다.
2. 줄임표 **(...) → Settings**로 이동합니다.
3. 설정 왼쪽에서 **Sources**를 선택합니다.
4. 사용할 앱을 찾아 **Connect**를 선택하고 해당 앱 계정으로 로그인합니다.
5. Copilot Chat으로 돌아와 질문합니다.

원문은 이 절차를 federated connectors의 연결 방식으로 설명합니다. 모든 앱이나 인사 데이터에 동일한 사용자 연결 절차를 적용하는 것은 아닙니다.

### Synced connectors와 조직 데이터: 관리자가 구성

동기화 커넥터와 Workday 같은 HR 시스템의 조직 데이터 가져오기는 **Microsoft 365 관리 센터에서 관리자가 설정**합니다. 구성이 끝나면 권한이 있는 사용자가 별도 연결 절차 없이 해당 콘텐츠를 활용할 수 있습니다.

도입 담당자는 “커넥터가 있다”에서 멈추지 말고, [커넥터 갤러리](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/connectors-gallery)에서 해당 앱의 방식과 현재 지원 범위를 확인해야 합니다.

## 연구 수치와 실제 도입 효과를 구분하기

원문은 맥락 전환의 부담을 설명하면서 하루 약 **1,200회** 앱 전환과 주당 약 **4시간**의 재정향 시간을 연구 수치로 인용합니다. 또 초기 Copilot 사용자의 **86%**가 놓친 내용을 따라잡기 쉬워졌다고 답했고, 통제 연구에서는 놓친 회의 내용을 파악하는 속도가 약 **4배** 빨랐다고 소개합니다.

이는 원문이 인용한 연구 결과이며, **이번 Slack·Zoom·Workday 연결 조합의 효과를 새로 측정한 수치나 개별 조직의 보장 효과가 아닙니다.** 자체 PoC에서는 실제 업무 질문으로 출처 정확성, 담당자 귀속, 누락 정보 표시를 확인하는 것이 좋습니다.

## 도입 체크포인트와 시작 자료

권한을 벗어난 정보가 답변에 포함되지 않는지, 담당자가 바뀐 뒤 조직 데이터가 적절히 반영되는지, 결정을 내린 사람과 대화에 언급된 사람이 혼동되지 않는지 검토하세요. 원문도 올바른 대화·회의·사람을 찾는지, 결정과 약속을 정확한 사람에게 귀속하는지, 출처를 인용하고 모르는 부분을 추측하지 않는지를 품질 기준으로 제시합니다.

구체적인 설정은 [커넥터 개요](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/overview), [federated connectors 관리](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/manage-federated-connectors), [Zoom 커넥터](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/zoom-connector), [Workday 조직 데이터 가져오기](https://learn.microsoft.com/en-us/microsoft-365-apps/org-data-service/import/import-org-data-workday)를 참고하세요. 단계적 도입과 운영 측정에는 [staged rollout](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/staged-rollout) 및 [커넥터 사용량 보고서](https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-connectors-usage)가 출발점입니다.

## 마무리

연결의 목적은 검색 소스를 많이 추가하는 데 있지 않습니다. **사람, 결정, 후속 작업의 근거를 한 답변에서 확인하고 원본으로 돌아갈 수 있도록 하는 것**입니다. 프리뷰 상태와 접근 권한을 확인하면서 실제 인수인계·회의 준비 질문으로 검증해 보세요.

> **출처**: [Find the Right People, Expertise, Context, and Decisions with Copilot](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/find-the-right-people-expertise-context-and-decisions-with/ba-p/4582460) — Microsoft 365 Copilot Blog. 자세한 내용은 원문 참조.
