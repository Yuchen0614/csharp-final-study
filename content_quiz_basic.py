# -*- coding: utf-8 -*-
"""基礎篇＋題型破解的題庫（會與 content_quiz.py 合併）"""

QB = []


def c(sec, lvl, q, opts, ans, why, code=None):
    QB.append({"sec": sec, "lvl": lvl, "type": "choice", "q": q, "options": opts,
               "answer": ans, "why": why, "code": code})


def t(sec, lvl, q, ans, why, code=None):
    QB.append({"sec": sec, "lvl": lvl, "type": "tf", "q": q, "answer": ans,
               "why": why, "code": code})


# ---------------- A1 程式結構 ----------------
c("basic-1", 1, "C# 的程式從哪裡開始執行？",
  ["第一行", "<code>Main</code> 方法", "最後一行", "<code>class</code> 那一行"], 1,
  "程式進入點是 <code>static void Main()</code>，不管它寫在檔案的第幾行。")

c("basic-1", 1, "在 Windows Forms 的按鈕事件裡，<code>textBox1.Text</code> 的型別是什麼？",
  ["int", "double", "<code>string</code>", "bool"], 2,
  "Text 一律是字串。要算數必須先 <code>Convert.ToInt32()</code> 轉型，要把結果放回去要 <code>.ToString()</code>。")

c("basic-1", 2, "下列哪一個<b>不是</b>編譯錯誤，而是執行時才會發生的錯誤？",
  ["少寫分號", "大括號沒配對", "把字串放進 int 變數", "存取 <code>a[5]</code>（陣列只有 5 個元素）"], 3,
  "越界是<b>執行期</b>的 IndexOutOfRangeException，編譯器不會擋（因為它不知道執行時 i 是多少）。")

# ---------------- A2 變數型別 ----------------
c("basic-2", 1, "下列哪一行<b>無法編譯</b>？",
  ["<code>int a = 5;</code>", "<code>double b = 5;</code>",
   "<code>int c = 3.5;</code>", "<code>double d = 3.5;</code>"], 2,
  "3.5 是 double，不能直接放進 int（會掉小數）。要寫 <code>(int)3.5</code>（得 3）或 <code>Convert.ToInt32(3.5)</code>（得 4）。")

c("basic-2", 2, "<code>int x = (int)3.9;</code> 與 <code>int y = Convert.ToInt32(3.9);</code>，x 與 y 分別是多少？",
  ["4 與 3", "3 與 4", "都 3", "都 4"], 1,
  "轉型 <code>(int)</code> 是<b>截掉</b>小數（3）；<code>Convert.ToInt32</code> 是<b>四捨五入</b>（4）。")

c("basic-2", 1, "在方法裡宣告 <code>int total;</code> 卻沒給值就使用，會怎樣？",
  ["total 自動是 0", "編譯錯誤（使用未指定的區域變數）", "執行時是 0", "執行時是 null"], 1,
  "區域變數沒有預設值，一定要先給值才能用（CS0165）。陣列元素與欄位才有預設值。")

c("basic-2", 2, "<code>string s1 = \"abc\"; string s2 = s1; s2 = s2 + \"d\";</code> 之後 s1 是什麼？",
  ["\"abcd\"", "\"abc\"", "\"d\"", "null"], 1,
  "字串是不可變的，<code>+</code> 會產生<b>新字串</b>再讓 s2 指過去，s1 不受影響。")

# ---------------- A3 運算子 ----------------
c("basic-3", 1, "<code>int sum = 261; int avg = sum / 3;</code> 的 avg 是多少？",
  ["87.0", "87", "88", "編譯錯誤"], 1,
  "兩個 int 相除是<b>整數除法</b>，小數被丟掉。要 <code>(double)sum / 3</code> 才是 87.0。")

c("basic-3", 1, "<code>if (num = 10)</code> 會發生什麼事？",
  ["條件永遠成立", "編譯錯誤：int 不能當 bool", "把 num 設成 10 並回傳 true", "執行時例外"], 1,
  "C# 的 if 只接受 bool。<code>num = 10</code> 的結果是 int，型別不合 → CS0029。要用 <code>==</code>。")

c("basic-3", 2, "<code>int x = 5; Console.Write(x++);</code> 印出什麼？",
  ["5", "6", "4", "編譯錯誤"], 0,
  "後置 ++ 是「先<b>用</b>再加」：先印 5，之後 x 才變 6。若是 <code>++x</code> 才會印 6。")

c("basic-3", 2, "<code>10 / 0</code>（int）與 <code>10.0 / 0</code>（double）的差別？",
  ["兩者都擲出例外", "前者擲出 DivideByZeroException，後者得到 Infinity",
   "前者得到 0，後者擲出例外", "兩者都得到 Infinity"], 1,
  "整數除以零會擲例外；浮點數除以零不會，會得到 Infinity（或 NaN）。這是「執行錯誤」的考點。")

c("basic-3", 2, "<code>if (i &lt; n &amp;&amp; a[i] &gt; 0)</code> 為什麼這樣寫比較安全？",
  ["&amp;&amp; 會自動排序", "因為短路求值：i &lt; n 不成立時，右邊不會執行",
   "因為 a[i] 會先算", "其實不安全"], 1,
  "A &amp;&amp; B 中 A 為 false 就<b>不執行 B</b>（短路），所以不會去存取越界的 a[i]。順序寫反就會越界。")

c("basic-3", 1, "<code>Convert.ToInt32(\"abc\")</code> 會怎樣？",
  ["回傳 0", "回傳 null", "擲出 FormatException", "編譯錯誤"], 2,
  "格式不對會在<b>執行時</b>擲出 FormatException。要安全轉換可用 <code>int.TryParse</code>。")

# ---------------- A4 條件 ----------------
c("basic-4", 2, """<pre class="mini">int score = 85;
if (score &gt;= 60) Console.Write("A");
if (score &gt;= 90) Console.Write("B");
else              Console.Write("C");</pre>輸出什麼？""",
  ["A", "AB", "AC", "ABC"], 2,
  "這是「if(60)」＋「if(90)…else」，兩個 if 各自判斷：85 ≥ 60 印 A；85 ≥ 90 不成立 → 印 C。")

c("basic-4", 2, """<pre class="mini">int cost = 6000;
if (cost &gt;= 2000)      Console.Write("九折");
else if (cost &gt;= 5000) Console.Write("八折");</pre>輸出什麼？""",
  ["八折", "九折", "九折八折", "什麼都不印"], 1,
  "if…else if…else 只走<b>第一條成立</b>的路。6000 ≥ 2000 已成立，後面的 else if 永遠不會執行 —— 這是判斷順序寫反。")

c("basic-4", 2, """<pre class="mini">int money = 80;
if (money &gt;= 100)
    money = money - 100;
    Console.Write("購買成功");</pre>輸出什麼？""",
  ["什麼都不印", "購買成功", "編譯錯誤", "購買成功並且 money = -20"], 1,
  "少了 { }，if 只控制「扣款」那一行；<code>Console.Write</code> 不受控制，永遠執行。")

c("basic-4", 2, """<pre class="mini">switch (x)
{
    case 1: Console.Write("一");
    case 2: Console.Write("二"); break;
}</pre>若 x = 1，輸出什麼？""",
  ["一", "二", "一二", "編譯錯誤"], 2,
  "case 1 少了 break，會<b>貫穿</b>到 case 2 繼續執行，所以印「一二」。")

c("basic-4", 1, "<code>if (age &lt; 12)</code> 在 age = 12 時成立嗎？",
  ["成立", "不成立", "編譯錯誤", "要看身高"], 1,
  "<b>&lt;</b> 不含等於。12 歲不是「未滿 12 歲」；要包含 12 才寫 <code>&lt;= 12</code>。這是邊界條件的考點。")

c("basic-4", 1, "<code>switch (x) { case BMI &lt; 18: ... }</code> 為什麼錯？",
  ["case 後面必須是常數，不能是條件式", "因為 BMI 是小數",
   "因為少了 default", "因為 switch 不能用在 int"], 0,
  "case 只能接固定值。要寫條件判斷得用 <code>case true when BMI &lt; 18:</code>（搭配 bool 的 switch）。")

# ---------------- A5 迴圈 ----------------
c("basic-5", 1, "<code>for (int i = 1; i &lt;= 5; i++)</code> 的迴圈本體執行幾次？",
  ["4", "5", "6", "無限次"], 1,
  "i = 1,2,3,4,5 都成立，共 5 次。若條件是 <code>i &lt; 5</code> 就只跑 4 次。")

c("basic-5", 2, """<pre class="mini">int sum = 0;
for (int i = 2; i &lt;= 8; i = i + 3)
    sum = sum + i;</pre>sum 是多少？""",
  ["20", "15", "35", "14"], 1,
  "i 依序是 2、5、8（11 時條件不成立），所以 sum = 2+5+8 = 15。不是 2+3+…+8。")

c("basic-5", 2, """<pre class="mini">int n = 6;
for (int i = 0; i &lt;= n; i++)
    if (n % i == 0) Console.Write(i + " ");</pre>會發生什麼？""",
  ["印出 1 2 3 6", "印出 0 1 2 3 6", "執行時擲出 DivideByZeroException", "編譯錯誤"], 2,
  "i = 0 時計算 <code>6 % 0</code>，整數除以零 → 執行期例外。起始值要改成 1。")

c("basic-5", 1, "<code>do { ... } while (false);</code> 的迴圈本體執行幾次？",
  ["0 次", "1 次", "無限次", "編譯錯誤"], 1,
  "do-while 是<b>先做再檢查</b>，所以至少執行一次。")

c("basic-5", 2, "巢狀迴圈 <code>for(i=1;i&lt;=3;i++) for(j=1;j&lt;=4;j++)</code> 的內圈本體總共執行幾次？",
  ["7 次", "12 次", "3 次", "4 次"], 1,
  "外圈 3 次 × 內圈 4 次 = 12 次。外圈每動一次，內圈就從頭跑一整輪。")

c("basic-5", 2, "在內層迴圈寫 <code>break</code>，會發生什麼？",
  ["跳出兩層迴圈", "只跳出內層，外層繼續", "結束整個方法", "跳過這一輪"], 1,
  "break 只離開<b>最靠近的那一層</b>。要一次跳兩層得用旗標或 goto（少用）；<code>return</code> 才是離開方法。")

c("basic-5", 2, "把 <code>int sum = 0;</code> 寫在 for 迴圈<b>裡面</b>，會有什麼問題？",
  ["編譯錯誤", "每一輪都歸零，最後只剩最後一個值", "會越界", "沒有問題"], 1,
  "累加器必須宣告在迴圈<b>外面</b>並歸零一次，否則每圈都重新開始。")

# ---------------- A6 陣列 ----------------
c("basic-6", 1, "<code>int[] A = new int[5];</code> 的合法索引範圍？",
  ["1~5", "0~5", "0~4", "1~4"], 2,
  "索引從 0 開始，5 個元素是 0、1、2、3、4。最大索引 = Length - 1。")

c("basic-6", 2, """<pre class="mini">int[] A = { 3, 7, 1, 9 };
int max = 0;
for (int i = 0; i &lt; A.Length; i++)
    if (A[i] &gt; max) max = A[i];</pre>若把陣列改成 { -3, -7, -1 }，max 會是多少？""",
  ["-1", "0", "-7", "編譯錯誤"], 1,
  "max 初始化為 0，而所有元素都小於 0，所以沒有任何元素能取代它 → 得到 0（錯誤答案）。正確寫法是 <code>int max = A[0];</code>。")

c("basic-6", 2, "<code>foreach (int v in A) { v = 0; }</code> 會怎樣？",
  ["把陣列全部歸零", "編譯錯誤：迭代變數是唯讀", "只改第一個", "執行時例外"], 1,
  "foreach 的迭代變數不能指定新值。要修改元素只能用 <code>for</code> 配 <code>A[i]</code>。")

c("basic-6", 2, "<code>string s = \"Hello\"; Console.Write(s[1]);</code> 印出什麼？",
  ["H", "e", "He", "編譯錯誤"], 1,
  "字串可以用索引讀單一字元，<code>s[0]</code> 是 H、<code>s[1]</code> 是 e。注意字串索引也是從 0 開始。")

c("basic-6", 1, "<code>s.ToUpper()</code> 之後原本的 s 會變大寫嗎？",
  ["會", "不會，要寫 <code>s = s.ToUpper();</code>", "會，但只改第一個字", "編譯錯誤"], 1,
  "字串不可變，方法都<b>回傳新字串</b>。沒接回 s 就等於沒做。")

# ---------------- A7 方法 ----------------
c("basic-7", 2, """<pre class="mini">static void Change(int x) { x = 999; }
static void Main() { int n = 5; Change(n); Console.Write(n); }</pre>輸出什麼？""",
  ["999", "5", "0", "編譯錯誤"], 1,
  "沒加 ref 就是<b>傳值</b>，方法內改的是副本，外面的 n 仍是 5。")

c("basic-7", 2, "<code>ref</code> 與 <code>out</code> 的差別，下列何者正確？",
  ["ref 呼叫前必須先給值；out 由方法負責給值",
   "out 呼叫前必須先給值；ref 不用",
   "兩者完全一樣",
   "ref 只能用在陣列"], 0,
  "兩者呼叫時都要寫關鍵字，差別在「誰負責給初始值」：ref 是 caller、out 是 method。")

c("basic-7", 2, "有回傳型別的方法，若某條路徑沒寫 return，會怎樣？",
  ["回傳 0", "回傳 null", "編譯錯誤 CS0161", "執行時例外"], 2,
  "「不是所有程式碼路徑都會傳回值」是<b>編譯錯誤</b>，編譯器在編譯期就擋下來。")

c("basic-7", 2, "把陣列傳進方法（沒加 ref），在方法裡改 <code>A[0] = 9</code>，外面看得到嗎？",
  ["看得到，因為陣列是參考型別", "看不到，因為是傳值",
   "只有加 ref 才看得到", "編譯錯誤"], 0,
  "陣列變數存的是「同一份資料的位置」，所以改元素外面看得到。但若方法裡寫 <code>A = new int[5]</code> 讓它指向新陣列，外面就看不到（除非 ref）。")

# ---------------- B 題型 ----------------
c("exam-1", 2, """<pre class="mini">int score = 58;
if (score &lt; 60) score = score + 5;
if (score &gt;= 60) Console.Write("及格");
else              Console.Write("不及格");</pre>輸出什麼？""",
  ["不及格", "及格", "及格不及格", "58"], 1,
  "第 2 行把 score 改成 63，所以第二個 if 成立 → 印「及格」，else 不執行。")

c("exam-2", 2, "「執行時擲出 IndexOutOfRangeException」最可能是下列哪一種錯？",
  ["少寫分號", "<code>for (int i = 0; i &lt;= A.Length; i++)</code> 存取 A[i]",
   "把 string 放進 int", "漏寫 return"], 1,
  "迴圈多跑一圈摸到 A[Length] 就越界。這是<b>執行期</b>錯誤，不是編譯錯誤。")
