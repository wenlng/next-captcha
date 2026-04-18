const captchaStore = new Map();

function createCaptchaId() {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

function setCaptcha(captchaId, payload) {
  captchaStore.set(captchaId, {
    ...payload,
    timestamp: Date.now(),
  });
}

function getCaptcha(captchaId) {
  return captchaStore.get(captchaId);
}

function deleteCaptcha(captchaId) {
  captchaStore.delete(captchaId);
}

function isCaptchaExpired(captcha, ttlMs = 5 * 60 * 1000) {
  return !captcha || Date.now() - captcha.timestamp > ttlMs;
}

function cleanupExpiredCaptchas(ttlMs = 10 * 60 * 1000) {
  const now = Date.now();
  for (const [id, captcha] of captchaStore.entries()) {
    if (now - captcha.timestamp > ttlMs) {
      captchaStore.delete(id);
    }
  }
}

module.exports = {
  createCaptchaId,
  setCaptcha,
  getCaptcha,
  deleteCaptcha,
  isCaptchaExpired,
  cleanupExpiredCaptchas,
};
