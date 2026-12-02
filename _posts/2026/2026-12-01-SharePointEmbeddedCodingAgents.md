---
title: "SharePoint Embedded 개발, 코딩 에이전트와 MCP로 시작하는 문서 앱 PoC"
date: 2026-12-01T00:00:00 KST
categories:
  - Copilot
tags:
  - SharePointEmbedded
  - GitHubCopilot
  - CodingAgents
  - MCP
  - MicrosoftGraph
  - MicrosoftEntraID
  - Preview
excerpt: "프리뷰 SharePoint Embedded MCP server는 코딩 에이전트가 리소스 준비부터 샘플 앱 구성, 콘텐츠 작업과 배포까지 돕도록 연결합니다. Node.js 22 이상 등 시작 조건과 인증 모드, 별도 콘텐츠 동의, 컨테이너 생성의 보안 전제를 함께 정리합니다."
header:
  overlay_image: assets/images/header/Microsoft365-Copilot-KeyArt-Productivity-6K-01.png
  overlay_filter: 0.5
toc: true
toc_sticky: true
classes: wide
author: 최정우
---

# SharePoint Embedded 개발, 코딩 에이전트와 MCP로 시작하는 문서 앱 PoC

문서 중심 업무 앱을 만들 때 어려운 부분은 화면 개발만이 아닙니다. 앱 등록, 저장 공간 구성, 권한, 과금 연결, 샘플 데이터와 배포까지 이어지는 준비 작업이 필요합니다. 포털과 명령줄을 오가며 이 단계를 맞추는 데 상당한 노력이 들어갑니다.

Microsoft 365 Developer Blog는 2026년 12월 1일 **SharePoint Embedded MCP server**를 코딩 에이전트에 연결해 이러한 개발 작업을 자연어로 진행하는 방법을 소개했습니다. SharePoint Embedded는 사용자 정의 앱에 API 중심 문서 저장과 Microsoft 365 협업 기능을 제공하며, MCP server는 이를 개발 도구와 연결하는 역할을 합니다.

중요한 전제는 **MCP server가 프리뷰 오픈소스 개발 도구라는 점**입니다. 코딩 에이전트가 아이디어에서 PoC까지 여러 단계를 도울 수 있지만, 결과는 프로젝트와 도구, 환경에 따라 달라집니다. 운영 환경의 설계와 보안 검토까지 자동으로 보장하는 기능은 아닙니다.

---

## 무엇을 에이전트에게 맡길 수 있나요?

MCP는 Model Context Protocol의 약자입니다. 이 서버를 등록하면 호환되는 코딩 에이전트가 사용자의 요청에 맞춰 SharePoint Embedded 관련 도구를 호출할 수 있습니다.

| 작업 영역 | 원문이 소개한 지원 범위 |
|---|---|
| 리소스 준비 | Owning application, container type, 등록, container 생성·관리 |
| 과금 구성 | Standard container type을 Azure 구독과 리소스 그룹에 연결 |
| 앱 구성과 실행 | Reference app 생성, 설정 채우기, 샘플 콘텐츠 구성, 로컬 실행 |
| 콘텐츠 작업 | 별도 명시적 동의 후 파일 업로드, 폴더 생성, 검색, 미리 보기, 공유 관리 |
| 컨테이너 운영 | 권한 설정과 보관, 복원, 삭제 |
| 배포 | 생성된 reference application을 Azure에 배포 |
| 문서 확인 | Microsoft Learn MCP server를 통해 공식 SharePoint Embedded·Microsoft Graph 문서 검색·조회 |

예를 들어 컨테이너 유형 목록을 확인하거나, 특정 앱을 위한 trial container type을 만들거나, SharePoint Embedded 앱을 준비하고 React 샘플을 구성해 달라고 요청할 수 있습니다.

이때 **자연어로 요청한다는 것은 권한과 과금의 의미가 사라진다는 뜻이 아닙니다.** 특히 Standard 과금 연결, 리소스 삭제, 공유 변경은 개발 담당자가 실행 범위를 검토해야 하는 작업입니다.

## 시작 전 준비 사항

블로그가 제시한 전제조건은 다음과 같습니다.

- **Node.js 22 이상**
- **Azure CLI**
- **Microsoft 365 테넌트에 대한 관리자 접근 권한**
- **MCP 호환 클라이언트**

지원 클라이언트 예시로 GitHub Copilot in Visual Studio Code 또는 CLI, Claude Desktop, Cursor, Azure AI Foundry가 소개됩니다. 원문은 Microsoft Learn에 Visual Studio, Claude Code, Codex CLI 구성 안내도 있다고 설명합니다.

서버는 npm 패키지 **`@microsoft/spe-mcp`**로 배포되고 개발자 컴퓨터에서 로컬로 실행됩니다. stdio transport를 지원하는 클라이언트에서는 다음 실행 명령을 서버 구성에 사용할 수 있습니다.

```console
npx -y @microsoft/spe-mcp start
```

이는 **설정 예시**이며, 실행만으로 앱 구성이나 운영 배포가 완료되는 것은 아닙니다. 클라이언트별 MCP 등록 위치와 인증 절차를 따로 확인해야 합니다.

## Visual Studio Code 구성 예시

2026년 12월 2일 확인한 [Microsoft Learn의 설치 안내](https://learn.microsoft.com/en-us/sharepoint/dev/embedded/build/sharepoint-embedded-mcp-server#install-and-configure)는 작업 공간의 `.vscode/mcp.json`에 다음 서버 항목을 추가하는 예시를 제공합니다.

```json
{
  "servers": {
    "spe": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@microsoft/spe-mcp", "start"]
    }
  }
}
```

같은 문서는 Azure 구독이 없는 Microsoft 365 전용 테넌트에서도 로그인할 수 있도록 다음 Azure CLI 명령을 안내합니다.

```console
az login --allow-no-subscriptions
```

블로그는 큰 흐름을 설명하고, 위 구성과 로그인 명령은 확인 시점의 공식 문서로 보완한 세부사항입니다. **`-y`는 npx 실행 확인을 줄이는 옵션일 뿐, Microsoft 365 인증 동의나 콘텐츠 접근 동의를 생략하는 옵션이 아닙니다.** 실제 도입에서는 관리자가 필요한 로그인·동의 절차를 수행해야 합니다.

## 인증 모드는 두 가지입니다

| 모드 | 특징 |
|---|---|
| Bootstrap mode | Azure CLI 세션으로 control-plane 작업을 수행하고, 필요할 때 owning Microsoft Entra ID application을 준비. 시작 전에 해당 앱 등록을 직접 만들 필요가 없어 원문이 권장하는 시작 방식 |
| Pre-provisioned app mode | 미리 준비한 앱을 사용. 앱 ID와 테넌트 ID, 필요한 권한과 인증 설정을 확인해야 함 |

Microsoft Learn은 pre-provisioned 모드의 public-client 앱에 관리자 동의된 delegated 권한 **`FileStorageContainer.Selected`**, **`FileStorageContainerType.Manage.All`**, **`FileStorageContainerTypeReg.Manage.All`**이 필요하다고 설명합니다. 기존 앱을 재사용한다면 ID를 지정하는 것만으로 준비가 끝났다고 판단하면 안 됩니다.

공식 문서는 MCP 서버의 대화형 로그인에 사용할 `http://localhost` redirect URI, React SPA의 로컬·배포 URL, 별도 C# 웹 앱 등록의 redirect URI도 구분합니다. 생성된 앱의 구조에 맞게 확인하고, 별도 C# 앱의 redirect URI를 owning app 등록에 잘못 추가하지 않도록 주의해야 합니다.

또한 bootstrap 모드의 첫 SharePoint Embedded 호출에는 일회성 동의를 위한 브라우저가 열릴 수 있습니다. **대화형 개발 시작 절차를 그대로 승인 없는 무인 자동화에 적용해서는 안 됩니다.**

## 도구 범위와 콘텐츠 동의를 따로 관리하세요

원문은 에이전트의 동작 범위를 제한하는 두 가지 제어를 소개합니다.

**Read-only mode**는 읽기, 목록, 조회, 검색 도구만 노출하고 변경 작업을 거부합니다. **Tool profiles**는 `readOnly`, `docsOnly`, `provisioning`, `content`, `admin` 같은 프로필이나 개별 도구 선택으로 노출 범위를 좁힙니다.

공식 문서에서는 각각 **`--read-only`**, **`--tools`** 플래그 또는 대응하는 환경 변수로 구성할 수 있다고 안내합니다.

특히 **콘텐츠 작업에는 별도의 명시적 동의가 필요합니다.** MCP 서버를 등록하거나 리소스 준비 권한을 얻었다는 이유만으로 컨테이너 안의 문서를 읽고 변경할 수 있다고 가정하면 안 됩니다.

한국 조직의 PoC에서는 처음부터 모든 관리·콘텐츠 도구를 열기보다, 문서 조회와 환경 확인부터 시작하고 필요한 작업에 맞춰 범위를 확대하는 방식을 검토할 수 있습니다. 이는 운영 제안이며, 최소 권한과 별도 동의라는 원문의 원칙을 적용한 것입니다.

## Microsoft Graph 권한만으로는 충분하지 않습니다

에이전트를 사용해도 SharePoint Embedded의 기본 보안 모델은 그대로입니다. 접근에는 다음 요소를 함께 고려해야 합니다.

- **Microsoft Graph permissions**
- **Container type application permissions**
- **Delegated access인 경우 개별 container에 대한 사용자 권한**

따라서 **Microsoft Graph 권한만 부여했다고 container 접근이 허용되는 것은 아닙니다.** 사용자를 대신하는 작업에는 가능한 경우 delegated access를 사용하고, 사용자 대신 수행하지 않는 백그라운드 작업에는 app-only access를 검토하되 최소 권한을 적용하라는 것이 원문의 안내입니다.

더 중요한 아키텍처 조건도 있습니다. **컨테이너 생성에는 자격 증명을 안전하게 보관할 수 있는 confidential client가 필요합니다.** SPA, 모바일 앱, 데스크톱 앱 같은 public client에서 컨테이너 생성을 직접 처리하는 구조로 설계하지 말고, 안전한 백엔드를 통해 처리해야 합니다.

MCP 서버 인증 설명에 public-client 앱이 등장하는 것과, 실제 앱의 컨테이너 생성에 confidential client가 필요하다는 설명은 서로 다른 맥락입니다. 둘을 혼동해 프런트엔드에 비밀 자격 증명을 넣으면 안 됩니다.

## PoC부터 운영 검토까지의 진행 순서

1. **개발 환경과 서버를 준비합니다.** 전제조건을 확인하고 사용할 코딩 에이전트에 MCP 서버를 등록합니다.
2. **인증과 허용 도구를 결정합니다.** 시작 모드, 권한, 별도 콘텐츠 동의, 도구 노출 범위를 정합니다.
3. **Trial 리소스와 샘플 앱으로 흐름을 검증합니다.** 컨테이너 유형 확인, 앱 준비, React 샘플 구성 등 작은 목표로 시작합니다.
4. **앱의 보안 모델을 확인합니다.** Graph·container type·사용자 권한의 조합과 confidential-client 백엔드 경로를 검토합니다.
5. **과금과 배포를 별도 판단합니다.** Standard 과금 연결과 Azure 배포 전에 구독·리소스 그룹, 변경 영향과 운영 요구사항을 확인합니다.

원문이 연결한 [end-to-end build guidance](https://learn.microsoft.com/sharepoint/dev/embedded/build/build-app-end-to-end)와 [authentication and permissions 안내](https://learn.microsoft.com/sharepoint/dev/embedded/plan/authentication-permissions)를 함께 읽으면, 샘플이 실행되는 것과 운영에 적합한 앱이 완성되는 것의 차이를 점검할 수 있습니다.

블로그는 ESPC26의 관련 세션도 소개했습니다. James Eccles와 Shreyas Saravanan이 참여하는 **Modernize Legacy Systems for the Copilot Era with SharePoint Embedded**의 안내 시각은 **2026년 12월 1일 15:15 CET**, 한국 시간으로는 **같은 날 23:15 KST**입니다. 이 글 작성 시점에는 지난 일정이며, 원문 본문에 실제 데모 영상 임베드나 녹화 링크는 제시되어 있지 않습니다.

## 마무리

SharePoint Embedded MCP server의 가치는 문서 앱 개발에 필요한 준비 작업을 코딩 에이전트와 함께 이어 갈 수 있다는 데 있습니다. 개발자는 포털 조작과 명령 조합을 줄이고, 사용자 경험과 문서 업무의 설계에 더 집중할 수 있습니다.

다만 **프리뷰 상태, 별도 콘텐츠 동의, 최소 권한, confidential-client 요구사항은 개발 편의와 별개로 유지되는 조건**입니다. 자연어로 실행 흐름을 단순화하되, 권한과 과금, 운영 설계를 함께 검토하는 것이 안전한 도입의 출발점입니다.

> **출처**: [Accelerate SharePoint Embedded development with coding agents — Microsoft 365 Developer Blog](https://devblogs.microsoft.com/microsoft365dev/accelerate-sharepoint-embedded-development-with-coding-agents/), Steve Pucelik, 2026년 12월 1일.
>
> **보완 문서**: [Use the MCP server to build apps with a coding agent — Microsoft Learn](https://learn.microsoft.com/en-us/sharepoint/dev/embedded/build/sharepoint-embedded-mcp-server), 2026년 12월 2일 확인. 블로그 발표 내용과 확인 시점의 구성·인증 안내를 구분해 정리했습니다.
>
> 자세한 내용은 원문 참조.
