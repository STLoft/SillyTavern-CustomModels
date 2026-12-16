# Custom Models for SillyTavern

Add custom model names to SillyTavern's API model dropdowns, including Google AI Studio and Vertex AI.

Maintained by **STLoft**, based on [LenAnderson's Custom Models](https://github.com/LenAnderson/SillyTavern-CustomModels) and [zhongruichen's All Providers version](https://github.com/zhongruichen/SillyTavern-CustomModels-All-Providers).

## What this fork changes

- Restores the edit button and **Custom Models** group when SillyTavern rebuilds a model dropdown, including Vertex AI.
- Restores a saved custom model selection after the dropdown is rebuilt.
- Trims model names, removes blank lines, and deduplicates entries when saving.
- Supports opening the edit button with Enter or Space.

## Install

1. Open **Extensions → Install extension** in SillyTavern.
2. Paste this repository URL:

   ```text
   https://github.com/STLoft/SillyTavern-CustomModels
   ```

3. Install and reload SillyTavern.

Use only one copy of Custom Models at a time. Disable or uninstall the original extension and other Custom Models forks before enabling this one.

For a manual installation, place this repository in:

```text
SillyTavern/public/scripts/extensions/third-party/SillyTavern-CustomModels
```

The extension keeps the existing `customModels` settings key, so renaming the extension folder does not change where saved model names are stored. Back up your SillyTavern settings before switching installations.

## Use

1. Open your provider's API settings.
2. Click the pencil button next to the model dropdown.
3. Enter one model ID per line and click **Save**.
4. Select the model from the **Custom Models** group.

Use the exact model ID accepted by your provider. Adding an ID to the dropdown does not grant model access or add backend support. This extension does not modify API requests, credentials, or billing settings.

The provider list is inherited from the All Providers version. An edit button appears only where SillyTavern exposes a matching model dropdown; compatibility depends on your SillyTavern version and provider UI.

## 한국어 안내

실리태번의 모델 선택 목록에 원하는 모델 ID를 직접 추가하는 확장입니다. Vertex AI 등의 모델 선택창이 다시 그려질 때 사라지는 연필 버튼과 커스텀 모델 목록을 복구합니다.

1. **확장 → 확장 설치**에서 위 저장소 주소를 입력하고 설치한 뒤 새로고침하세요.
2. API 설정의 모델명 옆 **연필 버튼**을 누르세요.
3. 모델 ID를 한 줄에 하나씩 입력하고 **Save**를 누르세요.
4. **Custom Models** 그룹에서 사용할 모델을 선택하세요.

기존 Custom Models 확장이나 다른 포크와 동시에 활성화하지 마세요. 기존 설정은 동일한 `customModels` 키를 사용합니다. 모델 ID를 추가해도 제공자의 사용 권한이나 실리태번 백엔드 지원이 생기는 것은 아닙니다.

## Credits and licensing

- **LenAnderson** — original Custom Models extension.
- **zhongruichen** — All Providers version used as the basis for this implementation.
- **STLoft** — maintenance of this fork, including the Vertex UI restoration changes.

No explicit license file was found in either upstream repository when this fork was prepared. This fork does not add a license for upstream code or claim ownership of it. GitHub's permission to view and fork public repositories does not establish a general permission to redistribute or relicense their contents. See [GitHub's licensing guidance](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository).
