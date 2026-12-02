/* 路由、章節渲染、進度、搜尋 */
(function () {
  var S = window.STUDY;
  var view = document.getElementById("view");
  var nav = document.getElementById("nav");
  var crumb = document.getElementById("crumb");

  function el(t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h !== undefined) d.innerHTML = h; return d; }
  function strip(html) { var d = document.createElement("div"); d.innerHTML = html; return d.textContent || ""; }

  /* 章節名稱對照（給題庫／卡片顯示用） */
  var MAP = {};
  S.sections.forEach(function (s) { MAP[s.id] = s.tag + "｜" + s.title; });
  window.secName = function (id) { return MAP[id] || id; };

  /* ---------- 側欄 ---------- */
  function buildNav() {
    nav.innerHTML = "";
    var g0 = el("div", "grp", "開始");
    nav.appendChild(g0);
    nav.appendChild(navLink("#/", "首頁與進度", "●", false));
    var g1 = el("div", "grp", "章節");
    nav.appendChild(g1);
    S.sections.forEach(function (s) {
      nav.appendChild(navLink("#/s/" + s.id, s.title, s.num, Store.isRead(s.id)));
    });
    var g2 = el("div", "grp", "練習");
    nav.appendChild(g2);
    nav.appendChild(navLink("#/quiz", "題庫（" + STUDY.quiz.length + " 題）", "◆", false));
    nav.appendChild(navLink("#/cards", "單字卡", "▣", false));
    nav.appendChild(navLink("#/weak", "弱點本", "!", false));
  }
  function navLink(href, text, mark, done) {
    var a = el("a", (done ? "done" : ""), '<span class="ii">' + mark + "</span><span>" + text + "</span>");
    a.href = href;
    a.dataset.href = href;
    return a;
  }
  function paintNav(active) {
    Array.prototype.forEach.call(nav.querySelectorAll("a"), function (a) {
      a.classList.toggle("on", a.dataset.href === active);
      var href = a.dataset.href;
      if (href && href.indexOf("#/s/") === 0) {
        a.classList.toggle("done", Store.isRead(href.slice(4)));
      }
    });
  }

  function progressMini() {
    var total = S.sections.length, done = 0;
    S.sections.forEach(function (s) { if (Store.isRead(s.id)) done++; });
    document.getElementById("pm-num").textContent = done + " / " + total;
    document.getElementById("pm-fill").style.width = Math.round(done / total * 100) + "%";
    return { done: done, total: total };
  }

  /* ---------- block 渲染 ---------- */
  function renderBlock(b) {
    if (b.t === "h3") return el("div", "blk", "<h3>" + b.x + "</h3>");
    if (b.t === "p") return el("div", "blk", "<p>" + b.x + "</p>");
    if (b.t === "list") {
      var ul = el("ul");
      b.items.forEach(function (it) { ul.appendChild(el("li", null, it)); });
      return wrapBlk(ul);
    }
    if (b.t === "code") {
      var cb = el("div", "codeblk");
      if (b.cap) cb.appendChild(el("div", "cap", b.cap));
      cb.appendChild(el("pre", null, "<code>" + window.hlCS(b.src) + "</code>"));
      return cb;
    }
    if (b.t === "table") {
      var tw = el("div", "tw");
      var t = el("table");
      var thead = el("thead"), tr = el("tr");
      b.head.forEach(function (h) { tr.appendChild(el("th", null, h)); });
      thead.appendChild(tr); t.appendChild(thead);
      var tb = el("tbody");
      b.rows.forEach(function (r) {
        var row = el("tr");
        r.forEach(function (c) { row.appendChild(el("td", null, c)); });
        tb.appendChild(row);
      });
      t.appendChild(tb); tw.appendChild(t); return tw;
    }
    if (b.t === "callout") {
      return el("div", "callout" + (b.kind === "tip" ? " tip" : ""), b.x);
    }
    if (b.t === "key") return el("div", "keybox", b.x);
    if (b.t === "trace") {
      var w = el("div", "trace");
      if (b.cap) w.appendChild(el("div", "cap", b.cap));
      var t2 = el("table");
      var h = el("thead"), hr = el("tr");
      b.cols.forEach(function (c) { hr.appendChild(el("th", null, c)); });
      h.appendChild(hr); t2.appendChild(h);
      var body = el("tbody");
      b.rows.forEach(function (r) {
        var row = el("tr");
        r.forEach(function (c) { row.appendChild(el("td", null, c)); });
        body.appendChild(row);
      });
      t2.appendChild(body); w.appendChild(t2); return w;
    }
    if (b.t === "widget") {
      var labels = {
        array1d: ["互動", "一維陣列記憶體圖", "把陣列想成一排相鄰的格子，索引從 0 開始。改內容、點格子試試。"],
        loopwalk: ["互動", "迴圈逐格追蹤", "一步一步看 i、A[i] 和累計值怎麼變 —— 段考的程式追蹤題就是這樣想。"],
        array2d: ["互動", "二維陣列 [列, 行]", "點每一格看它的座標，順便確認 Length 和 GetLength 的差別。"],
        matrixmul: ["互動", "矩陣乘法逐格示範", "看 A 的一列 × B 的一行，怎麼乘、怎麼加。"],
        lotto: ["互動", "樂透抽籤與重複檢查", "取消勾選「檢查重複」，看看會抽出什麼結果。"],
        minimax: ["互動", "求最大值的追蹤", "起手式是先假設 A[0] 最大，再逐格比較。"],
        sort: ["互動", "排序動畫", "氣泡、選擇、插入三種排序，逐步看它們怎麼搬動元素。"],
        refdemo: ["互動", "傳值 vs 傳址", "同一個 a，用兩種方式呼叫函式，看它會不會變。"],
      };
      var meta = labels[b.kind] || ["互動", "互動區", ""];
      var wd = el("div", "widget");
      wd.appendChild(el("div", "wh", '<span class="pill">' + meta[0] + "</span>" + meta[1]));
      var wb = el("div", "wb");
      if (meta[2]) wb.appendChild(el("p", null, meta[2]));
      var mount = el("div");
      wb.appendChild(mount);
      wd.appendChild(wb);
      setTimeout(function () {
        try {
          var f = window.Widgets[b.kind];
          if (f) mount.appendChild(f());
        } catch (e) { mount.innerHTML = "<p class='tiny'>互動區載入失敗：" + e.message + "</p>"; }
      }, 0);
      return wd;
    }
    return el("div");
  }
  function wrapBlk(node) { var d = el("div", "blk"); d.appendChild(node); return d; }

  /* ---------- 首頁 ---------- */
  function pageHome() {
    view.innerHTML = "";
    var h = el("div", "hero");
    h.innerHTML = "<h1>" + S.meta.title + "</h1><div class='sub'>" + S.meta.subtitle + "</div>" +
      "<div class='notice'>" + S.meta.notice + "</div>";
    view.appendChild(h);

    var st = Store.stats();
    var pm = progressMini();
    var known = 0;
    try { known = Object.keys(JSON.parse(localStorage.getItem("csfinal_cards_v1") || "{}")).length; } catch (e) {}
    var stats = el("div", "stats");
    stats.innerHTML =
      '<div class="stat"><div class="k">章節讀完</div><div class="v">' + pm.done + "<small> / " + pm.total + "</small></div></div>" +
      '<div class="stat"><div class="k">練過題數</div><div class="v">' + st.seen + "<small> / " + S.quiz.length + "</small></div></div>" +
      '<div class="stat"><div class="k">答題正確率</div><div class="v">' + st.acc + "<small> %</small></div></div>" +
      '<div class="stat"><div class="k">卡片已記住</div><div class="v">' + known + "<small> / " + S.cards.length + "</small></div></div>";
    view.appendChild(stats);

    view.appendChild(el("h2", "sec", "章節（照順序讀）"));
    var grid = el("div", "cards");
    S.sections.forEach(function (s) {
      var qs = S.quiz.filter(function (q) { return q.sec === s.id; }).length;
      var a = el("a", "card");
      a.href = "#/s/" + s.id;
      var done = Store.isRead(s.id);
      a.innerHTML = "<div class='t'>" + s.num + ". " + s.title + "</div>" +
        "<div class='m'><span class='tag'>" + s.tag + "</span><span>" + qs + " 題練習</span>" +
        (done ? "<span style='color:var(--good)'>✓ 已讀</span>" : "") + "</div>" +
        "<div class='bar'><i style='width:" + (done ? 100 : 0) + "%'></i></div>";
      grid.appendChild(a);
    });
    view.appendChild(grid);

    view.appendChild(el("h2", "sec", "直接開練"));
    var c2 = el("div", "cards");
    c2.innerHTML =
      '<a class="card" href="#/quiz"><div class="t">題庫 ' + STUDY.quiz.length + ' 題</div><div class="m">單選 · 是非 · 數值作答，每題都有詳解</div></a>' +
      '<a class="card" href="#/weak"><div class="t">弱點本</div><div class="m">只看還答錯的題目，考前 10 分鐘用</div></a>' +
      '<a class="card" href="#/cards"><div class="t">單字卡 ' + STUDY.cards.length + ' 張</div><div class="m">語法、陷阱、名詞定義，翻牌自測</div></a>';
    view.appendChild(c2);
    crumb.textContent = "首頁與進度";
  }

  /* ---------- 章節頁 ---------- */
  function pageSection(id) {
    var s = S.sections.filter(function (x) { return x.id === id; })[0];
    if (!s) { location.hash = "#/"; return; }
    view.innerHTML = "";
    var head = el("div", "sec-head");
    head.innerHTML = "<div class='kick'><span class='n'>" + s.num + "</span><span>" + s.tag + " · 第 " +
      (Number(s.num) + 1) + " 個章節</span></div><h1>" + s.title + "</h1>";
    view.appendChild(head);
    s.blocks.forEach(function (b) { view.appendChild(renderBlock(b)); });

    /* 本章小測驗 */
    var qs = S.quiz.filter(function (q) { return q.sec === id; });
    if (qs.length) {
      var box = el("div", "qwrap");
      box.innerHTML = "<div class='qhead'><div class='qmeta'><b>本章小測驗</b>　" + qs.length +
        " 題可練</div></div><p style='color:var(--ink2);margin:0 0 12px'>用剛剛學的內容馬上驗證，答錯會顯示詳解並記進弱點本。</p>";
      var btn = el("button", "primary", "開始本章測驗（" + Math.min(4, qs.length) + " 題）");
      box.appendChild(btn);
      var host = el("div");
      host.style.marginTop = "14px";
      box.appendChild(host);
      btn.addEventListener("click", function () {
        var pick = qs.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 4);
        btn.classList.add("hidden");
        window.runQuiz(pick, host);
      });
      view.appendChild(box);
    }

    /* 導覽 + 讀完 */
    var navrow = el("div", "row");
    navrow.style.marginTop = "24px";
    var idx = S.sections.indexOf(s);
    if (idx > 0) {
      var prev = el("a", "card"); prev.href = "#/s/" + S.sections[idx - 1].id;
      prev.innerHTML = "<div class='m'>← 上一章</div><div class='t'>" + S.sections[idx - 1].title + "</div>";
      prev.style.maxWidth = "330px";
      navrow.appendChild(prev);
    }
    navrow.appendChild(el("div", "spacer"));
    var doneBtn = el("button", Store.isRead(s.id) ? "" : "primary", Store.isRead(s.id) ? "✓ 已標記讀完" : "標記為讀完");
    doneBtn.addEventListener("click", function () {
      var v = !Store.isRead(s.id);
      Store.markRead(s.id, v);
      doneBtn.textContent = v ? "✓ 已標記讀完" : "標記為讀完";
      doneBtn.className = v ? "" : "primary";
      progressMini(); paintNav("#/s/" + s.id);
    });
    navrow.appendChild(doneBtn);
    if (idx < S.sections.length - 1) {
      var nx = el("a", "card"); nx.href = "#/s/" + S.sections[idx + 1].id;
      nx.innerHTML = "<div class='m'>下一章 →</div><div class='t'>" + S.sections[idx + 1].title + "</div>";
      nx.style.maxWidth = "330px";
      navrow.appendChild(nx);
    }
    view.appendChild(navrow);

    crumb.textContent = s.num + ". " + s.title;
    Store.markRead(id, Store.isRead(id)); /* 讀過至少一次就記著 */
    progressMini();
  }

  /* ---------- 題庫 ---------- */
  function pageQuiz() {
    view.innerHTML = "";
    crumb.textContent = "題庫";
    var h = el("div", "sec-head");
    h.innerHTML = "<div class='kick'><span class='n'>◆</span><span>題庫</span></div><h1>" + STUDY.quiz.length + " 題 · 全部章節</h1>";
    view.appendChild(h);

    var ctrl = el("div", "qwrap");
    ctrl.innerHTML = "<div class='qhead'><div class='qmeta'><b>挑選範圍</b></div></div>";
    var row = el("div", "row");
    var selSec = el("select");
    selSec.innerHTML = "<option value=''>全部章節</option>" + S.sections.map(function (s) {
      var n = S.quiz.filter(function (q) { return q.sec === s.id; }).length;
      return n ? "<option value='" + s.id + "'>" + s.num + ". " + s.title + "（" + n + "）</option>" : "";
    }).join("");
    var selLvl = el("select");
    selLvl.innerHTML = "<option value=''>全部難度</option><option value='1'>Lv.1 基本</option>" +
      "<option value='2'>Lv.2 一般</option><option value='3'>Lv.3 進階</option>";
    var selN = el("select");
    selN.innerHTML = "<option value='10'>10 題</option><option value='20' selected>20 題</option><option value='0'>全部</option>";
    var go = el("button", "primary", "開始練習");
    row.appendChild(selSec); row.appendChild(selLvl); row.appendChild(selN); row.appendChild(go);
    ctrl.appendChild(row);
    var host = el("div");
    ctrl.appendChild(host);
    view.appendChild(ctrl);

    go.addEventListener("click", function () {
      var pool = S.quiz.filter(function (q) {
        if (selSec.value && q.sec !== selSec.value) return false;
        if (selLvl.value && String(q.lvl) !== selLvl.value) return false;
        return true;
      });
      pool = pool.sort(function () { return Math.random() - 0.5; });
      var n = Number(selN.value);
      if (n > 0) pool = pool.slice(0, n);
      if (!pool.length) { host.innerHTML = "<p class='tiny'>這個條件沒有題目，換一個試試。</p>"; return; }
      window.runQuiz(pool, host);
    });
  }

  /* ---------- 弱點本 ---------- */
  function pageWeak() {
    view.innerHTML = "";
    crumb.textContent = "弱點本";
    var h = el("div", "sec-head");
    h.innerHTML = "<div class='kick'><span class='n'>!</span><span>弱點本</span></div><h1>還答錯的題目</h1>";
    view.appendChild(h);

    var list = Store.wrongList(S.quiz);
    if (!list.length) {
      var d = el("div", "qwrap");
      d.innerHTML = "<p style='color:var(--ink2);margin:0'>目前沒有答錯的題目（或已經被答對次數追過）。去 <a href='#/quiz'>題庫</a> 練幾題吧。</p>";
      view.appendChild(d);
      return;
    }
    var info = el("p", "tiny", "共 " + list.length + " 題，依錯誤次數排序。答對一次會慢慢移出清單。");
    view.appendChild(info);
    var host = el("div");
    view.appendChild(host);
    list.forEach(function (item) {
      var q = item.q;
      var row = el("div", "weakitem");
      row.innerHTML = "<div class='n'>" + q.id.toUpperCase() + "</div><div><div class='q'>" + q.q +
        "</div><div class='s'>" + window.secName(q.sec) + "　答對 " + (item.s.r || 0) + " / 答錯 " + (item.s.w || 0) +
        "</div></div>";
      row.style.cursor = "pointer";
      row.addEventListener("click", function () {
        host.innerHTML = "";
        var box = el("div");
        box.appendChild(window.renderQuestion(q, null, {
          onNext: function () { pageWeak(); }
        }));
        host.appendChild(box);
        var back = el("button", null, "← 回清單");
        back.addEventListener("click", pageWeak);
        host.appendChild(back);
        host.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      view.appendChild(row);
    });
    var btn = el("button", "primary", "把這些題目練一輪");
    btn.style.marginTop = "10px";
    btn.addEventListener("click", function () {
      var host2 = el("div");
      host2.style.marginTop = "14px";
      view.appendChild(host2);
      window.runQuiz(list.map(function (x) { return x.q; }), host2);
    });
    view.appendChild(btn);
  }

  /* ---------- 單字卡 ---------- */
  function pageCards() {
    view.innerHTML = "";
    crumb.textContent = "單字卡";
    var h = el("div", "sec-head");
    h.innerHTML = "<div class='kick'><span class='n'>▣</span><span>單字卡</span></div><h1>" + STUDY.cards.length + " 張 · 翻牌自測</h1>";
    view.appendChild(h);
    var host = el("div");
    view.appendChild(host);
    window.runCards(host);
  }

  /* ---------- 搜尋 ---------- */
  var searchInput = document.getElementById("search");
  var searchRes = document.getElementById("searchRes");
  var index = [];
  S.sections.forEach(function (s) {
    s.blocks.forEach(function (b) {
      var txt = b.x || b.cap || b.src || "";
      if (b.t === "table") txt = b.head.join(" ") + " " + b.rows.map(function (r) { return r.join(" "); }).join(" ");
      if (b.t === "list") txt = b.items.join(" ");
      if (b.t === "trace") txt = b.rows.map(function (r) { return r.join(" "); }).join(" ");
      if (!txt) return;
      index.push({ sec: s.id, secTitle: s.num + ". " + s.title, text: strip(txt) });
    });
  });

  function doSearch(q) {
    q = q.trim().toLowerCase();
    if (q.length < 1) { searchRes.classList.add("hidden"); return; }
    var hits = [];
    index.forEach(function (it) {
      var pos = it.text.toLowerCase().indexOf(q);
      if (pos >= 0) {
        hits.push({ sec: it.sec, title: it.secTitle,
          snippet: it.text.slice(Math.max(0, pos - 26), pos + 54) });
      }
    });
    S.quiz.forEach(function (qq) {
      var t = strip(qq.q);
      if (t.toLowerCase().indexOf(q) >= 0) hits.push({ sec: qq.sec, title: "題庫：" + window.secName(qq.sec), snippet: t });
    });
    searchRes.innerHTML = "";
    if (!hits.length) {
      searchRes.innerHTML = "<div class='none'>找不到「" + q + "」，換個關鍵字（例如 Length、ref、矩陣）。</div>";
    } else {
      hits.slice(0, 24).forEach(function (h) {
        var d = el("div", "sr", "<div class='h'>" + h.title + "</div>" + h.snippet.replace(new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig"), "<mark>$&</mark>"));
        d.addEventListener("click", function () {
          location.hash = "#/s/" + h.sec;
          searchRes.classList.add("hidden");
          searchInput.value = "";
        });
        searchRes.appendChild(d);
      });
      if (hits.length > 24) searchRes.appendChild(el("div", "none", "還有 " + (hits.length - 24) + " 筆，請輸入更精確的字。"));
    }
    searchRes.classList.remove("hidden");
  }
  searchInput.addEventListener("input", function () { doSearch(this.value); });
  searchInput.addEventListener("keydown", function (e) { if (e.key === "Escape") { this.value = ""; searchRes.classList.add("hidden"); } });
  document.addEventListener("click", function (e) {
    if (!searchRes.contains(e.target) && e.target !== searchInput) searchRes.classList.add("hidden");
  });

  /* ---------- 主題 ---------- */
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    document.getElementById("themeBtn").textContent = t === "dark" ? "切換淺色" : "切換深色";
    Store.data.theme = t; Store.save();
  }
  document.getElementById("themeBtn").addEventListener("click", function () {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  /* ---------- 選單（手機） ---------- */
  document.getElementById("menuBtn").addEventListener("click", function () {
    document.getElementById("side").classList.toggle("open");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) document.getElementById("side").classList.remove("open");
  });
  document.getElementById("quizBtn").addEventListener("click", function () { location.hash = "#/quiz"; });

  /* ---------- 路由 ---------- */
  function route() {
    var h = location.hash || "#/";
    window.scrollTo(0, 0);
    searchRes.classList.add("hidden");
    if (h.indexOf("#/s/") === 0) { pageSection(h.slice(4)); paintNav(h); }
    else if (h === "#/quiz") { pageQuiz(); paintNav("#/quiz"); }
    else if (h === "#/cards") { pageCards(); paintNav("#/cards"); }
    else if (h === "#/weak") { pageWeak(); paintNav("#/weak"); }
    else { pageHome(); paintNav("#/"); }
    progressMini();
  }
  window.addEventListener("hashchange", route);

  /* ---------- 啟動 ---------- */
  document.getElementById("upd").textContent = S.meta.updated;
  applyTheme(Store.data.theme || "light");
  buildNav();
  route();
})();
