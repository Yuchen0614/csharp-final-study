# -*- coding: utf-8 -*-
"""把 Python 內容輸出成前端用的 js/data.js（window.STUDY = {...}）"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content_sections import SECTIONS as _OLD
from content_basic import BASIC_SECTIONS
from content_quiz import Q as _QOLD
from content_quiz_basic import QB
from content_cards_basic import CB

# ---- 章節合併與重新編號（基礎 → 題型 → 期末主題 → 速查）----
_B = {s["id"]: s for s in BASIC_SECTIONS}
PLAN = _B["plan"]
SHEET = _B["sheet"]
BASIC = [s for s in BASIC_SECTIONS if s["id"].startswith("basic-")]
EXAM = [s for s in BASIC_SECTIONS if s["id"].startswith("exam-")]
OLD = [s for s in _OLD if s["id"] != "plan"]
SECTIONS = [PLAN] + BASIC + EXAM + OLD + [SHEET]
for _i, _s in enumerate(SECTIONS):
    _s["num"] = str(_i)

Q = QB + _QOLD

CARDS = [
 ("陣列索引從多少開始？", "0。5 個元素的合法索引是 0~4，最後一個是 Length-1。", "array-basic"),
 ("a.Length 是什麼？", "元素<b>個數</b>（不是最大索引，也不是位元組數）。", "array-basic"),
 ("new int[5] 的每個元素預設值？", "0。bool 是 false、string 與物件是 null。", "array-basic"),
 ("int[] b = a; 之後改 b[0] 會影響 a 嗎？", "會。陣列是參考型別，兩個變數指向同一份資料。", "array-basic"),
 ("a[5] 用在 5 個元素的陣列是什麼錯誤？", "執行期的 IndexOutOfRangeException（編譯不會擋）。", "array-basic"),
 ("foreach 的迭代變數可以指定新值嗎？", "不行，唯讀；要改元素只能用 for + A[i]。", "array-walk"),
 ("for 走訪陣列的正確條件？", "i &lt; A.Length（用 &lt;= 會越界）。", "array-walk"),
 ("求平均為什麼要 (double)sum / Length？", "兩個 int 相除會截斷小數，先轉型才拿得到小數。", "array-patterns"),
 ("求最大值的起手式？", "int max = A[0]; 迴圈從 i = 1 開始比。", "array-patterns"),
 ("反轉陣列的迴圈跑到哪裡停？", "i &lt; A.Length / 2，頭尾交換到中間就完成。", "array-patterns"),
 ("找不到元素時回傳什麼？", "回傳 -1（不要用 0，0 是合法索引）。", "array-patterns"),
 ("A.Length 與 GetLength 的差別？", "Length 是總元素數；GetLength(0) 是列數、GetLength(1) 是行數。", "array-2d"),
 ("二維陣列的存取順序？", "A[列, 行]，先列後行，兩者都從 0 開始。", "array-2d"),
 ("int[,] 和 int[][] 差在哪？", "int[,] 是矩形二維；int[][] 是陣列的陣列，每列可不同長。", "array-2d"),
 ("jagged 陣列怎麼宣告？", "int[][] J = new int[3][]; 再逐列 J[0] = new int[2];", "array-2d"),
 ("矩陣相乘的條件？", "A 的行數 = B 的列數；結果大小 = A 列 × B 行。", "matrix"),
 ("矩陣乘法的三層迴圈分別代表？", "i：C 的列、j：C 的行、k：共同維度（乘再加）。", "matrix"),
 ("矩陣乘法 sum 要宣告在哪裡？", "最內層之前、每算一格都要重新歸零 0。", "matrix"),
 ("轉置的指定寫法？", "T[j, i] = A[i, j];（行列互換）", "matrix"),
 ("Random.Next(1, 50) 的最大值？", "49。上限取不到。", "random"),
 ("new Random() 可以放在迴圈裡嗎？", "不行，時間種子太接近會一直抽到同一個數。", "random"),
 ("不重複抽籤的兩種常見寫法？", "① 抽到重複就重抽（do-while + 檢查前面）② 洗牌法（Fisher–Yates）。", "random"),
 ("氣泡排序第一輪保證什麼？", "最大值被推到最後一個位置。", "sort"),
 ("選擇排序每輪做什麼？", "在未排序區找最小值，與未排序區的第一個交換（每輪最多換一次）。", "sort"),
 ("交換兩數為什麼要 temp？", "第一個指定會蓋掉原值，少了暫存就兩格相同。", "sort"),
 ("有回傳值的函式漏寫 return 會怎樣？", "編譯錯誤 CS0161：不是所有路徑都會傳回值。", "func"),
 ("參數與引數的差別？", "參數是定義時宣告的變數；引數是呼叫時傳進去的實際值。", "func"),
 ("沒加 ref 的參數改得到外面的 int 嗎？", "改不到，那是副本；要有 ref 才會改到本尊。", "byvalue"),
 ("ref 與 out 的差別？", "兩邊都要寫；ref 呼叫前必須先給值，out 由函式指定、傳入前可不初始化。", "byvalue"),
 ("陣列當參數需要加 ref 嗎？", "不用。陣列是參考型別，函式內改元素外面就看得到。", "byvalue"),
 ("屬性的 set 用哪個關鍵字接新值？", "value。", "class"),
 ("建構子的名稱與回傳型別？", "名稱與類別相同，沒有回傳型別（連 void 都不寫）。", "class"),
 ("static 成員怎麼存取？", "用類別名：Student.count；不需要 new 物件。", "class"),
 ("類別成員沒寫修飾詞時的預設？", "private（struct 成員預設才是 public）。", "class"),
 ("段考看到 <= 就要想到什麼？", "是否會多跑一圈造成越界（i &lt;= A.Length 是典型陷阱）。", "traps"),
]

CARDS = CB + CARDS

for i, q in enumerate(Q):
    q["id"] = "q%02d" % (i + 1)

data = {
    "meta": {
        "title": "C# 程式語言 · 期末衝刺（含基礎篇）",
        "subtitle": "1151 程式語言（光電二合）｜基礎語法 → 題型破解 → 陣列 · 矩陣 · 亂數 · 排序 · 函式 · 類別",
        "updated": "2026-12-02",
        "notice": "考試延續期中：上機選擇題、開書考<b>只收紙本</b>。本站從「什麼是變數」開始補基礎，再拆解 20 題期中的三種題型，最後是期末主題。第 22 章是可列印的考場速查。",
    },
    "sections": SECTIONS,
    "quiz": Q,
    "cards": [{"front": f, "back": b, "sec": s} for f, b, s in CARDS],
}

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "js", "data.js")
os.makedirs(os.path.dirname(out), exist_ok=True)
with open(out, "w", encoding="utf-8") as fh:
    fh.write("// 由 build.py 自動產生，請勿手改\nwindow.STUDY = ")
    json.dump(data, fh, ensure_ascii=False, indent=1)
    fh.write(";\n")

print("sections:", len(SECTIONS),
      "| quiz:", len(Q),
      "| cards:", len(CARDS),
      "| bytes:", os.path.getsize(out))
