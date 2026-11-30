/* 儲存層 + 題庫引擎 */
(function () {
  var KEY = "csfinal_v1";

  var Store = {
    data: null,
    load: function () {
      try { this.data = JSON.parse(localStorage.getItem(KEY) || "{}"); }
      catch (e) { this.data = {}; }
      this.data.read = this.data.read || {};
      this.data.quiz = this.data.quiz || {};
      this.data.theme = this.data.theme || "light";
      return this.data;
    },
    save: function () {
      try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) {}
    },
    markRead: function (id, v) {
      this.data.read[id] = v !== false;
      this.save();
    },
    isRead: function (id) { return !!this.data.read[id]; },
    record: function (qid, ok) {
      var r = this.data.quiz[qid] || { r: 0, w: 0 };
      if (ok) r.r++; else r.w++;
      r.t = Date.now();
      this.data.quiz[qid] = r;
      this.save();
    },
    stateOf: function (qid) { return this.data.quiz[qid] || null; },
    stats: function () {
      var r = 0, w = 0, seen = 0;
      for (var k in this.data.quiz) {
        var q = this.data.quiz[k]; seen++;
        r += q.r || 0; w += q.w || 0;
      }
      return { right: r, wrong: w, seen: seen, acc: (r + w) ? Math.round(r / (r + w) * 100) : 0 };
    },
    wrongList: function (bank) {
      var out = [];
      for (var k in this.data.quiz) {
        var s = this.data.quiz[k];
        if ((s.w || 0) > 0 && (s.r || 0) < (s.w || 0)) {
          var q = bank.filter(function (x) { return x.id === k; })[0];
          if (q) out.push({ q: q, s: s });
        }
      }
      out.sort(function (a, b) { return (b.s.w - b.s.r) - (a.s.w - a.s.r); });
      return out;
    }
  };
  window.Store = Store;
  Store.load();

  /* ---------- 題目卡片 ---------- */
  function el(t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h !== undefined) d.innerHTML = h; return d; }
  var SECNAME = {};
  window.secName = function (id) { return SECNAME[id] || id; };

  /* 單題渲染：onDone(ok) */
  window.renderQuestion = function (q, onDone, opts) {
    opts = opts || {};
    var wrap = el("div", "qwrap");
    var head = el("div", "qhead");
    var meta = el("div", "qmeta");
    meta.innerHTML = '<span class="lv">Lv.' + q.lvl + "</span><span>" + secName(q.sec) + "</span>" +
      (q.type === "tf" ? "<span>是非題</span>" : q.type === "num" ? "<span>數值作答</span>" : "<span>單選</span>");
    head.appendChild(meta);
    if (opts.index) head.appendChild(el("div", "qmeta", "<span>" + opts.index + "</span>"));
    wrap.appendChild(head);

    wrap.appendChild(el("div", "qtext", q.q));
    if (q.code) {
      var cb = el("div", "codeblk");
      cb.appendChild(el("div", "cap", "程式碼"));
      cb.appendChild(el("pre", null, "<code>" + window.hlCS(q.code) + "</code>"));
      wrap.appendChild(cb);
    }

    var answered = false, chosen = -1, input = null;
    var why = el("div", "why hidden");

    if (q.type === "num") {
      var row = el("div", "numans");
      input = el("input"); input.type = "text"; input.placeholder = "輸入數字";
      var chk = el("button", "primary", "檢查答案");
      row.appendChild(input); row.appendChild(chk);
      wrap.appendChild(row);
      chk.addEventListener("click", function () {
        if (answered) return;
        var v = input.value.trim().replace(/[^0-9.\-]/g, "");
        if (v === "") { input.focus(); return; }
        answered = true;
        var ok = Math.abs(Number(v) - Number(q.answer)) < 1e-9;
        Store.record(q.id, ok);
        why.className = "why " + (ok ? "ok" : "no");
        why.innerHTML = '<span class="h">' + (ok ? "答對了" : "答錯了，正確答案 " + q.answer) + "</span>" + q.why;
        wrap.appendChild(why);
        chk.disabled = true;
        if (onDone) onDone(ok);
        if (opts.onNext) nextBtn.classList.remove("hidden");
      });
    } else {
      var opts_ = q.options || ["是", "否"];
      var box = el("div", "opts");
      opts_.forEach(function (text, i) {
        var o = el("div", "opt", '<span class="lab">' + "ABCDE"[i] + '</span><span>' + text + "</span>");
        o.addEventListener("click", function () {
          if (answered) return;
          chosen = i;
          Array.prototype.forEach.call(box.children, function (c) { c.classList.remove("sel"); });
          o.classList.add("sel");
        });
        box.appendChild(o);
      });
      wrap.appendChild(box);
      var bar = el("div", "row"); bar.style.marginTop = "13px";
      var chk2 = el("button", "primary", "看答案 / 送出");
      bar.appendChild(chk2);
      wrap.appendChild(bar);
      chk2.addEventListener("click", function () {
        if (answered) return;
        if (chosen < 0) { chk2.textContent = "請先選一個選項"; setTimeout(function () { chk2.textContent = "看答案 / 送出"; }, 1200); return; }
        answered = true;
        var right = q.type === "tf" ? (chosen === (q.answer ? 0 : 1)) : (chosen === q.answer);
        var correctIdx = q.type === "tf" ? (q.answer ? 0 : 1) : q.answer;
        Array.prototype.forEach.call(box.children, function (c, i) {
          if (i === correctIdx) c.classList.add("right");
          else if (i === chosen) c.classList.add("wrong");
        });
        Store.record(q.id, right);
        why.className = "why " + (right ? "ok" : "no");
        why.innerHTML = '<span class="h">' + (right ? "答對了" : "答錯了") + "</span>" + q.why;
        wrap.appendChild(why);
        chk2.disabled = true;
        if (onDone) onDone(right);
        if (opts.onNext) nextBtn.classList.remove("hidden");
      });
    }
    var nextBtn = el("button", null, "下一題 →");
    nextBtn.className = "hidden";
    if (opts.onNext) {
      nextBtn.addEventListener("click", opts.onNext);
      wrap.appendChild(nextBtn);
    }
    return wrap;
  };

  /* ---------- 測驗流程 ---------- */
  window.runQuiz = function (list, host, opts) {
    opts = opts || {};
    var idx = 0, right = 0, wrong = 0, done = false;
    host.innerHTML = "";

    var head = el("div", "row"); head.style.marginBottom = "14px";
    var title = el("div", null, "<b>練習</b>");
    var prog = el("div", "tiny");
    head.appendChild(title); head.appendChild(el("div", "spacer")); head.appendChild(prog);
    host.appendChild(head);

    var body = el("div");
    host.appendChild(body);

    function step() {
      if (idx >= list.length) {
        body.innerHTML = "";
        var s = el("div", "qwrap");
        var pct = Math.round(right / list.length * 100);
        s.innerHTML = "<h2 style='margin:0 0 8px;font-size:22px'>這一輪結束</h2>" +
          "<p style='color:var(--ink2)'>共 " + list.length + " 題，答對 <b>" + right + "</b> 題、答錯 <b>" + wrong +
          "</b> 題，正確率 <b>" + pct + "%</b>。</p>" +
          (pct >= 85 ? "<p style='color:var(--good)'>水準很好，換章節或加難度再練。</p>"
                     : "<p style='color:var(--warn)'>答錯的題目已存進「弱點」，考前只看那裡。</p>");
        var bar = el("div", "row"); bar.style.marginTop = "6px";
        var again = el("button", "primary", "再練一次");
        var weak = el("button", null, "去弱點頁");
        bar.appendChild(again); bar.appendChild(weak);
        s.appendChild(bar); body.appendChild(s);
        again.addEventListener("click", function () { idx = 0; right = 0; wrong = 0; done = false; step(); });
        weak.addEventListener("click", function () { location.hash = "#/weak"; });
        prog.textContent = "";
        return;
      }
      var q = list[idx];
      prog.textContent = (idx + 1) + " / " + list.length;
      body.innerHTML = "";
      body.appendChild(window.renderQuestion(q, function (ok) {
        if (ok) right++; else wrong++;
      }, {
        index: (idx + 1) + "/" + list.length,
        autoNext: false,
        onNext: function () { idx++; step(); }
      }));
    }
    step();
  };
})();
