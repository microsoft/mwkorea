---
title: "MFA가 없는 계정: Entra 앱 키 유출과 막는 법"
date: 2026-12-26T12:00:00 KST
categories:
  - Security
tags:
  - MicrosoftEntra
  - GraphAPI
  - ConditionalAccess
  - WorkloadIdentity
  - SitesSelected
  - Copilot
  - Security
excerpt: "시크릿이나 인증서로 동작하는 Entra 앱에는 MFA가 적용되지 않습니다. Graph API를 앱으로 호출한다면 위험한 앱 찾기, 조건부 액세스로 외부 차단, 권한 축소, 키 없애기를 지금 점검하세요."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
featured: true
---

# MFA가 없는 계정: Entra 앱 키 유출과 막는 법

![앱 키가 새면 다 털립니다](/mwkorea/assets/images/2026-12-26-EntraAppKeySecurity/cover.jpg)

직원 비밀번호가 유출돼도 우리에게는 MFA가 있습니다. 그런데 **MFA가 아예 적용되지 않는 계정**이 있다면 어떨까요? 바로 여러분 테넌트에 등록된 **앱**입니다.

Graph API를 앱으로 호출하고 있다면 가장 먼저 챙겨야 할 것이 앱 권한과 시크릿입니다. 시크릿 키나 인증서만 있으면 로그인하는 사람 없이 토큰이 발급됩니다. 이 글에서는 키가 새면 무슨 일이 벌어지는지, 그리고 어떻게 막는지를 실제 Microsoft Entra 관리 센터 화면으로 정리합니다.

> **핵심 요약**
> - 애플리케이션 권한에 유효한 시크릿이 더해지면 그것은 테넌트의 마스터 키입니다.
> - 핵심 앱은 **워크로드 ID 조건부 액세스**로 허용한 IP 밖에서의 토큰 발급을 차단하세요.
> - 권한은 **Sites.Selected**, Exchange 애플리케이션 RBAC, Teams 리소스별 동의로 좁히고, 기존의 조직 전체 권한은 반드시 제거하세요.
> - 가능하면 관리 ID나 워크로드 ID 페더레이션으로 **유출될 키 자체를 없애세요.**

---

## 영상으로 보기

위험한 앱 찾기부터 키만으로 토큰이 발급되는 장면, 조건부 액세스로 차단되는 장면까지 6분 영상에 담았습니다.

{% include video id="sC9JZvRkMhY" provider="youtube" %}

---

## 앱에는 MFA가 적용되지 않습니다

사용자 계정은 비밀번호가 새도 MFA가 한 번 더 막아 줍니다. 하지만 서비스 주체 같은 **워크로드 ID는 다단계 인증을 수행할 수 없습니다.** 게다가 수명 주기 관리가 없는 경우가 많고, 시크릿을 어딘가에 저장해 두어야 합니다.

앱에 권한을 주는 방식은 두 가지입니다.

| 구분 | 위임된 권한 | 애플리케이션 권한 |
|---|---|---|
| 로그인한 사용자 | 있음 | 없음 (앱 혼자 동작) |
| 접근 범위 | 그 사용자가 할 수 있는 범위 안 | 부여된 권한 전체 |
| 유출 시 피해 | 심각하지만 제한적 | 조직 전체로 확대 가능 |

예를 들어 애플리케이션 권한 `Sites.Read.All`을 가진 앱은 **모든 SharePoint 사이트의 파일**을 읽을 수 있습니다.

## 공격은 평범한 곳에서 시작합니다

1. 개발이나 연동을 하면서 필요한 권한만 고르지 않고 넉넉하게 한꺼번에 요청합니다.
2. 관리자가 승인하면 앱은 시크릿을 가진 채 운영에 들어가고, 시간이 지나면 아무도 신경 쓰지 않습니다.
3. 그 사이 키는 설정 파일, 스크립트, 코드 저장소, 메신저에 남습니다.
4. 그중 한 곳에서라도 새면, 공격자는 **회사 밖 어디서든** 토큰을 받아 데이터를 대량으로 내려받습니다.

비밀번호 추측도, 피싱도, MFA 우회도 필요 없습니다.

### 특히 AI 데이터를 수집하는 앱을 확인하세요

Copilot 같은 AI의 감사 로그나 대화 내용을 보안 시스템으로 가져오는 앱이 있다면 우선 점검 대상입니다. 대화 내용을 가져오는 권한(예: `AiEnterpriseInteraction.Read.All`)으로는 **직원이 입력한 질문과 AI의 답변**까지 읽을 수 있습니다. 이 앱의 키가 새면 AI 서비스 자체가 뚫리지 않아도 그 기록이 밖에서 보일 수 있습니다.

**보안을 위해 만든 앱이 가장 약한 고리가 될 수 있습니다.**

---

## 1단계: 위험한 앱 찾기

Entra 관리 센터의 **앱 등록**에서 두 가지를 함께 확인합니다.

**① API 권한**에서 애플리케이션 권한을 확인합니다. 아래 시연용 백업 앱은 모든 사이트를 읽는 `Sites.Read.All`을 요청하고 있습니다.

![Sites.Read.All 애플리케이션 권한을 요청한 시연용 앱](/mwkorea/assets/images/2026-12-26-EntraAppKeySecurity/permissions.png)

**② 인증서 및 암호**에서 살아 있는 시크릿을 확인합니다.

![만료되지 않은 클라이언트 비밀이 남아 있는 화면](/mwkorea/assets/images/2026-12-26-EntraAppKeySecurity/secret-list.png)

**넓은 애플리케이션 권한과 유효한 시크릿을 함께 가진 앱이 최우선 점검 대상**입니다. 실제로 시연 앱은 앱 ID와 시크릿만으로 바로 토큰이 발급됐고, 아무것도 더 묻지 않았습니다.

이런 접속은 **로그인 로그의 서비스 주체(서비스 사용자) 로그인**에 남습니다. 회사 서버가 아닌 IP가 보인다면 바로 의심해야 합니다.

## 2단계: 조건부 액세스로 외부 접근 차단하기

키가 새더라도 **우리 서버 밖에서는 쓸 수 없게** 만드는 방법입니다.

1. **명명된 위치**에 회사 서버의 IP 범위를 등록합니다.
2. **조건부 액세스**에서 새 정책을 만들고 적용 대상으로 **워크로드 ID**를 선택한 뒤, 보호할 서비스 주체를 지정합니다.
3. 대상 리소스는 **모든 리소스**로 설정합니다.
4. 네트워크는 **모든 위치를 포함**하고 **회사 서버 위치만 제외**합니다.
5. 권한 부여는 **액세스 차단**을 선택합니다.

![회사 서버 위치를 제외하는 조건부 액세스 정책](/mwkorea/assets/images/2026-12-26-EntraAppKeySecurity/policy-exclude.png)

> 실제 환경에서는 먼저 **보고 전용**으로 두고, 정상 업무에 영향이 없는지 확인한 뒤 켜세요. 서비스 주체를 그룹에 넣어 정책에 할당해도 적용되지 않으므로, 정책에 **직접 선택**해야 합니다.

정책을 켠 뒤 똑같은 키로 허용 범위 밖에서 다시 요청하면 **토큰이 나오지 않습니다.** 로그에도 조건부 액세스 실패로 남습니다. 아래 화면의 아래쪽이 정책 적용 전의 성공, 위쪽이 적용 후의 차단입니다.

![정책 적용 전 성공, 적용 후 조건부 액세스 실패가 기록된 서비스 주체 로그인 로그](/mwkorea/assets/images/2026-12-26-EntraAppKeySecurity/signins.png)

## 3단계: 권한 좁히기

차단과 별개로, 앱이 볼 수 있는 범위 자체를 줄여야 합니다.

### SharePoint: Sites.Selected

`Sites.Selected` 권한은 **관리자가 지정한 사이트에만** 접근하도록 합니다. 시연 앱은 모든 사이트 권한 대신 `Sites.Selected`만 동의했습니다.

![Sites.Read.All은 동의하지 않고 Sites.Selected만 허용한 화면](/mwkorea/assets/images/2026-12-26-EntraAppKeySecurity/selected.png)

`Sites.Selected` 동의만으로는 아직 어떤 사이트도 읽을 수 없습니다. 관리자가 사이트별로 권한을 따로 부여해야 합니다. 예를 들어 영업 사이트 하나에 읽기 권한을 주는 Graph 호출은 다음과 같습니다(`Sites.FullControl.All`을 가진 관리용 ID로 호출).

```http
POST https://graph.microsoft.com/v1.0/sites/{site-id}/permissions
Content-Type: application/json

{
  "roles": ["read"],
  "grantedToIdentities": [
    { "application": { "id": "{앱 ID}", "displayName": "contoso-backup-sync" } }
  ]
}
```

실제로 호출해 본 결과는 다음과 같습니다.

| 요청한 사이트 | 부여한 권한 | 응답 |
|---|---|---|
| 시연-영업자료 | 읽기 | `200` 파일 목록 반환 |
| 시연-인사자료 | 없음 | `403 accessDenied` |

### 메일과 Teams도 좁힐 수 있습니다

- **메일**: Exchange Online의 **애플리케이션 역할 기반 접근 제어(RBAC for Applications)** 로 지정한 사서함만 허용할 수 있습니다.
- **Teams**: **리소스별 동의(RSC)** 를 사용하면 앱이 설치된 팀과 채팅으로 범위가 제한됩니다.

> ⚠️ **꼭 확인하세요.** 범위를 좁힌 권한을 새로 주더라도 Entra에 동의해 둔 **조직 전체 권한은 반드시 제거**해야 합니다. 특히 Exchange 애플리케이션 RBAC의 권한은 Entra 권한과 **합쳐져서** 적용됩니다. `Mail.Read`를 Entra에 그대로 두면 RBAC 범위를 지정해도 모든 사서함을 계속 읽을 수 있습니다.

## 4단계: 유출될 키 자체를 없애기

- Azure에서 도는 작업이라면 **관리 ID**를 사용합니다.
- GitHub Actions 같은 외부 환경이라면 **워크로드 ID 페더레이션**을 사용합니다.
- 당장 바꾸기 어렵다면 시크릿 대신 **인증서**를 쓰고 유효 기간을 짧게 설정합니다.
- **애플리케이션 관리 정책**으로 시크릿 생성 제한이나 최대 유효 기간 같은 규칙을 테넌트에 강제할 수 있습니다.

---

## 알아야 할 한계와 비용

### 조건부 액세스의 한계

- 우리 테넌트에 등록한 **단일 테넌트 앱**에만 적용됩니다. 타사 SaaS 앱과 다중 테넌트 앱은 대상이 아닙니다.
- **관리 ID**는 정책 대상이 아닙니다.
- 정책은 **토큰을 요청할 때** 적용됩니다. 이미 발급된 토큰은 만료 전까지 유효할 수 있습니다.
- 공격자가 **허용된 서버 안**에 들어와 있다면 막지 못합니다.

### 라이선스

- 워크로드 ID 조건부 액세스 정책을 만들거나 수정하려면 **Microsoft Entra Workload ID Premium** 라이선스가 필요합니다. Microsoft 365 E3/E5에는 포함되지 않습니다.
- 정가는 **워크로드 ID당 월 3달러(연간 약정)** 입니다. 핵심 앱 30개라면 1년에 1,080달러 수준입니다.
- 모든 앱을 한 번에 보호할 필요는 없습니다. 권한이 크고 중요한 앱부터 시작하고, 무료 평가판으로 먼저 확인해 볼 수도 있습니다.

권한 축소와 관리 ID 전환은 Premium 라이선스가 없어도 지금 시작할 수 있습니다.

## 키 유출이 의심된다면

1. 해당 앱의 시크릿과 인증서를 **즉시 폐기하고 교체**합니다.
2. **서비스 주체 로그인 로그**에서 낯선 IP와 시각을 확인합니다.
3. 앱이 가진 권한을 기준으로 **접근했을 수 있는 데이터 범위**를 파악합니다.
4. 이미 발급된 토큰이 만료될 때까지의 시간을 고려해 감사 로그를 계속 살펴봅니다.

## 오늘 바로 할 일

- [ ] 애플리케이션 권한과 살아 있는 시크릿을 함께 가진 앱 목록 만들기
- [ ] AI 로그·대화 데이터를 수집하는 앱 우선 점검하기
- [ ] 서비스 주체 로그인 로그에서 낯선 IP 확인하기
- [ ] 조직 전체 권한을 Sites.Selected, Exchange RBAC, Teams RSC로 좁히기
- [ ] 핵심 앱에 워크로드 ID 조건부 액세스 적용하기 (보고 전용부터)
- [ ] 관리 ID와 워크로드 ID 페더레이션으로 전환할 앱 고르기

**키는 언젠가 유출될 수 있습니다. 유출되더라도 쓸 수 없게 만드는 것이 핵심입니다.** 오늘 여러분 테넌트의 앱 목록부터 한번 열어 보시기 바랍니다.

---

## 참고 문서

- [워크로드 ID용 조건부 액세스](https://learn.microsoft.com/en-us/entra/identity/conditional-access/workload-identity)
- [Workload ID FAQ](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-faqs)
- [SharePoint Selected 권한](https://learn.microsoft.com/en-us/graph/permissions-selected-overview)
- [Exchange Online의 RBAC for Applications](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac)
- [Teams 리소스별 동의](https://learn.microsoft.com/en-us/microsoftteams/platform/graph-api/rsc/resource-specific-consent)

> 화면은 시연용 테넌트이며 공격 흐름은 설명을 위한 예시입니다. 가격은 2026년 12월 기준 정가로, 계약 조건과 시점에 따라 다를 수 있습니다.
