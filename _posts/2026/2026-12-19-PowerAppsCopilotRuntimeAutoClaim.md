---
title: "Copilot Managed Runtime 앱에도 Power Apps Premium 자동 할당이 적용됩니다"
date: 2026-12-19T00:00:00 KST
categories:
  - Copilot
tags:
  - PowerApps
  - PowerPlatform
  - Copilot
  - Licensing
  - Governance
excerpt: "Copilot Managed Runtime에서 실행되는 앱에도 Power Apps Premium 자동 할당 정책이 적용될 예정입니다. 기존 Copilot Credits 사용과 새 라이선스 할당 설정의 차이를 살펴봅니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# Copilot Managed Runtime 앱에도 Power Apps Premium 자동 할당이 적용됩니다

Copilot Managed Runtime에서 실행되는 앱을 사용하는 조직이라면 라이선스 관리 방식을 확인해 볼 소식이 있습니다. Microsoft는 Power Apps Premium의 자동 할당 정책을 이 런타임에서 실행되는 앱에도 적용할 예정이라고 안내했습니다.

관리자가 정책을 활성화한 경우, 사용자가 앱을 실행할 때 조건에 따라 사용 가능한 Power Apps Premium 라이선스가 자동으로 할당됩니다. 이미 Copilot Managed Runtime 지출 정책의 적용을 받는 사용자에게는 Copilot Credits를 계속 사용할지, 사용 가능한 라이선스를 할당할지 선택할 수 있는 새 설정이 제공될 예정입니다.

---

## 무엇이 달라지나요?

Microsoft 365 관리 센터에서 Power Apps Premium 자동 할당 정책을 활성화한 환경에 이번 변경이 적용됩니다.

| 사용자 상황 | 원문에서 안내한 동작 |
|---|---|
| Power Apps Premium 라이선스가 없고 Copilot Managed Runtime 지출 정책의 적용도 받지 않는 사용자 | 앱 실행 시 사용 가능한 Power Apps Premium 라이선스를 자동 할당 |
| Copilot Managed Runtime 지출 정책의 적용을 받는 사용자 | 기본적으로 Copilot Credits를 계속 사용. 새 설정을 통해 크레딧 대신 사용 가능한 Power Apps Premium 라이선스를 할당하도록 선택 가능 |

여기서 중요한 조건은 **사용 가능한 라이선스**입니다. 자동 할당은 새 라이선스를 무료로 제공한다는 뜻이 아닙니다. 실제 할당과 비용은 조직의 라이선스 보유 현황과 정책에 따라 확인해야 합니다.

Power Apps Premium 자동 할당 정책이 비활성화되어 있거나 구성되지 않은 환경에는 이번 변경이 적용되지 않습니다. Copilot Managed Runtime에서 앱을 **만드는 작업**에도 영향이 없다고 Microsoft는 설명합니다.

## 관리자가 확인할 사항

Microsoft는 이 공지를 정보 제공용으로 분류하고 필수 조치는 없다고 안내합니다. 다만 라이선스와 크레딧을 함께 관리하는 조직이라면 배포 전에 다음을 점검하는 것이 좋습니다.

1. Microsoft 365 관리 센터의 **Billing > Licenses > Auto-claim policy**에서 사용 가능한 라이선스와 자동 할당 정책을 확인합니다.
2. 해당 앱 사용자가 Copilot Managed Runtime 지출 정책의 적용을 받는지 확인합니다.
3. 새 설정이 제공되면 Copilot Credits 사용과 사용 가능한 Power Apps Premium 라이선스 할당 중 조직의 운영·비용 관리 방식에 맞는 선택지를 검토합니다.
4. 정책을 변경하기 전에 영향받는 환경과 사용자를 파악하고, 변경 후 라이선스 사용 현황을 살펴봅니다.

자동 할당 정책에 관한 자세한 내용은 [Power Apps 라이선스 자동 할당 정책 안내](https://aka.ms/22820/auto-claim-policies)를 참조하세요.
해당 문서는 정책 생성·관리에 전역 관리자 권한이 필요하며 미국 정부 클라우드(GCC, GCC-H, DOD)에서는 자동 할당 정책이 지원되지 않는다고 안내합니다.

## 일정과 마무리

2026년 12월 18일 원문 공지 기준으로 배포는 **2027년 2월 1일** 시작하고, 몇 주 뒤 전 세계 일반 공급(GA)에 도달할 예정입니다. 아직 예정된 일정이므로 현재 모든 테넌트에서 사용할 수 있다고 가정하지 말고 관리 센터의 안내를 확인하세요.

이번 변경의 핵심은 Copilot Managed Runtime 앱을 실행하는 사용자에 대한 **라이선스 할당 경로**가 늘어난다는 점입니다. 기존 크레딧 사용과 자동 할당 정책을 함께 살펴보면 예상치 못한 라이선스 소비를 관리하는 데 도움이 됩니다.

> 출처: [MC1598761: Power Platform - Auto-claim policy for Power Apps Premium will apply to apps running on Copilot Managed Runtime](https://mc.merill.net/message/MC1598761). [Microsoft 365 Roadmap](https://www.microsoft.com/microsoft-365/roadmap)은 전체 로드맵 검색 페이지이며, 이 공지에 연결된 개별 항목은 확인되지 않았습니다. 실제 출시 일정·기능은 변경될 수 있습니다.
