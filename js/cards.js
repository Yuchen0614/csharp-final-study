/* 單字卡：翻牌 + 記住了／再複習 */
(function () {
  function el(t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h !== undefined) d.innerHTML = h; return d; }

  window.runCards = function (host) {
    var deck = window.STUDY.cards.slice();
    var known = {}, i = 0;
    var KEY = "csfinal_cards_v1";
    try { known = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { known = {}; }

    var pending = deck.filter(function (c) { return !known[c.front]; });
    var order = (pending.length ? pending : deck).slice();
    shuffle(order);
    i = 0;

    host.innerHTML = "";
    var head = el("div", "row"); head.style.marginBottom = "14px";
    var info = el("div", "tiny");
    var reset = el("button", null, "重設全部卡片");
    head.appendChild(info); head.appendChild(el("div", "spacer")); head.appendChild(reset);
    host.appendChild(head);

    var deckWrap = el("div", "deck");
    host.appendChild(deckWrap);

    var bar = el("div", "rowbtns");
    var bAgain = el("button", null, "還要複習");
    var bOk = el("button", "primary", "記住了");
    var bFlip = el("button", "ghost", "翻牌（空白鍵）");
    bar.appendChild(bFlip); bar.appendChild(bAgain); bar.appendChild(bOk);
    host.appendChild(bar);

    var card, on = false;

    function render() {
      if (i >= order.length) {
        deckWrap.innerHTML = "";
        var d = el("div", "qwrap");
        var total = Object.keys(known).length;
        d.innerHTML = "<h2 style='margin-top:0'>這一輪結束</h2><p style='color:var(--ink2)'>已記住 <b>" +
          total + " / " + deck.length + "</b> 張。還沒記住的會再出現。</p>";
        deckWrap.appendChild(d);
        bar.classList.add("hidden");
        return;
      }
      bar.classList.remove("hidden");
      on = false;
      var c = order[i];
      deckWrap.innerHTML = "";
      card = el("div", "flip");
      card.innerHTML = '<div class="inner">' +
        '<div class="face"><div>' + c.front + '<div class="hint">點一下翻牌</div></div></div>' +
        '<div class="face back"><div>' + c.back + '<div class="hint">' + (window.secName(c.sec) || "") + '</div></div></div>' +
        "</div>";
      card.addEventListener("click", flip);
      deckWrap.appendChild(card);
      info.textContent = "第 " + (i + 1) + " / " + order.length + " 張　已記住 " +
        Object.keys(known).length + " / " + deck.length;
    }
    function flip() {
      if (!card) return;
      on = !on;
      card.classList.toggle("on", on);
    }
    function next(got) {
      var c = order[i];
      if (got) { known[c.front] = 1; localStorage.setItem(KEY, JSON.stringify(known)); }
      i++;
      render();
    }
    bFlip.addEventListener("click", flip);
    bOk.addEventListener("click", function () { next(true); });
    bAgain.addEventListener("click", function () { next(false); });
    reset.addEventListener("click", function () {
      known = {}; localStorage.setItem(KEY, "{}");
      order = deck.slice(); shuffle(order); i = 0; render();
    });
    document.addEventListener("keydown", function (e) {
      if (!document.getElementById("view").contains(host)) return;
      if (e.code === "Space") { e.preventDefault(); flip(); }
      if (e.key === "1") next(false);
      if (e.key === "2") next(true);
    });

    function shuffle(a) { for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = a[k]; a[k] = a[j]; a[j] = t; } }
    render();
  };
})();
