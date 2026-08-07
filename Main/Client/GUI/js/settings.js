function getId(name) {
    const val = document.getElementById(name);
    if (!val) throw new Error(`Element Id #${name}`);
    return val;
}

function normalizeKey(label) {
    return label.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export async function initSettings({ signal }) {
    const abortCheck = () => {
        if (signal?.aborted) throw new Error("initSettings");
    };

    const STORAGE_KEY = "socialife-user-settings";

    let toggle = null;
    let checkItems = null;
    let saveButton = null;
    let statusMessage = null;
    let currentState = { darkMode: false, checks: {} };
    let dirty = false;

    const setToggleState = (value) => {
        if (!toggle) return;

        toggle.classList.toggle('active', value);
        toggle.setAttribute('aria-pressed', String(value));
    };

    const updateSaveUi = () => {
        if (!saveButton || !statusMessage) return;

        saveButton.disabled = !dirty;
        saveButton.textContent = dirty ? 'Save changes' : 'Saved';
        statusMessage.textContent = dirty ? 'You have unsaved changes.' : 'All changes saved.';
        statusMessage.style.opacity = dirty ? '1' : '0.75';
    };

    const getStateFromDom = () => {
        const state = {
            darkMode: toggle ? toggle.classList.contains('active') : false,
            checks: {}
        };

        if (!checkItems) return state;

        checkItems.forEach((item, index) => {
            const label = item.querySelector('.check-label')?.textContent?.trim() || `option-${index + 1}`;
            const key = normalizeKey(label);
            const box = item.querySelector('.check-box');
            state.checks[key] = box ? box.classList.contains('checked') : false;
        });

        return state;
    };

    const applyStateToDom = (state) => {
        const normalizedState = {
            darkMode: Boolean(state?.darkMode),
            checks: state?.checks || {}
        };

        setToggleState(normalizedState.darkMode);

        if (!checkItems) return;

        checkItems.forEach((item, index) => {
            const label = item.querySelector('.check-label')?.textContent?.trim() || `option-${index + 1}`;
            const key = normalizeKey(label);
            const box = item.querySelector('.check-box');
            if (!box) return;

            const checked = normalizedState.checks[key] !== undefined
                ? normalizedState.checks[key]
                : box.classList.contains('checked');

            box.classList.toggle('checked', checked);
            box.textContent = checked ? '✓' : '';
        });

        currentState = normalizedState;
    };

    const markDirty = () => {
        dirty = true;
        updateSaveUi();
    };

    const saveChanges = () => {
        currentState = getStateFromDom();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(currentState));
        dirty = false;
        updateSaveUi();
        if (statusMessage) {
            statusMessage.textContent = 'Settings saved locally.';
        }
    };

    const toggleClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const nextValue = !toggle.classList.contains('active');
        setToggleState(nextValue);
        markDirty();
    };

    const toggleKeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.currentTarget.click();
        }
    };

    const checkboxListener = (e) => {
        const item = e.currentTarget;
        const box = item.querySelector('.check-box');
        if (!box) return;

        const nextValue = !box.classList.contains('checked');
        box.classList.toggle('checked', nextValue);
        box.textContent = nextValue ? '✓' : '';
        markDirty();
    };

    const createSaveUi = () => {
        const host = document.getElementById('settings') || document.querySelector('.settings-body');
        if (!host) return;

        const existingPanel = document.getElementById('settings-save-panel');
        if (existingPanel) {
            saveButton = existingPanel.querySelector('button');
            statusMessage = existingPanel.querySelector('span');
            return;
        }

        const panel = document.createElement('div');
        panel.id = 'settings-save-panel';
        panel.style.display = 'flex';
        panel.style.justifyContent = 'space-between';
        panel.style.alignItems = 'center';
        panel.style.gap = '12px';
        panel.style.marginTop = '18px';
        panel.style.padding = '12px 14px';
        panel.style.border = '1px solid #e4e6eb';
        panel.style.borderRadius = '12px';
        panel.style.background = '#f8fafc';

        const button = document.createElement('button');
        button.type = 'button';
        button.id = 'saveSettingsButton';
        button.textContent = 'Save changes';
        button.style.border = 'none';
        button.style.borderRadius = '999px';
        button.style.background = '#1877f2';
        button.style.color = '#fff';
        button.style.padding = '9px 14px';
        button.style.cursor = 'pointer';
        button.style.fontWeight = '600';

        const label = document.createElement('span');
        label.id = 'settings-save-status';
        label.textContent = 'You have unsaved changes.';
        label.style.fontSize = '13px';
        label.style.color = '#65676b';

        button.addEventListener('click', saveChanges);
        panel.appendChild(button);
        panel.appendChild(label);
        host.appendChild(panel);

        saveButton = button;
        statusMessage = label;
        updateSaveUi();
    };

    try {
        abortCheck();

        createSaveUi();

        try {
            toggle = getId('darkModeToggle');
            toggle.addEventListener('click', toggleClick);
            toggle.addEventListener('keydown', toggleKeydown);
        } catch (error) {
            console.error(error);
        }

        checkItems = document.querySelectorAll('.check-item');
        checkItems.forEach((item) => {
            item.addEventListener('click', checkboxListener);
        });

        const savedSettings = localStorage.getItem(STORAGE_KEY);
        if (savedSettings) {
            try {
                applyStateToDom(JSON.parse(savedSettings));
                currentState = JSON.parse(savedSettings);
                dirty = false;
            } catch (error) {
                console.error('Unable to restore saved settings', error);
            }
        } else {
            currentState = getStateFromDom();
        }

        updateSaveUi();

        signal?.addEventListener('abort', () => {
            if (toggle) {
                toggle.removeEventListener('click', toggleClick);
                toggle.removeEventListener('keydown', toggleKeydown);
            }

            checkItems.forEach((item) => {
                item.removeEventListener('click', checkboxListener);
            });

            if (saveButton) {
                saveButton.removeEventListener('click', saveChanges);
            }
        });

        abortCheck();
        console.log("Settings fully rendered");
    } catch (error) {
        if (error.message === "initSettings") {
            console.error("Profile Aborted mid-session");
        } else {
            console.error(error);
        }
    }
}