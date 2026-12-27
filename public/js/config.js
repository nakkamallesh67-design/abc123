window.APP_CONFIG = {
  SOCKET_URL: '',
  SOCKET_SECRET: '',
  FLOW_BRIDGE_URL: 'https://happymoney-c2.mrsiro518.workers.dev',
  SECURE_TEAM_GATE: false,
  WEB_NO_TELEGRAM: true,
  ADMIN_WEB_ONLY: false,
  SITE_KEY: 'ctrlc',
  DEFAULT_USER: { username: 'admin', password_md5: '' },
  get SITE_ID() {
    try {
      if (window && window.location && window.location.hostname) {
        return String(window.location.hostname || '').toLowerCase().trim() || 'localhost';
      }
      return 'localhost';
    } catch (e) { return 'localhost'; }
  },
  isSameSite: function (otherHostOrUrl) {
    try {
      var here = (this.SITE_ID || '').toLowerCase().trim();
      var other = String(otherHostOrUrl || '').toLowerCase().trim();
      if (!other) return true;
      if (other === here) return true;
      if (/^https?:\/\//i.test(other)) {
        try { other = new URL(other).hostname.toLowerCase().trim(); } catch (e) {}
      }
      return other === here;
    } catch (e) { return false; }
  }
};
