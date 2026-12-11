---
title: "정답 숫자만 맞으면 될까? FinanceBench로 보는 Excel Copilot 평가의 진화"
date: 2026-11-17T00:00:00 KST
categories:
  - Copilot
tags:
  - Excel
  - FinanceBench
  - Evaluation
  - Finance
  - Agents
excerpt: "Microsoft는 1,000개 이상의 재무 평가 사례에서 구성한 FinanceBench로 수식·감사 가능성·업무 완결성을 함께 평가합니다. 벤치마크 개선과 전문가·에이전트의 반복 검증이 실제 품질 향상으로 이어지는 과정을 살펴봅니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 정답 숫자만 맞으면 될까? FinanceBench로 보는 Excel Copilot 평가의 진화

재무 모델의 마지막 숫자가 맞아도 값이 하드코딩되어 있거나 가정과 연결되지 않으면 믿고 재사용하기 어렵습니다. Excel의 AI 평가가 결과 숫자뿐 아니라 **수식 관계, 작성 관례, 감사 가능성**까지 봐야 하는 이유입니다.

Microsoft는 “Raising the Bar” 시리즈에서 FinanceBench의 개선 루프를 공개했습니다. 새 기능의 GA 발표가 아니라 Copilot 품질을 어떻게 측정하고 개선하는지 설명한 기술 글입니다.

---

## 1,000개 이상 사례를 기반으로 한 재무 평가

FinanceBench는 재무 전문가가 작성·검토한 **1,000개 이상의 평가 사례에서 구성**됩니다. Copilot in Excel의 20개 이상 벤치마크 중 하나로, 3대 재무제표 모델, DCF, 비교기업 분석, LBO, 동인 기반 예측, 경영 보고를 다룹니다.

각 사례는 시작 파일·참조 자료, 단일 또는 다중 턴 프롬프트, 기대 결과물, 세부 채점 기준인 rubric으로 이루어집니다. 파일 규모·입력 데이터·복잡도·기능별로 나눠 특정 실패를 찾을 수 있습니다.

## 너무 좁아도, 너무 넓어도 나쁜 평가입니다

원문은 XLOOKUP만 정답으로 요구해 동등한 INDEX·MATCH 해법을 오답 처리한 사례를 소개합니다. 반대로 최종 값만 검사하면 수식을 쓰지 않고 숫자를 입력한 잘못된 결과가 통과할 수 있습니다.

따라서 정확한 셀 값과 수식 여부는 **결정적 코드 검사**, 읽기 쉬움이나 적절한 표현은 **agentic grader**로 평가합니다. 전문가가 기대 결과와 기준을 검토하고, 같은 결과물을 반복 채점해 판정 일관성도 확인합니다.

## 버전이 다르면 점수를 바로 비교하면 안 됩니다

![FinanceBench 평가 결과와 벤치마크 개선](/mwkorea/assets/images/2026-11-17-FinanceBenchCopilotExcelEvaluation/image1.png)

원문은 v2 통과율이 **85.1%**에 이른 뒤 더 어렵고 현실적인 v3로 기준을 바꿨다고 설명합니다. v3에는 표현·형식 기준과 전문가의 심화 검토를 추가했고, 이후 v3 통과율이 **31퍼센트포인트 개선**됐다고 제시합니다.

![더 어려운 평가에서의 개선 추이](/mwkorea/assets/images/2026-11-17-FinanceBenchCopilotExcelEvaluation/image2.png)

이는 다른 버전 사이의 단순 우열이나 모든 고객 파일의 성공 확률이 아닙니다. 품질과 함께 지연 시간·토큰 소비를 측정해 실제 업무의 균형을 판단합니다.

## 3대 재무제표 스킬을 고친 사례

첫째, 사용자가 일부 단계만 요청했는데 에이전트가 대차대조표를 억지로 맞추는 과잉 완결 문제가 있었습니다. 개선한 스킬은 아직 만들지 않은 보조 명세에 의존하는 셀을 비우고 강조하며, 남은 작업을 설명합니다.

둘째, 순환 참조 회피를 위해 기초 잔액으로 이자를 계산하던 지침이 평균 잔액을 요구하는 파일과 충돌했습니다. 사용자의 요청과 기존 모델 관례를 따르도록 수정했습니다.

**114개 평가 사례**에서 이 스킬 개선의 통과율 변화는 GPT 5.6 **+12퍼센트포인트**, Opus 5.5 **+7퍼센트포인트**로 보고됩니다. 전체 FinanceBench의 수치와 혼동하지 않아야 합니다.

![재무 모델 스킬 개선 효과](/mwkorea/assets/images/2026-11-17-FinanceBenchCopilotExcelEvaluation/image3.png)

## 에이전트는 개선을 돕고, 전문가는 기준을 정합니다

개선 루프는 개인정보 보호 기준을 지킨 운영 신호에서 실패를 찾고, rubric의 부당함·빈틈을 제안하며, 프롬프트·스킬 변경을 시험하는 세 흐름입니다. 출하 전 변경은 사람이 검토하고 전문가가 좋은 결과의 기준을 정합니다.

평가 범위도 Excel 단독에서 Chat·Cowork와 Word 메모·PowerPoint 브리핑까지 확대하고 있습니다. 업무가 앱을 넘나들면 평가도 그 업무를 따라가야 한다는 접근입니다.

## 사내 재무 에이전트 평가에 적용하기

숫자 일치뿐 아니라 출처 연결, 가정 표시, 수식, 중간 단계의 미완료 표기와 승인 책임을 기준에 넣어 보세요. 잘못된 평가 기준으로 높은 점수를 얻는 것보다, 실패를 정확히 드러내고 개선 여부를 반복 확인하는 체계가 중요합니다.

> 출처: [FinanceBench: The loop that continually improves Copilot in Excel for Finance work](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/financebench-the-loop-that-continually-improves-copilot-in-excel/ba-p/4573279) — Microsoft Copilot Blog. 자세한 내용은 원문 참조.
