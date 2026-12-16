import { saveSettingsDebounced } from '../../../../script.js';
import { extension_settings } from '../../../extensions.js';

const supportedProviders = [
    'openai', 'claude', 'windowai', 'aimlapi', 'openrouter', 'ai21', 'scale',
    'makersuite', 'vertexai', 'mistralai', 'custom', 'cohere', 'perplexity',
    'groq', '01ai', 'nanogpt', 'deepseek', 'xai', 'pollinations', 'novelai',
    'koboldai', 'textgenerationwebui', 'horde', 'anthropic', 'together',
];

const defaultSettings = { provider: {} };
for (const provider of supportedProviders) {
    defaultSettings.provider[provider] = [];
    defaultSettings[`${provider}_model`] = undefined;
}

const settings = { ...defaultSettings };
Object.assign(settings, extension_settings.customModels ?? {});
settings.provider ??= {};

for (const provider of supportedProviders) {
    if (!Array.isArray(settings.provider[provider])) settings.provider[provider] = [];
}

let popupCaller;
let popupType;
let popupResult;
try {
    const popup = await import('../../../popup.js');
    popupCaller = popup.callGenericPopup;
    popupType = popup.POPUP_TYPE;
    popupResult = popup.POPUP_RESULT;
} catch {
    popupCaller = (await import('../../../../script.js')).callPopup;
    popupType = { TEXT: 1 };
    popupResult = { AFFIRMATIVE: 1 };
}

function saveSettings() {
    extension_settings.customModels = settings;
    saveSettingsDebounced();
}

function findHeader(select) {
    const parent = select.parentElement;
    if (!parent) return null;
    const ownHeader = parent.querySelector(':scope > h4') ?? parent.querySelector('h4');
    if (ownHeader) return ownHeader;
    return parent.previousElementSibling?.matches('h4') ? parent.previousElementSibling : null;
}

function populateOptGroup(select, provider) {
    let group = select.querySelector(`optgroup[data-stcm-provider="${provider}"]`);
    if (!group) {
        group = document.createElement('optgroup');
        group.label = 'Custom Models';
        group.dataset.stcmProvider = provider;
        select.insertBefore(group, select.firstChild);
    }

    const models = settings.provider[provider];
    const signature = JSON.stringify(models);
    if (group.dataset.stcmModels === signature) return;

    group.replaceChildren(...models.map((model) => {
        const option = document.createElement('option');
        option.value = model;
        option.textContent = model;
        return option;
    }));
    group.dataset.stcmModels = signature;
}

async function editModels(provider, select) {
    const models = settings.provider[provider];
    const dom = document.createElement('div');

    const header = document.createElement('h3');
    header.textContent = `Custom Models: ${provider}`;
    dom.append(header);

    const hint = document.createElement('small');
    hint.textContent = '모델명을 한 줄에 하나씩 입력하세요.';
    dom.append(hint);

    const input = document.createElement('textarea');
    input.classList.add('text_pole');
    input.rows = 20;
    input.value = models.join('\n');
    dom.append(input);

    const result = await popupCaller(dom, popupType.TEXT, null, { okButton: 'Save' });
    if (result !== popupResult.AFFIRMATIVE) return;

    const nextModels = [...new Set(input.value
        .split(/\r?\n/)
        .map((model) => model.trim())
        .filter(Boolean))];

    models.splice(0, models.length, ...nextModels);
    saveSettings();
    populateOptGroup(select, provider);

    const savedModel = settings[`${provider}_model`];
    if (savedModel && models.includes(savedModel)) {
        select.value = savedModel;
        select.dispatchEvent(new Event('change', { bubbles: true }));
    }
}

function installProvider(provider) {
    const select = document.querySelector(`#model_${provider}_select`);
    if (!(select instanceof HTMLSelectElement)) return;

    populateOptGroup(select, provider);

    if (select.dataset.stcmBound !== 'true') {
        select.dataset.stcmBound = 'true';
        select.addEventListener('change', () => {
            if (settings[`${provider}_model`] === select.value) return;
            settings[`${provider}_model`] = select.value;
            saveSettings();
        });
    }

    const header = findHeader(select);
    if (header && !header.querySelector(`.stcm--btn[data-stcm-provider="${provider}"]`)) {
        const button = document.createElement('div');
        button.classList.add('stcm--btn', 'menu_button', 'fa-solid', 'fa-fw', 'fa-pen-to-square');
        button.dataset.stcmProvider = provider;
        button.title = 'Edit custom models';
        button.setAttribute('role', 'button');
        button.setAttribute('tabindex', '0');
        button.addEventListener('click', () => editModels(provider, select));
        button.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                editModels(provider, select);
            }
        });
        header.append(button);
    }

    const savedModel = settings[`${provider}_model`];
    if (savedModel && settings.provider[provider].includes(savedModel) && select.value !== savedModel) {
        select.value = savedModel;
    }
}

let scanTimer;
function scheduleScan() {
    clearTimeout(scanTimer);
    scanTimer = setTimeout(() => {
        for (const provider of supportedProviders) installProvider(provider);
    }, 50);
}

const observer = new MutationObserver(scheduleScan);
observer.observe(document.body, { childList: true, subtree: true });
scheduleScan();
