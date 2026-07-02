const PREFIX = 'rewritten_ai_';

export function saveMessages(mode, messages) {
  try {
    localStorage.setItem(`${PREFIX}${mode}_messages`, JSON.stringify(messages));
  } catch (e) {}
}

export function loadMessages(mode) {
  try {
    const data = localStorage.getItem(`${PREFIX}${mode}_messages`);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

export function clearMessages(mode) {
  try {
    localStorage.removeItem(`${PREFIX}${mode}_messages`);
  } catch (e) {}
}

export function getModelPreference() {
  try {
    return localStorage.getItem(`${PREFIX}model_quality`) || 'standard';
  } catch (e) {
    return 'standard';
  }
}

export function setModelPreference(val) {
  try {
    localStorage.setItem(`${PREFIX}model_quality`, val);
  } catch (e) {}
}

export function hasSeenBoot() {
  try {
    return sessionStorage.getItem(`${PREFIX}booted`) === 'true';
  } catch (e) {
    return false;
  }
}

export function setBooted() {
  try {
    sessionStorage.setItem(`${PREFIX}booted`, 'true');
  } catch (e) {}
}