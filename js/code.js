/* C# 語法著色（極簡 tokenizer，只為了好讀，不是完整編譯器） */
(function () {
  var KW = {
    "if":1,"else":1,"switch":1,"case":1,"break":1,"default":1,"for":1,"while":1,"do":1,
    "return":1,"static":1,"public":1,"private":1,"protected":1,"class":1,"new":1,"const":1,
    "using":1,"namespace":1,"ref":1,"out":1,"foreach":1,"in":1,"true":1,"false":1,"null":1,
    "this":1,"override":1,"void":1,"when":1,"get":1,"set":1
  };
  var TY = {
    "int":1,"double":1,"string":1,"bool":1,"char":1,"object":1,"long":1,"short":1,"byte":1,
    "uint":1,"float":1,"decimal":1,"var":1
  };
  var CLS = {
    "Console":1,"Convert":1,"Random":1,"MessageBox":1,"Application":1,"Math":1,
    "Array":1,"Student":1,"Form1":1
  };

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  window.hlCS = function (src) {
    var out = [], buf = "", cls = "", i = 0, n = src.length;
    function flush() {
      if (!buf) return;
      var t = esc(buf);
      out.push(cls ? '<span class="' + cls + '">' + t + "</span>" : t);
      buf = "";
    }
    while (i < n) {
      var c = src[i];
      if (c === "/" && src[i + 1] === "/") {
        var j = src.indexOf("\n", i); if (j < 0) j = n;
        flush(); cls = "";
        out.push('<span class="cm">' + esc(src.slice(i, j)) + "</span>");
        i = j; continue;
      }
      if (c === '"') {
        var k = i + 1;
        while (k < n && src[k] !== '"') { k += (src[k] === "\\") ? 2 : 1; }
        k = Math.min(k + 1, n);
        flush(); cls = "";
        out.push('<span class="st">' + esc(src.slice(i, k)) + "</span>");
        i = k; continue;
      }
      if (/[A-Za-z_]/.test(c)) {
        var m = i + 1;
        while (m < n && /[A-Za-z0-9_]/.test(src[m])) m++;
        var w = src.slice(i, m);
        var nc = KW[w] ? "kw" : TY[w] ? "ty" : CLS[w] ? "ty" : "";
        if (nc !== cls) { flush(); cls = nc; }
        buf += w; i = m; continue;
      }
      if (/[0-9]/.test(c)) {
        var q = i + 1;
        while (q < n && /[0-9.]/.test(src[q])) q++;
        if (cls !== "nu") { flush(); cls = "nu"; }
        buf += src.slice(i, q); i = q; continue;
      }
      if (cls) { flush(); cls = ""; }
      buf += c; i++;
    }
    flush();
    return out.join("");
  };
})();
