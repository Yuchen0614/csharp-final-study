/* 互動實驗區：每個 widget 回傳 DOM，掛載後才量尺寸 */
(function () {
  var W = {};
  function el(tag, cls, html) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (html !== undefined) d.innerHTML = html;
    return d;
  }
  function nums(str) {
    return (str || "").split(/[,\s]+/).filter(function (s) { return s !== ""; })
      .map(function (s) { return Number(s); })
      .filter(function (n) { return !isNaN(n); });
  }

  /* ---------- 1. 一維陣列記憶體圖 ---------- */
  W.array1d = function () {
    var wrap = el("div");
    var ctrl = el("div", "ctrl");
    var inp = el("input"); inp.type = "text"; inp.value = "3, 1, 4, 1, 5";
    var lb = el("label", null, "陣列內容");
    var btnLen = el("button", null, "看 Length");
    var btnOut = el("button", null, "試試 a[Length]");
    var aLen = el("input", null, "讀取 a[2]");
    ctrl.appendChild(lb); ctrl.appendChild(inp); ctrl.appendChild(btnLen); ctrl.appendChild(btnOut);
    var cells = el("div", "cells");
    var out = el("div", "mono-out", "點格子可以看它的索引。");
    var note = el("p", "tiny", "");

    function render(hi) {
      var A = nums(inp.value);
      cells.innerHTML = "";
      A.forEach(function (v, i) {
        var c = el("div", "cell" + (i === hi ? " cur" : ""),
          '<div class="idx">' + i + '</div><div class="val">' + v + "</div>");
        c.addEventListener("click", function () { render(i); });
        cells.appendChild(c);
      });
      note.innerHTML = "元素個數 <b>" + A.length + "</b>　合法索引 <b>0 ~ " +
        (A.length - 1) + "</b>　A.Length = <b>" + A.length + "</b>";
    }
    btnLen.addEventListener("click", function () {
      var A = nums(inp.value);
      out.textContent = "A.Length = " + A.length + "　（最大索引是 " + (A.length - 1) + "，不是 " + A.length + "）";
    });
    btnOut.addEventListener("click", function () {
      var A = nums(inp.value);
      out.innerHTML = "執行 <code>a[" + A.length + "]</code> → <b style='color:var(--bad)'>IndexOutOfRangeException</b>"
        + "（執行期錯誤，編譯器不會擋）";
    });
    aLen.addEventListener("change", function () {
      var A = nums(inp.value), i = Number(aLen.value);
      if (i >= 0 && i < A.length) {
        out.innerHTML = "a[" + i + "] = <b>" + A[i] + "</b>";
        render(i);
      } else {
        out.innerHTML = "a[" + i + "] → <b style='color:var(--bad)'>越界</b>，合法範圍是 0~" + (A.length - 1);
      }
    });
    inp.addEventListener("input", function () { render(-1); out.textContent = ""; });

    wrap.appendChild(ctrl); wrap.appendChild(cells); wrap.appendChild(note); wrap.appendChild(out);
    setTimeout(function () { render(-1); }, 0);
    return wrap;
  };

  /* ---------- 2. 迴圈走訪逐格追蹤 ---------- */
  W.loopwalk = function () {
    var wrap = el("div");
    var ctrl = el("div", "ctrl");
    var sel = el("select");
    ["加總 sum", "最大值 max", "計數（>=3）"].forEach(function (t, i) {
      var o = el("option", null, t); o.value = i; sel.appendChild(o);
    });
    var inp = el("input"); inp.type = "text"; inp.value = "3, 1, 4, 1, 5";
    var next = el("button", "primary", "單步執行");
    var reset = el("button", null, "重來");
    ctrl.appendChild(el("label", null, "題型")); ctrl.appendChild(sel);
    ctrl.appendChild(el("label", null, "資料")); ctrl.appendChild(inp);
    ctrl.appendChild(next); ctrl.appendChild(reset);
    var cells = el("div", "cells");
    var out = el("div", "mono-out", "按「單步執行」開始。");
    var st = { i: -1, acc: 0, done: false, A: [] };

    function setup() {
      st.A = nums(inp.value); st.i = -1; st.acc = 0; st.done = false;
      out.textContent = "準備好：i 從 0 開始，累計值 = 0";
      draw(-1, -1);
    }
    function draw(cur, hi) {
      cells.innerHTML = "";
      st.A.forEach(function (v, k) {
        var cls = "cell";
        if (k === cur) cls += " cur"; else if (k === hi) cls += " hi";
        else if (k < st.i) cls += " act";
        cells.appendChild(el("div", cls, '<div class="idx">' + k + '</div><div class="val">' + v + "</div>"));
      });
    }
    function step() {
      var A = st.A, mode = Number(sel.value);
      if (st.done) { out.textContent = "已結束，按「重來」再跑一次。"; return; }
      if (st.i === -1) { setup(); }
      st.i++;
      if (st.i >= A.length) {
        st.done = true; draw(-1, -1);
        out.innerHTML = "迴圈結束（i = " + st.i + " 已超出陣列，這是正確的停止點）<br>結果 = <b>" + st.acc + "</b>";
        return;
      }
      var v = A[st.i], before = st.acc, why = "";
      if (mode === 0) { st.acc += v; why = "sum = " + before + " + " + v + " = " + st.acc; }
      else if (mode === 1) {
        if (st.i === 0) { st.acc = v; why = "max 先設為 A[0] = " + v; }
        else why = v + " > " + st.acc + " ? " + (v > st.acc ? "是 → max = " + v : "否 → 不變");
        if (st.i > 0 && v > st.acc) st.acc = v;
      } else {
        if (v >= 3) { st.acc++; why = v + " >= 3 → count++（" + (st.acc - 1) + " → " + st.acc + "）"; }
        else why = v + " < 3 → 不計";
      }
      draw(st.i, -1);
      out.innerHTML = "第 " + (st.i + 1) + " 步：i = " + st.i + "，A[i] = <b>" + v + "</b>　｜　" +
        why + "<br>目前 " + (mode === 0 ? "sum" : mode === 1 ? "max" : "count") + " = <b>" + st.acc + "</b>";
    }
    next.addEventListener("click", step);
    reset.addEventListener("click", setup);
    sel.addEventListener("change", setup);
    inp.addEventListener("change", setup);
    wrap.appendChild(ctrl); wrap.appendChild(cells); wrap.appendChild(out);
    setTimeout(setup, 0);
    return wrap;
  };

  /* ---------- 3. 二維陣列 ---------- */
  W.array2d = function () {
    var wrap = el("div");
    var ctrl = el("div", "ctrl");
    var rIn = el("input"); rIn.type = "number"; rIn.value = 3; rIn.min = 1; rIn.max = 6; rIn.style.width = "62px";
    var cIn = el("input"); cIn.type = "number"; cIn.value = 4; cIn.min = 1; cIn.max = 8; cIn.style.width = "62px";
    var btn = el("button", "primary", "重建");
    ctrl.appendChild(el("label", null, "列")); ctrl.appendChild(rIn);
    ctrl.appendChild(el("label", null, "行")); ctrl.appendChild(cIn);
    ctrl.appendChild(btn);
    var grid = el("div", "cells"); grid.style.gap = "4px";
    var out = el("div", "mono-out", "點格子看它的 [列, 行]。");
    var info = el("p", "tiny", "");

    function build() {
      var R = Math.max(1, Number(rIn.value) || 3), C = Math.max(1, Number(cIn.value) || 4);
      grid.innerHTML = "";
      var k = 1;
      for (var i = 0; i < R; i++) {
        for (var j = 0; j < C; j++) {
          (function (i, j, v) {
            var c = el("div", "cell", '<div class="idx">' + i + "," + j + '</div><div class="val">' + v + "</div>");
            c.style.width = "56px";
            c.addEventListener("click", function () {
              out.innerHTML = "A[" + i + "," + j + "] = <b>" + v + "</b>　（第 " + i + " 列、第 " + j +
                " 行；用「先列後行」的順序寫）";
            });
            grid.appendChild(c);
          })(i, j, k++);
        }
        grid.appendChild(el("div", null, '<div style="width:100%"></div>'));
      }
      info.innerHTML = "A.Length = <b>" + (R * C) + "</b>（全部元素）　A.GetLength(0) = <b>" + R +
        "</b>（列數）　A.GetLength(1) = <b>" + C + "</b>（行數）";
      out.textContent = "點格子看它的 [列, 行]。";
    }
    btn.addEventListener("click", build);
    wrap.appendChild(ctrl); wrap.appendChild(grid); wrap.appendChild(info); wrap.appendChild(out);
    setTimeout(build, 0);
    return wrap;
  };

  /* ---------- 4. 矩陣乘法 ---------- */
  W.matrixmul = function () {
    var A = [[1, 2, 3], [4, 5, 6]];
    var B = [[7, 8], [9, 10], [11, 12]];
    var wrap = el("div");
    var ctrl = el("div", "ctrl");
    var next = el("button", "primary", "算下一格");
    var reset = el("button", null, "重來");
    var all = el("button", null, "一次算完");
    ctrl.appendChild(next); ctrl.appendChild(all); ctrl.appendChild(reset);
    var board = el("div"); board.style.display = "flex"; board.style.gap = "26px";
    board.style.flexWrap = "wrap"; board.style.alignItems = "center";
    var out = el("div", "mono-out", "A 是 2×3，B 是 3×2 → C 會是 2×2。按「算下一格」。");
    var st = { ci: 0, cj: 0, done: false };

    function mat(m, hiRow, hiCol, label) {
      var d = el("div");
      d.appendChild(el("p", "tiny", label));
      var g = el("div"); g.style.display = "grid";
      g.style.gridTemplateColumns = "repeat(" + m[0].length + ",48px)"; g.style.gap = "4px";
      m.forEach(function (row, i) {
        row.forEach(function (v, j) {
          var c = el("div", "cell", '<div class="val">' + v + "</div>");
          c.style.width = "48px";
          if (i === hiRow) c.style.background = "color-mix(in srgb,var(--brand2) 18%,transparent)";
          if (hiCol !== null && j === hiCol) c.style.background = "color-mix(in srgb,var(--accent) 22%,transparent)";
          g.appendChild(c);
        });
      });
      d.appendChild(g); return d;
    }
    function renderC() {
      var d = el("div");
      d.appendChild(el("p", "tiny", "C = A × B（2×2）"));
      var g = el("div"); g.style.display = "grid"; g.style.gridTemplateColumns = "repeat(2,60px)"; g.style.gap = "4px";
      for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) {
        var done = (i * 2 + j) < (st.ci * 2 + st.cj) || st.done;
        var c = el("div", "cell", '<div class="val">' + (done ? sum(i, j) : "?") + "</div>");
        c.style.width = "60px";
        if (!done) c.style.color = "var(--ink3)";
        if (i === st.ci && j === st.cj && !st.done) { c.style.borderColor = "var(--brand2)"; }
        g.appendChild(c);
      }
      d.appendChild(g); return d;
    }
    function sum(i, j) {
      var s = 0;
      for (var k = 0; k < 3; k++) s += A[i][k] * B[k][j];
      return s;
    }
    function draw() {
      board.innerHTML = "";
      board.appendChild(mat(A, st.ci, null, "A（2×3）— 取第 " + st.ci + " 列"));
      board.appendChild(mat(B, null, st.cj, "B（3×2）— 取第 " + st.cj + " 行"));
      board.appendChild(renderC());
    }
    function step() {
      if (st.done) return;
      var i = st.ci, j = st.cj, parts = [], s = 0;
      for (var k = 0; k < 3; k++) { parts.push(A[i][k] + "×" + B[k][j]); s += A[i][k] * B[k][j]; }
      out.innerHTML = "C[" + i + "," + j + "] = " + parts.join(" + ") + " = <b>" + s + "</b>";
      st.cj++;
      if (st.cj > 1) { st.cj = 0; st.ci++; }
      if (st.ci > 1) { st.ci = 1; st.cj = 1; st.done = true; }
      draw();
      if (st.done) out.innerHTML += "　→ 全部算完，C = {{58,64},{139,154}}";
    }
    next.addEventListener("click", step);
    all.addEventListener("click", function () { for (var t = 0; t < 5; t++) step(); });
    reset.addEventListener("click", function () {
      st.ci = 0; st.cj = 0; st.done = false; draw();
      out.textContent = "重來。C 的每一格 = A 的一列 × B 的一行，對應相乘再加總。";
    });
    wrap.appendChild(ctrl); wrap.appendChild(board); wrap.appendChild(out);
    setTimeout(function () { st.ci = 0; st.cj = 0; draw(); }, 0);
    return wrap;
  };

  /* ---------- 5. 樂透抽籤 ---------- */
  W.lotto = function () {
    var wrap = el("div");
    var ctrl = el("div", "ctrl");
    var chk = el("input"); chk.type = "checkbox"; chk.checked = true; chk.id = "dupchk";
    var lab = el("label"); lab.htmlFor = "dupchk"; lab.textContent = "檢查重複（取消勾選看後果）";
    var draw = el("button", "primary", "抽 6 個號碼");
    ctrl.appendChild(draw); ctrl.appendChild(chk); ctrl.appendChild(lab);
    var cells = el("div", "cells");
    var log = el("div", "mono-out", "按「抽 6 個號碼」。");
    draw.addEventListener("click", function () {
      var res = [], tries = 0, lines = [];
      while (res.length < 6 && tries < 400) {
        var n = Math.floor(Math.random() * 49) + 1;
        tries++;
        var dup = res.indexOf(n) >= 0;
        if (!chk.checked) { res.push(n); lines.push("抽到 " + n + " → 直接放入（不管有沒有重複）"); if (res.length === 6) break; continue; }
        if (dup) { lines.push("抽到 " + n + " → 重複，重抽"); continue; }
        res.push(n); lines.push("抽到 " + n + " → 不重複，放入第 " + res.length + " 格");
      }
      cells.innerHTML = "";
      res.forEach(function (v, i) {
        cells.appendChild(el("div", "cell act", '<div class="idx">' + i + '</div><div class="val">' + v + "</div>"));
      });
      var dupCount = res.length - new Set(res).size;
      log.innerHTML = lines.slice(-8).join("\n") + "\n\n共抽 " + tries + " 次　" +
        (dupCount > 0 ? "<b style='color:var(--bad)'>結果有 " + dupCount + " 個重複 → 這就是沒檢查的後果</b>"
                      : "<b style='color:var(--good)'>6 個號碼都不重複</b>");
    });
    wrap.appendChild(ctrl); wrap.appendChild(cells); wrap.appendChild(log);
    return wrap;
  };

  /* ---------- 6. 排序動畫 ---------- */
  W.sort = function () {
    var wrap = el("div");
    var ctrl = el("div", "ctrl");
    var sel = el("select");
    [["bubble", "氣泡排序"], ["selection", "選擇排序"], ["insertion", "插入排序"]].forEach(function (p) {
      var o = el("option", null, p[1]); o.value = p[0]; sel.appendChild(o);
    });
    var inp = el("input"); inp.type = "text"; inp.value = "5, 3, 8, 1";
    var go = el("button", "primary", "開始 / 下一步");
    var reset = el("button", null, "重來");
    ctrl.appendChild(el("label", null, "演算法")); ctrl.appendChild(sel);
    ctrl.appendChild(el("label", null, "資料")); ctrl.appendChild(inp);
    ctrl.appendChild(go); ctrl.appendChild(reset);
    var cells = el("div", "cells");
    var out = el("div", "mono-out", "選一種排序，按「開始」逐步看它怎麼動。");
    var st = null;

    function build() {
      var A = nums(inp.value);
      st = { A: A, i: 0, j: 0, min: 0, key: null, k: null, swaps: 0, cmps: 0, done: false, log: [] };
      if (sel.value === "insertion") { st.i = 1; st.j = 0; }
      draw(-1);
      out.textContent = "初始：" + A.join(", ");
    }
    function draw(cur) {
      cells.innerHTML = "";
      st.A.forEach(function (v, i) {
        var cls = "cell";
        if (i === cur) cls += " cur";
        else if (i < st.i - (sel.value === "insertion" ? 0 : 0) && sel.value === "bubble" && i >= st.A.length - st.i && st.i > 0) cls += " act";
        cells.appendChild(el("div", cls, '<div class="idx">' + i + '</div><div class="val">' + v + "</div>"));
      });
    }
    function step() {
      if (!st || st.done) return;
      var A = st.A, n = A.length, kind = sel.value, msg = "";
      if (kind === "bubble") {
        if (st.i >= n - 1) { st.done = true; out.innerHTML = "完成：" + A.join(", ") + "　比較 " + st.cmps + " 次、交換 " + st.swaps + " 次"; draw(-1); return; }
        if (st.j >= n - 1 - st.i) { st.j = 0; st.i++; msg = "第 " + st.i + " 輪開始"; return step(); }
        st.cmps++;
        msg = "比較 A[" + st.j + "]=" + A[st.j] + " 與 A[" + (st.j + 1) + "]=" + A[st.j + 1];
        if (A[st.j] > A[st.j + 1]) {
          var t = A[st.j]; A[st.j] = A[st.j + 1]; A[st.j + 1] = t; st.swaps++;
          msg += " → 交換";
        } else msg += " → 不換";
        draw(st.j); st.j++;
      } else if (kind === "selection") {
        if (st.i >= n - 1) { st.done = true; out.innerHTML = "完成：" + A.join(", ") + "　交換 " + st.swaps + " 次"; draw(-1); return; }
        if (st.j === 0) { st.min = st.i; st.j = st.i + 1; }
        if (st.j >= n) {
          if (st.min !== st.i) {
            var t2 = A[st.min]; A[st.min] = A[st.i]; A[st.i] = t2; st.swaps++;
            msg = "把最小值 A[" + st.min + "] 換到第 " + st.i + " 位 → " + A.join(", ");
          } else msg = "最小值已在正確位置，不交換";
          st.i++; st.j = 0; draw(st.i - 1);
          out.textContent = msg; return;
        }
        st.cmps++;
        msg = "A[" + st.j + "]=" + A[st.j] + " < A[min]=" + A[st.min] + " ? " + (A[st.j] < A[st.min] ? "是 → min=" + st.j : "否");
        if (A[st.j] < A[st.min]) st.min = st.j;
        draw(st.j); st.j++;
      } else {
        if (st.i >= n) { st.done = true; out.innerHTML = "完成：" + A.join(", "); draw(-1); return; }
        if (st.key === null) { st.key = A[st.i]; st.j = st.i - 1; msg = "抽出 key = " + st.key; }
        else if (st.j >= 0 && A[st.j] > st.key) {
          A[st.j + 1] = A[st.j]; st.j--; msg = "比 key 大 → 往後搬";
        } else {
          A[st.j + 1] = st.key; msg = "把 key 放進位置 " + (st.j + 1) + " → " + A.join(", ");
          st.i++; st.key = null;
        }
        draw(st.j + 1);
      }
      if (msg) out.textContent = msg + "　（比較 " + st.cmps + " 次，交換 " + st.swaps + " 次）";
    }
    go.addEventListener("click", function () { if (!st || st.done) build(); else step(); });
    reset.addEventListener("click", build);
    sel.addEventListener("change", build);
    inp.addEventListener("change", build);
    wrap.appendChild(ctrl); wrap.appendChild(cells); wrap.appendChild(out);
    setTimeout(build, 0);
    return wrap;
  };

  /* ---------- 7. 傳值 vs 傳址 ---------- */
  W.refdemo = function () {
    var wrap = el("div");
    var ctrl = el("div", "ctrl");
    var b1 = el("button", "primary", "呼叫 increaseByVal(a)");
    var b2 = el("button", "primary", "呼叫 increaseByRef(ref a)");
    var rs = el("button", null, "重設 a = 10");
    ctrl.appendChild(b1); ctrl.appendChild(b2); ctrl.appendChild(rs);
    var box = el("div"); box.style.display = "flex"; box.style.gap = "22px"; box.style.flexWrap = "wrap";
    var out = el("div", "mono-out", "a = 10。按下按鈕看 a 會不會變。");
    var a = 10;

    function draw(x, note) {
      box.innerHTML = "";
      function card(title, val, sub, hot) {
        var d = el("div");
        d.style.border = "1px solid " + (hot ? "var(--brand2)" : "var(--line)");
        d.style.borderRadius = "10px"; d.style.padding = "10px 14px"; d.style.minWidth = "150px";
        d.innerHTML = '<div class="tiny">' + title + '</div><div style="font-family:var(--mono);font-size:22px;font-weight:700">' +
          val + '</div><div class="tiny">' + sub + "</div>";
        return d;
      }
      box.appendChild(card("外部變數 a", a, "真正的那個抽屜"));
      if (x !== null) box.appendChild(card("函式內的 x", x, "參數"));
      if (note) out.innerHTML = note;
    }
    b1.addEventListener("click", function () {
      var x = a; x = x + 1;
      draw(x, "x = a 先複製一份，再 <code>x = x + 1</code> → x 變成 " + x +
        "，但外面 a 還是 <b>" + a + "</b>（傳值只看得到副本）");
    });
    b2.addEventListener("click", function () {
      var x = a + 1; a = x;
      draw(x, "加了 <code>ref</code> → x 和 a 是同一個抽屜，所以 a 變成 <b>" + a + "</b>");
    });
    rs.addEventListener("click", function () { a = 10; draw(null, "a 重設為 10。"); });
    wrap.appendChild(ctrl); wrap.appendChild(box); wrap.appendChild(out);
    setTimeout(function () { draw(null, "a = 10。按下按鈕看 a 會不會變。"); }, 0);
    return wrap;
  };

  W.minimax = W.loopwalk;   // 別名：六大題型章節用
  window.Widgets = W;
})();
