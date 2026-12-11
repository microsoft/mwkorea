---
title: "스킬·도구·에이전트·플러그인, 무엇이 다를까? Copilot 확장의 여섯 가지 부품"
date: 2026-12-09T00:00:00 KST
categories:
  - Copilot
tags:
  - Extensibility
  - Skills
  - Plugins
  - CopilotStudio
  - MCP
excerpt: "Copilot을 조직의 업무에 맞게 확장하려면 스킬과 도구, 에이전트와 플러그인의 역할부터 구분해야 합니다. 마케팅 브리프 사례로 워크플로·앱까지 포함한 여섯 가지 구성요소와 사람의 검토 지점을 살펴봅니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 스킬·도구·에이전트·플러그인, 무엇이 다를까? Copilot 확장의 여섯 가지 부품

“우리 팀의 일하는 방식을 Copilot에 넣고 싶다”는 요구를 받으면 무엇부터 만들어야 할까요? 스킬을 만들지, 에이전트를 구성할지, 플러그인으로 배포할지에 따라 설계가 달라집니다.

Microsoft는 확장성을 **워크플로, 앱, 스킬, 도구, 에이전트, 플러그인**이라는 여섯 가지 역할로 설명합니다. 서로를 대체하는 제품 이름이 아니라 함께 조합하는 부품에 가깝습니다.

---

## 여섯 가지 역할을 한눈에

| 구성요소 | 하는 일 | 마케팅 브리프 예시 |
|---|---|---|
| Workflow | 시작 이벤트·단계·조건·검토 경로 정의 | 초안 검토 요청, 승인·반려 후 다음 단계 |
| App | 사람이 정보를 보고 판단하는 구조화된 작업 공간 | 초안·근거·검토 상태를 한 화면에 표시 |
| Skill | 반복해서 적용할 지침·자료·예시·절차 | 대상 독자 질문, 근거 체크리스트, 문서 양식 |
| Tool | 입출력과 권한이 정해진 호출 가능한 작업 | 승인된 제품 설명 조회, 검토 시스템 제출 |
| Agent | 목표를 향해 추론하고 스킬·도구를 조합 | 근거를 모아 초안을 만들고 빈틈 표시 |
| Plugin | 관련 역량을 설치·배포하는 패키지 | 브리프 작성 스킬과 조회 도구를 함께 배포 |

![Copilot 확장 구성요소의 관계](/mwkorea/assets/images/2026-12-09-CopilotBusinessSystemsExtensibility/image1.png)

## 스킬은 실행 권한 자체가 아닙니다

스킬에는 언제 쓰는지, 어떻게 처리하는지, 좋은 결과의 기준이 무엇인지 담습니다. 지원되는 환경에서는 템플릿·예제·스크립트와 도구 사용 지침도 포함할 수 있습니다.

하지만 “고객 정보를 갱신하라”는 지침이 있다고 해서 갱신 권한이 생기지는 않습니다. **도구의 인증·권한과 실행 승인**은 별도 설계 대상입니다.

Connection은 계정과 접근 권한을 연결하고, Connector는 제품의 데이터·서비스 통합을 제공하며, MCP server는 도구와 리소스를 프로토콜로 노출합니다. 실제 호출되는 단위는 그 위에 정의한 Tool입니다.

## 앱과 워크플로는 사람의 판단을 지켜 줍니다

에이전트가 근거를 수집하더라도 검토자는 원문과 초안을 나란히 보고 수정·승인을 결정할 수 있어야 합니다. 앱은 그 작업 화면을, 워크플로는 승인 뒤의 인계와 조건 분기를 맡습니다.

원문은 Cowork, Code, Copilot Studio 등에서 앱을 만들고 Copilot Managed Runtime으로 호스팅하거나, Power Platform의 Power Apps를 활용하는 선택지를 설명합니다. **개발 도구와 사용하는 Copilot 경험에 따라 지원 범위가 다릅니다.**

원문에는 워크플로와 앱을 보여주는 데모 영상이 있습니다. [두 데모는 원문에서 확인할 수 있습니다](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/extend-copilot-with-the-expertise-and-systems-your-business/4580082).

![팀의 업무 방식을 재사용 가능한 역량으로 구성하는 예시](/mwkorea/assets/images/2026-12-09-CopilotBusinessSystemsExtensibility/image2.png)

## 플러그인은 배포 단위, 에이전트는 수행 주체

에이전트에는 목표, 지침, 사용할 스킬·도구, 사람이 판단해야 할 경계를 설정합니다. 결과가 의도와 맞는지 평가하고 버전별 변화를 추적해야 운영 품질을 유지할 수 있습니다.

플러그인은 이 역량을 함께 배포·유지보수하기 위한 패키지입니다. 스킬·도구·에이전트는 지원되는 환경에서 독립적으로도 사용할 수 있으므로, 작은 기능까지 반드시 큰 플러그인으로 묶을 필요는 없습니다.

![업무에 필요한 역량을 조합하고 공유하는 개념](/mwkorea/assets/images/2026-12-09-CopilotBusinessSystemsExtensibility/image3.png)

## 시작은 매주 반복하는 한 가지 업무에서

한국 기업의 메이커라면 먼저 주간 보고나 마케팅 브리프처럼 검토 기준이 분명한 업무를 선택해 보세요. 기존 플러그인 카탈로그를 확인한 뒤, 조직 고유의 지침만 스킬로 만들고 필요한 최소 도구를 연결하는 접근이 좋습니다.

원문의 마케팅 브리프는 **설명을 위한 예시**이며 모든 환경에서 그대로 실행되는 완성 솔루션이나 일괄 GA 발표가 아닙니다. 실제 배포 전에는 지원 도구, 인증 방식, 승인 지점, 평가 사례를 확인해야 합니다.

> 출처: [Extend Copilot with the expertise and systems your business already runs on](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/extend-copilot-with-the-expertise-and-systems-your-business/ba-p/4580082) — Microsoft Copilot Blog. 자세한 내용은 원문 참조.
