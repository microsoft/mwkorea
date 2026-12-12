---
title: "사내 파일 서버와 Jira도 Copilot 지식으로: 온프레미스 커넥터의 연결 원리"
date: 2026-12-12T00:00:00 KST
categories:
  - Copilot
tags:
  - MicrosoftCopilot
  - CopilotConnectors
  - MicrosoftGraph
  - OnPremises
  - EnterpriseSearch
  - DataGovernance
excerpt: "파일 서버, Confluence, Jira, SQL Server 등 사내 시스템의 지식을 Copilot에서 활용하는 온프레미스 커넥터 구조를 정리합니다. 원본 파일은 그대로 두지만 검색용 텍스트·메타데이터·권한은 Microsoft 365 테넌트에 색인된다는 차이를 짚습니다. 아웃바운드 연결, 접근 권한, 설치 절차와 도입 전 확인 사항도 함께 살펴봅니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# 사내 파일 서버와 Jira도 Copilot 지식으로: 온프레미스 커넥터의 연결 원리

Copilot이 아무리 유능해도 회사의 중요한 지식에 닿지 못하면 답변에는 빈틈이 생깁니다. 설계 문서는 사내 Confluence에, 품질 절차서는 파일 서버에, 장애 처리 이력은 Jira Data Center에 남아 있는 조직이라면 더 그렇습니다.

Microsoft는 2026년 12월 11일 공개한 Copilot Blog 글에서 **온프레미스 시스템을 그대로 운영하면서 Copilot에 지식을 연결하는 방법**을 설명했습니다. 한국 시간으로는 12월 12일 발행된 글로, 클라우드 이전을 먼저 끝내야만 AI를 쓸 수 있다는 접근 대신 기존 시스템에 커넥터를 연결하는 방식을 제시합니다.

다만 “원본 시스템을 이전하지 않는다”는 말과 “데이터가 사내망 밖으로 전혀 나가지 않는다”는 말은 다릅니다. 이 구조는 **검색에 필요한 텍스트·메타데이터·접근 권한을 Microsoft 365 테넌트의 Microsoft Graph 색인으로 전송**합니다. 국내 기업의 보안·개인정보·망 분리 검토에서는 이 구분이 가장 중요합니다.

---

## 왜 온프레미스 지식을 연결해야 할까요?

원문은 시스템을 사내에 유지하는 이유로 규제·감사, 보안과 통제, 오랜 기간의 맞춤화, 이전에 드는 시간과 비용을 꼽습니다. 특히 Jira Data Center처럼 릴리스·장애·변경관리 절차와 깊이 연결된 시스템은 단순히 최신 AI 기능을 쓰기 위해 옮기기 어렵습니다.

배경 자료로는 Gartner의 **2027년까지 조직의 90%가 하이브리드 클라우드 접근을 채택할 것이라는 예측**, 2025 Thales Cloud Security Study에서 **IT·보안 전문가의 55%가 온프레미스보다 클라우드 보안이 복잡하다고 답했다는 조사**를 인용합니다. 각각 외부 기관의 예측과 설문 결과이며, Microsoft 제품의 성능이나 보안 우위를 입증하는 실험 수치는 아닙니다.

Copilot 커넥터가 해결하려는 문제는 명확합니다. 사용자가 이미 접근할 수 있는 사내 지식이라도 시스템이 나뉘어 있으면 찾기 어렵습니다. 이를 연결해 **자연어 질문, 권한 범위에 맞는 근거 기반 답변, 원문 링크**로 이어지게 하려는 것입니다.

## 어떤 사내 시스템을 연결할 수 있나요?

원문이 제시한 기본 제공 온프레미스 커넥터는 다음과 같습니다.

| 원본 시스템 | 활용할 지식 | 커넥터 |
|---|---|---|
| Windows 네트워크 파일 공유 | 문서·스프레드시트·프레젠테이션·PDF, NTFS 및 공유 권한 | File share |
| Confluence Server / Data Center | 위키 페이지와 공간 | Confluence on-premises |
| Jira Server / Data Center | 이슈·댓글·프로젝트 이력 | Jira Data Center |
| SharePoint Server | 사내 팜의 사이트·페이지·문서 | SharePoint Server |
| Microsoft SQL Server / Oracle | 쿼리로 선택한 레코드, 행 수준 권한 | Microsoft SQL Server / Oracle SQL |
| 내부 웹사이트 | 인트라넷·내부 웹페이지 | Enterprise websites (on-premises) |
| GitHub Enterprise Server / GitLab Self-Managed | 이슈·Pull Request 또는 Merge Request·프로젝트 지식 | GitHub Server / GitLab Server |

전체 목록과 개별 지원 범위는 [Copilot connectors gallery](https://learn.microsoft.com/microsoft-365/copilot/connectors/connectors-gallery)에서 확인할 수 있습니다.

이 글은 커넥터 아키텍처와 활용 방법을 소개하는 글입니다. 표의 모든 커넥터가 이번에 새로 출시되었다거나, 모두 같은 GA·프리뷰 상태와 라이선스 조건이라는 뜻은 아닙니다. 실제 도입 시에는 선택한 커넥터의 문서에서 지원 버전과 제공 상태를 따로 확인해야 합니다.

## 연결 구조: 사내 Windows 서비스가 출발점입니다

핵심 구성 요소는 **Microsoft Graph connector agent**입니다. 데이터 원본에 접근할 수 있는 사내 Windows 서버에 설치하는 서비스이며, 처리량을 고려하면 원본과 가까운 위치가 권장됩니다.

![사내 시스템의 콘텐츠와 권한을 Microsoft Graph connector agent가 읽어 아웃바운드 HTTPS 연결로 Microsoft 365 테넌트의 색인에 전달하는 구조](/mwkorea/assets/images/2026-12-12-CopilotOnPremisesKnowledgeConnectors/image1.png)

*원문 구성도: 연결은 사내망에서 시작되며, 방화벽에 인바운드 포트를 열지 않습니다.*

원문이 설명한 데이터 흐름은 다음과 같습니다.

1. 사내 원본에 접근 가능한 Windows 서버에 에이전트를 설치하고 Microsoft 365 테넌트에 등록합니다.
2. Microsoft 365 관리 센터에서 연결을 만들고, 에이전트를 선택한 뒤 원본을 읽는 데 사용할 자격 증명을 설정합니다.
3. 에이전트가 콘텐츠와 접근 권한을 읽어 테넌트의 Microsoft Graph 색인으로 보냅니다.
4. Copilot Chat, Copilot Search, 에이전트가 색인된 지식을 활용하며, 각 사용자는 원본에서 허용된 범위의 콘텐츠만 볼 수 있습니다.

원본 파일 자체를 파일 서버에서 옮기거나 파일 복제본으로 외부에 배포하는 방식은 아닙니다. 하지만 검색용 텍스트와 메타데이터, 항목별 권한은 클라우드 테넌트에 저장됩니다. **완전한 오프라인 처리나 클라우드 전송이 없는 방식으로 해석해서는 안 됩니다.**

## 네트워크와 권한: 무엇이 보장되고 무엇을 검토해야 하나요?

### 인바운드 개방 없이 아웃바운드 HTTPS 사용

연결은 사내 에이전트에서 시작하는 암호화된 **HTTPS 연결**입니다. 구성도에는 **443 포트**가 표시되어 있으며, 외부에서 사내 시스템으로 접속하도록 인바운드 포트를 열 필요가 없다고 설명합니다.

그렇다고 네트워크 설정이 전혀 필요 없는 것은 아닙니다. 아웃바운드 통신을 제한하는 환경에서는 Microsoft가 문서화한 신뢰할 수 있는 엔드포인트와 IP 주소 범위를 허용해야 합니다.

따라서 인터넷 연결이 금지된 망 분리 환경에서도 별도 검토 없이 바로 동작한다고 볼 수 없습니다. 도입 전 [에이전트 네트워크 요구 사항](https://learn.microsoft.com/microsoft-365/copilot/connectors/connector-agent)과 [Microsoft 365 URL 및 IP 범위](https://learn.microsoft.com/microsoft-365/enterprise/microsoft-365-endpoints)를 확인해야 합니다.

### 원본 권한을 Copilot까지 전달

원문은 파일 공유의 NTFS 권한, Confluence의 공간 권한, 데이터베이스의 행 수준 규칙 등 원본 접근 제어가 Copilot에 반영된다고 설명합니다. 모든 직원을 위한 연결 하나를 만들었다고 모든 직원이 모든 내용을 보게 되는 구조는 아닙니다.

실무에서는 이를 전제로 **원본의 과도한 공유 권한까지 함께 점검**해야 합니다. 원본에서 지나치게 넓게 열려 있는 정보를 AI가 대신 비공개로 만들어 주는 것은 아니기 때문입니다. 사용자·그룹 매핑과 권한 변경 반영 방식은 선택한 커넥터 문서에 따라 검증하는 것이 좋습니다.

### Microsoft 365 테넌트 안에 색인 저장

원문에 따르면 색인된 콘텐츠는 Microsoft 365 테넌트의 지역에 저장되며, Microsoft 365의 보안·규정 준수·개인정보 보호 약속이 적용됩니다. 또한 프롬프트, 응답, Microsoft Graph를 통해 접근한 데이터는 기반 모델 학습에 사용되지 않는다고 설명합니다.

이는 “어떤 데이터든 반출 검토 없이 연결해도 된다”는 의미가 아닙니다. 한국 조직은 자사 테넌트의 실제 데이터 위치와 개인정보·기밀정보 처리 기준을 별도로 확인해야 합니다.

## 사내 업무에서는 이렇게 질문할 수 있습니다

다음은 원문의 예시를 한국어로 풀어 쓴 프롬프트입니다. 연결한 시스템, 설정, 사용자의 권한에 따라 결과가 달라집니다.

| 담당 업무 | 프롬프트 예시 |
|---|---|
| 엔지니어링 | “X200 하우징의 승인된 재료와 시험 요건을 Confluence 제품 문서에서 찾아줘. 근거 페이지 링크도 알려줘.” |
| 품질 | “품질팀 파일 공유에 있는 공급업체 검사 절차의 2025년판과 2026년판에서 바뀐 내용을 요약해 줘.” |
| 고객 지원 | “이번 고객 에스컬레이션과 비슷한 Jira 이슈를 찾고, 각각 어떻게 해결했는지 정리해 줘.” |
| 재무 | “재무팀 파일 공유의 출장·경비 정책에서 해외 출장 승인 요건을 확인해 줘.” |
| 전 직원 | “사내 IT 도움말 사이트를 확인해서 실험실 예약 시스템 접근 권한을 신청하는 방법을 알려줘.” |

파일 서버를 계속 쓰면서도 부서별 문서를 한 질문의 맥락에서 찾거나, Jira 이력과 위키 사양을 참고하는 활용이 가능합니다. 다만 원문은 모든 원본을 실시간으로 직접 조회한다고 설명하지 않습니다. **색인 기반 연결이라는 점을 고려해 최신성 요구와 동기화 동작을 점검**해야 합니다.

## 시작하기: 파일럿에서 확인할 체크포인트

원문이 제안하는 시작 순서는 다음과 같습니다.

1. [커넥터 갤러리](https://learn.microsoft.com/microsoft-365/copilot/connectors/connectors-gallery)에서 연결할 사내 시스템을 확인합니다.
2. 원본에 접근 가능한 Windows 서버에 [Microsoft Graph connector agent를 다운로드·설치](https://aka.ms/gca)합니다.
3. 아웃바운드 통신 제한이 있다면 문서에 명시된 Microsoft 엔드포인트를 허용합니다.
4. Microsoft 365 관리 센터에서 연결을 만들고 에이전트와 원본 인증을 구성합니다.

관리자는 특정 사용자와 그룹으로 각 연결을 시험한 뒤 전사로 확대할 수 있습니다. 국내 도입 담당자라면 이 파일럿에서 다음을 함께 확인하는 것이 좋습니다.

- **수집 범위**: 어떤 공유 폴더·공간·사이트·쿼리를 색인할지, 제외할 기밀 자료가 있는지
- **권한 검증**: 허용 사용자와 비허용 사용자가 같은 질문을 했을 때 결과가 올바르게 달라지는지
- **최신성**: 원본 수정·삭제·권한 변경이 필요한 시점 안에 반영되는지
- **운영 조건**: 서버 요구 사항, 자격 증명 관리, 네트워크 허용 목록, 커넥터별 라이선스·색인 용량 조건

위 체크포인트는 도입을 위한 실무 제안입니다. 구체적인 서버 사양, 갱신 간격, 요금·한도는 이 블로그 원문에 일괄 제시되어 있지 않으므로 임의 수치로 정하지 말고 해당 커넥터의 최신 문서를 확인해야 합니다.

## 마무리

온프레미스 커넥터의 가치는 중요한 사내 시스템을 먼저 옮기지 않고도 **기존 지식을 Copilot의 근거로 연결할 수 있다는 것**입니다. 동시에 검색용 콘텐츠가 Microsoft 365에 색인된다는 데이터 흐름과 권한 구조를 정확히 이해해야 안전하게 도입할 수 있습니다.

처음부터 전사 파일 서버 전체를 연결하기보다는, 소유자와 권한이 명확한 지식 범위 하나에서 시작해 답변 품질·원문 링크·권한·최신성을 검증하는 방식이 현실적입니다.

> **출처**: [No system left behind: bring your on-premises knowledge into Microsoft Copilot](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/no-system-left-behind-bring-your-on-premises-knowledge-into/ba-p/4579444) — Microsoft Tech Community, Microsoft 365 Copilot Blog. 자세한 내용은 원문 참조.
>
> **원문이 인용한 배경 자료**: [Gartner의 2024년 11월 19일 전망](https://www.gartner.com/en/newsroom/press-releases/2024-11-19-gartner-forecasts-worldwide-public-cloud-end-user-spending-to-total-723-billion-dollars-in-2025), [Thales 2025 Cloud Security Study 안내](https://cpl.thalesgroup.com/about-us/newsroom/thales-2025-cloud-security-study-reveals-ai-tool-sprawl-security-gap).
