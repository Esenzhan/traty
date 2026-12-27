// Shared parts of the guide pages (2026-12-12): language with a globe, theme
// button (system → light → dark, kept in this browser), the guides and links at
// the bottom. Each page calls TratySite.mount({ page, lang, langs }).
(function () {
  var TEXTS = {"kk": {"help": "Қолдау", "privacy": "Құпиялылық", "terms": "Шарттар", "guides": "Нұсқаулықтар", "applePay": "Apple Pay төлемінен кейінгі шығын", "notice": "Банк хабарламасындағы шығын", "theme": "Тақырып", "light": "Ашық", "dark": "Қараңғы", "auto": "Жүйелік", "language": "Тіл", "claude": "Claude-ты қосу", "chatgpt": "ChatGPT-ді қосу"}, "ru": {"help": "Поддержка", "privacy": "Конфиденциальность", "terms": "Условия", "guides": "Инструкции", "applePay": "Расход после Apple Pay", "notice": "Расход из уведомления банка", "theme": "Тема", "light": "Светлая", "dark": "Тёмная", "auto": "Системная", "language": "Язык", "claude": "Подключить Claude", "chatgpt": "Подключить ChatGPT"}, "en": {"help": "Support", "privacy": "Privacy", "terms": "Terms", "guides": "Guides", "applePay": "Expense after Apple Pay", "notice": "Expense from a bank notification", "theme": "Theme", "light": "Light", "dark": "Dark", "auto": "System", "language": "Language", "claude": "Connect Claude", "chatgpt": "Connect ChatGPT"}, "es": {"help": "Soporte", "privacy": "Privacidad", "terms": "Condiciones", "guides": "Guías", "applePay": "Gasto tras Apple Pay", "notice": "Gasto desde la notificación del banco", "theme": "Tema", "light": "Claro", "dark": "Oscuro", "auto": "Del sistema", "language": "Idioma", "claude": "Conectar Claude", "chatgpt": "Conectar ChatGPT"}, "pt": {"help": "Suporte", "privacy": "Privacidade", "terms": "Termos", "guides": "Guias", "applePay": "Gasto depois do Apple Pay", "notice": "Gasto pela notificação do banco", "theme": "Tema", "light": "Claro", "dark": "Escuro", "auto": "Do sistema", "language": "Idioma", "claude": "Conectar o Claude", "chatgpt": "Conectar o ChatGPT"}, "fr": {"help": "Assistance", "privacy": "Confidentialité", "terms": "Conditions", "guides": "Guides", "applePay": "Dépense après Apple Pay", "notice": "Dépense depuis la notification de la banque", "theme": "Thème", "light": "Clair", "dark": "Sombre", "auto": "Système", "language": "Langue", "claude": "Connecter Claude", "chatgpt": "Connecter ChatGPT"}, "de": {"help": "Support", "privacy": "Datenschutz", "terms": "Bedingungen", "guides": "Anleitungen", "applePay": "Ausgabe nach Apple Pay", "notice": "Ausgabe aus der Bankmitteilung", "theme": "Design", "light": "Hell", "dark": "Dunkel", "auto": "System", "language": "Sprache", "claude": "Claude verbinden", "chatgpt": "ChatGPT verbinden"}, "it": {"help": "Assistenza", "privacy": "Privacy", "terms": "Condizioni", "guides": "Guide", "applePay": "Spesa dopo Apple Pay", "notice": "Spesa dalla notifica della banca", "theme": "Tema", "light": "Chiaro", "dark": "Scuro", "auto": "Sistema", "language": "Lingua", "claude": "Collega Claude", "chatgpt": "Collega ChatGPT"}, "tr": {"help": "Destek", "privacy": "Gizlilik", "terms": "Koşullar", "guides": "Rehberler", "applePay": "Apple Pay'den sonra gider", "notice": "Banka bildiriminden gider", "theme": "Tema", "light": "Açık", "dark": "Koyu", "auto": "Sistem", "language": "Dil", "claude": "Claude'u bağla", "chatgpt": "ChatGPT'yi bağla"}, "pl": {"help": "Wsparcie", "privacy": "Prywatność", "terms": "Warunki", "guides": "Instrukcje", "applePay": "Wydatek po Apple Pay", "notice": "Wydatek z powiadomienia banku", "theme": "Motyw", "light": "Jasny", "dark": "Ciemny", "auto": "Systemowy", "language": "Język", "claude": "Połącz Claude", "chatgpt": "Połącz ChatGPT"}, "uk": {"help": "Підтримка", "privacy": "Конфіденційність", "terms": "Умови", "guides": "Інструкції", "applePay": "Витрата після Apple Pay", "notice": "Витрата зі сповіщення банку", "theme": "Тема", "light": "Світла", "dark": "Темна", "auto": "Системна", "language": "Мова", "claude": "Підключити Claude", "chatgpt": "Підключити ChatGPT"}, "uz": {"help": "Yordam", "privacy": "Maxfiylik", "terms": "Shartlar", "guides": "Qoʻllanmalar", "applePay": "Apple Pay’dan keyin xarajat", "notice": "Bank bildirishnomasidan xarajat", "theme": "Mavzu", "light": "Yorug‘", "dark": "Qorong‘i", "auto": "Tizim", "language": "Til", "claude": "Claude’ni ulash", "chatgpt": "ChatGPT’ni ulash"}, "ky": {"help": "Колдоо", "privacy": "Купуялык", "terms": "Шарттар", "guides": "Нускамалар", "applePay": "Apple Pay'ден кийинки чыгым", "notice": "Банк билдирмесинен чыгым", "theme": "Тема", "light": "Жарык", "dark": "Караңгы", "auto": "Системалык", "language": "Тил", "claude": "Claude'ду туташтыруу", "chatgpt": "ChatGPT'ни туташтыруу"}, "id": {"help": "Dukungan", "privacy": "Privasi", "terms": "Ketentuan", "guides": "Panduan", "applePay": "Pengeluaran setelah Apple Pay", "notice": "Pengeluaran dari notifikasi bank", "theme": "Tema", "light": "Terang", "dark": "Gelap", "auto": "Sistem", "language": "Bahasa", "claude": "Hubungkan Claude", "chatgpt": "Hubungkan ChatGPT"}, "vi": {"help": "Hỗ trợ", "privacy": "Quyền riêng tư", "terms": "Điều khoản", "guides": "Hướng dẫn", "applePay": "Khoản chi sau Apple Pay", "notice": "Khoản chi từ thông báo ngân hàng", "theme": "Giao diện", "light": "Sáng", "dark": "Tối", "auto": "Hệ thống", "language": "Ngôn ngữ", "claude": "Kết nối Claude", "chatgpt": "Kết nối ChatGPT"}, "th": {"help": "ช่วยเหลือ", "privacy": "ความเป็นส่วนตัว", "terms": "ข้อกำหนด", "guides": "คู่มือ", "applePay": "รายจ่ายหลัง Apple Pay", "notice": "รายจ่ายจากการแจ้งเตือนของธนาคาร", "theme": "ธีม", "light": "สว่าง", "dark": "มืด", "auto": "ตามระบบ", "language": "ภาษา", "claude": "เชื่อมต่อ Claude", "chatgpt": "เชื่อมต่อ ChatGPT"}, "hi": {"help": "सहायता", "privacy": "प्राइवेसी", "terms": "शर्तें", "guides": "गाइड", "applePay": "Apple Pay के बाद ख़र्च", "notice": "बैंक की सूचना से ख़र्च", "theme": "थीम", "light": "हल्की", "dark": "गहरी", "auto": "सिस्टम", "language": "भाषा", "claude": "Claude कनेक्ट करें", "chatgpt": "ChatGPT कनेक्ट करें"}, "ja": {"help": "サポート", "privacy": "プライバシー", "terms": "規約", "guides": "ガイド", "applePay": "Apple Payのあとの支出", "notice": "銀行の通知から支出", "theme": "テーマ", "light": "ライト", "dark": "ダーク", "auto": "システム", "language": "言語", "claude": "Claudeを接続", "chatgpt": "ChatGPTを接続"}, "ko": {"help": "지원", "privacy": "개인정보", "terms": "약관", "guides": "가이드", "applePay": "Apple Pay 후 지출", "notice": "은행 알림으로 지출", "theme": "테마", "light": "라이트", "dark": "다크", "auto": "시스템", "language": "언어", "claude": "Claude 연결", "chatgpt": "ChatGPT 연결"}, "zh": {"help": "支持", "privacy": "隐私", "terms": "条款", "guides": "使用指南", "applePay": "Apple Pay 后记支出", "notice": "从银行通知记支出", "theme": "主题", "light": "浅色", "dark": "深色", "auto": "跟随系统", "language": "语言", "claude": "连接 Claude", "chatgpt": "连接 ChatGPT"}};
  var NAMES = {"kk": "Қазақша", "ru": "Русский", "en": "English", "es": "Español", "pt": "Português", "fr": "Français", "de": "Deutsch", "it": "Italiano", "tr": "Türkçe", "pl": "Polski", "uk": "Українська", "uz": "Oʻzbekcha", "ky": "Кыргызча", "id": "Bahasa Indonesia", "vi": "Tiếng Việt", "th": "ไทย", "hi": "हिन्दी", "ja": "日本語", "ko": "한국어", "zh": "中文"};
  var ICON = {
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.7 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.7-3.8-9S9.4 5.6 12 3z"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4.5l3 3 3-3"/></svg>',
    auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>',
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
    applePay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 14.5h2"/></svg>',
    notice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>',
    claude: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5v6M12 14.5v6M3.5 12h6M14.5 12h6M6 6l4.2 4.2M13.8 13.8 18 18M18 6l-4.2 4.2M10.2 13.8 6 18"/></svg>',
    chatgpt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5a2.5 2.5 0 0 1 2.5-2.5h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z"/><path d="M8.5 10h7"/></svg>',
    arrow: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h6M6.5 3.5L9 6 6.5 8.5"/></svg>'
  };
  var GUIDES = [{ id: "applePay", href: "apple-pay.html" }, { id: "notice", href: "bank-notice.html" }, { id: "claude", href: "claude.html" }, { id: "chatgpt", href: "chatgpt.html" }];
  var ORDER = ["auto", "light", "dark"];
  function saved() { try { return localStorage.getItem("traty-theme") || "auto"; } catch (e) { return "auto"; } }
  var media = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  function isDark() { var m = saved(); return m === "dark" || (m === "auto" && !!(media && media.matches)); }
  function tell() { try { window.dispatchEvent(new Event("traty-theme")); } catch (e) {} }
  function apply(mode) {
    if (mode === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", mode);
    try { localStorage.setItem("traty-theme", mode); } catch (e) {}
    tell();
  }
  apply(saved());
  if (media) { if (media.addEventListener) media.addEventListener("change", tell); else if (media.addListener) media.addListener(tell); }
  window.TratySite = { isDark: isDark, mount: function (o) {
    var T = TEXTS[o.lang] || TEXTS.en;
    var langs = o.langs || Object.keys(NAMES);
    var brand = document.querySelector(".brand");
    var old = brand.querySelector(".lang, .langs"); if (old) old.remove();
    var tools = document.createElement("div"); tools.className = "tools";
    var pick = document.createElement("label"); pick.className = "langpick"; pick.title = T.language;
    pick.innerHTML = ICON.globe + "<span></span>" + ICON.chev;
    pick.querySelector("span").textContent = ({ kk: "ҚАЗ", ru: "РУС", en: "ENG" })[o.lang] || o.lang.toUpperCase();
    var sel = document.createElement("select"); sel.setAttribute("aria-label", T.language);
    langs.forEach(function (code) { var op = document.createElement("option"); op.value = code; op.textContent = NAMES[code]; if (code === o.lang) op.selected = true; sel.appendChild(op); });
    sel.onchange = function () { var q = new URLSearchParams(location.search); q.set("lang", sel.value); location.search = q.toString(); };
    pick.appendChild(sel);
    var btn = document.createElement("button"); btn.type = "button"; btn.className = "themebtn";
    function paint() { var m = saved(); btn.innerHTML = ICON[m]; btn.title = T.theme + ": " + T[m]; btn.setAttribute("aria-label", btn.title); }
    btn.onclick = function () { apply(ORDER[(ORDER.indexOf(saved()) + 1) % 3]); paint(); };
    paint();
    tools.appendChild(pick); tools.appendChild(btn); brand.appendChild(tools);
    var main = document.querySelector("main");
    var oldFoot = main.querySelector("footer"); if (oldFoot) oldFoot.remove();
    var box = document.createElement("section"); box.className = "guides";
    var h = document.createElement("h2"); h.textContent = T.guides; box.appendChild(h);
    var cards = document.createElement("div"); cards.className = "cards";
    GUIDES.forEach(function (g) {
      var here = g.id === o.page;
      var card = document.createElement(here ? "div" : "a");
      if (!here) card.href = g.href + "?lang=" + o.lang;
      card.innerHTML = '<span class="tile">' + ICON[g.id] + "</span><b></b>" + (here ? "" : "<em>" + ICON.arrow + "</em>");
      card.querySelector("b").textContent = T[g.id];
      cards.appendChild(card);
    });
    box.appendChild(cards); main.appendChild(box);
    var foot = document.createElement("footer"); foot.className = "site";
    [["privacy-policy.html", T.privacy], ["terms.html", T.terms], ["mailto:traty.help@gmail.com", T.help]].forEach(function (l) { var a = document.createElement("a"); a.href = l[0]; a.textContent = l[1]; foot.appendChild(a); });
    var c = document.createElement("p"); c.textContent = "© 2026 Traty"; foot.appendChild(c);
    main.appendChild(foot);
  } };
})();
