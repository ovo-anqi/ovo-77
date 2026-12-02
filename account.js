// OVO 安全基地 · 共享账户模块（localStorage 单一数据源）
(function () {
  var KEY = 'ovoAccount';
  var DEFAULT_CREDITS = 0;

  function save(a) {
    try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {}
  }

  function load() {
    var a = null;
    try { a = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { a = null; }
    if (!a || typeof a !== 'object') {
      a = { credits: DEFAULT_CREDITS, items: [] };
      try {
        var legacy = JSON.parse(localStorage.getItem('userItems') || '[]');
        if (Array.isArray(legacy)) a.items = legacy.slice();
      } catch (e) {}
      save(a);
    }
    if (!Array.isArray(a.items)) a.items = [];
    if (typeof a.credits !== 'number' || !isFinite(a.credits)) a.credits = DEFAULT_CREDITS;
    return a;
  }

  window.OVO = {
    DEFAULT_CREDITS: DEFAULT_CREDITS,
    getAccount: load,
    getCredits: function () { return load().credits; },
    getItems: function () { return load().items; },
    addCredits: function (n) {
      var a = load();
      a.credits += n;
      save(a);
      return a.credits;
    },
    spendCredits: function (n) {
      var a = load();
      if (a.credits < n) return null;
      a.credits -= n;
      save(a);
      return a.credits;
    },
    reset: function () {
      try {
        localStorage.removeItem(KEY);
        localStorage.removeItem('userItems');
      } catch (e) {}
      return load();
    },
    addItem: function (id) {
      var a = load();
      if (a.items.indexOf(id) === -1) a.items.push(id);
      save(a);
      return a.items;
    }
  };
})();
