---
title: "Copilot이 Jira·Notion을 직접 갱신합니다: 커넥터 쓰기 액션 GA와 승인 통제"
date: 2026-11-10T00:00:00 KST
categories:
  - Copilot
tags:
  - CopilotConnectors
  - WriteActions
  - MCP
  - Governance
excerpt: "Copilot Chat·Cowork에서 커넥터의 생성·수정·삭제 액션이 GA로 제공됩니다. Jira·Notion·Canva 등 업무 예시와 Allow once·Always allow, 관리자 도구 목록 확인 방법을 설명합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Copilot이 Jira·Notion을 직접 갱신합니다: 커넥터 쓰기 액션 GA와 승인 통제

회의에서 정한 다음 단계를 다시 CRM이나 Jira에 입력하는 일은 검색만 잘하는 AI로는 줄이기 어렵습니다. Copilot 커넥터의 쓰기 액션은 대화의 문맥을 연결 앱의 실제 변경으로 이어 줍니다.

원문은 **Copilot Chat과 Cowork의 생성·수정·삭제 액션을 GA**로 발표합니다. Office 앱의 쓰기 액션은 당시 coming soon이며, 커넥터마다 작업·설정·권한이 다르다는 전제가 있습니다.

---

## 어떤 업무를 연결할 수 있나요?

| 연결 앱 | 원문의 활용 예시 |
|---|---|
| Atlassian Rovo | 회의에서 합의한 기능을 Jira 작업으로 등록, 이메일 근거로 이슈와 Confluence 갱신 |
| Notion | 통화 기록을 초안 페이지로 만들거나 주간 변경을 프로젝트 상태에 반영 |
| Canva | 문서의 핵심 통계를 디자인으로 만들고 팀 피드백 반영 |
| G2 | 캠페인·자금 계획을 먼저 검토한 뒤 승인 후 캠페인 생성 |
| iManage | 기존 MSA는 유지하고 같은 matter에 SOW 초안 저장 |
| BioRender | 과학 템플릿을 찾아 여러 전략의 비교 그림 구성 |

이 예시는 각 제공자의 지원 도구와 권한을 전제로 합니다. 원문에 등장하는 모든 앱이 동일한 생성·수정·삭제 작업을 제공한다는 뜻은 아닙니다.

<div style="position: relative; width: 100%; height: 0; padding-bottom: 56.34%; overflow: hidden;"><iframe src="https://medius.microsoft.com/Embed/video-nc/5e5de408-1d80-4899-80be-416cd999376a?r=375224925314" title="Copilot 커넥터 쓰기 액션 데모" allowfullscreen allow="fullscreen; picture-in-picture" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;" sandbox="allow-scripts allow-same-origin allow-forms"></iframe></div>

## 기본 흐름은 제안 → 검토 → 승인 → 실행

Copilot은 기본적으로 사용자 대신 데이터를 생성·수정·삭제하기 전에 권한을 요청합니다. 확인 카드에서 사용할 도구와 전송할 세부 정보를 검토할 수 있습니다.

도구별로 **Allow once**를 선택하면 다음 사용에도 확인하고, **Always allow**는 해당 도구의 향후 확인 단계를 생략합니다. 원문 기준 읽기 도구는 기본 Always allow, 새 쓰기 도구는 Needs approval입니다.

![읽기와 쓰기 도구의 승인 설정](/mwkorea/assets/images/2026-11-10-CopilotConnectorWriteActions/image1.png)

설정은 **Settings > Sources > Tools**에서 바꿀 수 있습니다. 항상 허용은 원본 시스템의 권한을 새로 주는 기능이 아니며, 변경 영향이 큰 도구에 적용할지는 조직 정책과 함께 판단해야 합니다.

## 관리자도 실제 도구를 확인해야 합니다

Microsoft 365 관리 센터에서 MCP 기반 커넥터를 열어 어떤 도구가 생성·수정·삭제를 수행하는지 검토할 수 있습니다. 플러그인 이름만 허용하고 끝내기보다 실제 액션과 대상 데이터를 확인하는 것이 중요합니다.

![관리 센터의 커넥터별 도구 목록](/mwkorea/assets/images/2026-11-10-CopilotConnectorWriteActions/image2.png)

한국 조직이라면 CRM 활동 등록처럼 되돌리기 쉬운 작업과 외부 발송·삭제·캠페인 실행을 구분해 도입하는 것이 좋습니다. “초안을 준비해 줘, 아직 만들거나 보내지는 마”처럼 준비와 실행의 경계도 요청에 명확히 담으세요.

## 시작하기

[Copilot connectors 문서](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/)에서 해당 도구 지원을 확인하고, 테스트 데이터로 변경 결과와 감사 기록·복구 절차를 검증하세요. 답변이 “완료”라고 말했는지보다 **원본 시스템에 의도한 변경이 반영됐는지**가 실제 완료 기준입니다.

> 출처: [Turn Copilot insights into action with connector write capabilities](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/turn-copilot-insights-into-action-with-connector-write/ba-p/4571160) — Microsoft Copilot Blog. 자세한 내용은 원문 참조.
