# -*- coding: utf-8 -*-
"""產生「考場速查」A4 PDF（開書考用，只收紙本）。
輸出：考場速查_開書考用.pdf（4 頁）、考場速查_一頁A4.pdf（1 頁）
"""
import io, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

CSS = """
@page { size: A4 portrait; margin: 8mm 7mm; }
* { box-sizing: border-box; }
body { font-family: "Microsoft JhengHei","Noto Sans TC","Segoe UI",sans-serif;
       font-size: 8.5pt; line-height: 1.4; color:#111; margin:0; }
h1 { font-size: 13pt; margin: 0 0 1mm; letter-spacing:.3px; }
h1 small { font-size:8.2pt; font-weight:400; color:#666; }
h2 { font-size: 9.5pt; margin: 2.6mm 0 1.2mm; padding: 1mm 2mm;
     background:#1f3b63; color:#fff; border-radius:2px; page-break-after:avoid; }
h3 { font-size: 8.8pt; margin: 1.8mm 0 0.8mm; color:#1f3b63; page-break-after:avoid; }
.page { page-break-after: always; }
.page:last-child { page-break-after: auto; }
.cols { column-count: 2; column-gap: 5mm; column-rule: 0.3pt solid #d8dee7; }
table { width:100%; border-collapse: collapse; margin: 0 0 1.5mm; font-size:7.6pt; page-break-inside:auto; }
th,td { border: 0.4pt solid #b9c3d0; padding: 0.6mm 1.1mm; vertical-align: top; }
th { background:#e8eef7; font-weight:700; text-align:left; }
td.c { text-align:center; white-space:nowrap; }
code { font-family: Consolas,"Courier New",monospace; font-size:7.9pt;
       background:#eef2f7; padding:0 .6mm; border-radius:1px; }
pre { font-family: Consolas,"Courier New",monospace; font-size:7.2pt; line-height:1.32;
      background:#f4f6f9; border-left:2.2pt solid #1f3b63; padding:1.1mm 2mm; margin:0 0 1.5mm;
      white-space:pre-wrap; page-break-inside:avoid; }
.k { background:#fff8e6; border-left:2.2pt solid #c8890a; padding:1mm 2mm; margin:0 0 1.5mm;
     font-size:8pt; page-break-inside:avoid; }
.k b { color:#8a5b00; }
.w { background:#fdeeee; border-left:2.2pt solid #c0392b; padding:1mm 2mm; margin:0 0 1.5mm;
     font-size:8pt; page-break-inside:avoid; }
.w b { color:#a32b1e; }
.foot { font-size:7.4pt; color:#667; margin-top:1.5mm; border-top:0.3pt solid #ccd; padding-top:1mm; }
/* 單頁版：字大一點、塞滿版面 */
.one { font-size: 9.3pt; line-height:1.44; }
.one table { font-size: 8.3pt; }
.one pre { font-size: 7.9pt; }
.one .k, .one .w { font-size: 8.7pt; }
.one h2 { font-size: 10pt; }
"""

P1 = """
<h1>考場速查 1／4　語法速查 <small>1151 程式語言（光電二合）｜開書考用紙本</small></h1>
<div class="cols">

<h2>① 型別與宣告</h2>
<table>
<tr><th>型別</th><th>裝什麼</th><th>宣告</th></tr>
<tr><td><code>int</code></td><td>整數</td><td><code>int n = 5;</code></td></tr>
<tr><td><code>double</code></td><td>小數（預設）</td><td><code>double d = 1.5;</code></td></tr>
<tr><td><code>bool</code></td><td>true／false</td><td><code>bool ok = true;</code></td></tr>
<tr><td><code>char</code></td><td>一個字元（單引號）</td><td><code>char c = 'A';</code></td></tr>
<tr><td><code>string</code></td><td>字串（雙引號）</td><td><code>string s = "hi";</code></td></tr>
<tr><td><code>var</code></td><td>讓編譯器猜</td><td><code>var x = 3.5; // double</code></td></tr>
</table>
<div class="w"><b>int 不能裝小數</b> → <code>int x = 3.5;</code> 編譯錯誤。<br>
<code>(int)3.9</code> → 3（截掉）；<code>Convert.ToInt32(3.9)</code> → 4（四捨五入）。</div>

<h2>② 型別轉換</h2>
<table>
<tr><th>寫法</th><th>用途</th><th>失敗時</th></tr>
<tr><td><code>double d = 5;</code></td><td>小→大（隱含）</td><td>不會</td></tr>
<tr><td><code>(int)d</code></td><td>大→小（截斷）</td><td>不檢查</td></tr>
<tr><td><code>Convert.ToInt32(s)</code></td><td>字串→數字</td><td>擲例外</td></tr>
<tr><td><code>int.Parse(s)</code></td><td>字串→數字</td><td>擲例外</td></tr>
<tr><td><code>x.ToString()</code></td><td>任何→字串</td><td>幾乎不會</td></tr>
</table>
<div class="k"><b>textBox 一定是字串</b>：讀 <code>Convert.ToInt32(textBox1.Text)</code>；
寫 <code>textBox1.Text = x.ToString();</code></div>

<h2>③ 運算子</h2>
<table>
<tr><th>類別</th><th>符號</th><th>注意</th></tr>
<tr><td>算術</td><td><code>+ - * / %</code></td><td><code>7/2 = 3</code>（整數除法）<br><code>7.0/2 = 3.5</code><br><code>7%2 = 1</code></td></tr>
<tr><td>比較</td><td><code>== != &gt; &lt; &gt;= &lt;=</code></td><td>結果是 true／false</td></tr>
<tr><td>邏輯</td><td><code>&amp;&amp; || !</code></td><td><code>&amp;&amp;</code> 有短路</td></tr>
<tr><td>指定</td><td><code>= += -= *= /= %=</code></td><td><code>a+=b</code> ＝ <code>a=a+b</code></td></tr>
<tr><td>遞增</td><td><code>x++ / ++x</code></td><td>後置先用再加</td></tr>
<tr><td>三元</td><td><code>條件 ? A : B</code></td><td>成立拿 A</td></tr>
</table>
<div class="w"><b><code>=</code> 是存值、<code>==</code> 才是比較</b><br>
<code>if (num = 10)</code> → 編譯錯誤（int 不能當 bool）。</div>

<h2>④ 條件結構</h2>
<table>
<tr><th>寫法</th><th>行為</th></tr>
<tr><td><code>if (x) { }</code></td><td>成立才執行</td></tr>
<tr><td><code>if / else</code></td><td>二選一</td></tr>
<tr><td><code>if / else if / else</code></td><td><b>三選一</b>：走第一條成立的就結束</td></tr>
<tr><td>兩個獨立 <code>if</code></td><td><b>各判斷一次</b>，可能執行兩段</td></tr>
<tr><td>巢狀 if</td><td>先大方向，再細節</td></tr>
<tr><td><code>switch</code></td><td>跳到符合的 case，需 <code>break</code></td></tr>
</table>
<div class="w"><b>else 只配對最近的那個 if</b>。沒有 <code>{ }</code> 時，if 只管<b>下一行</b>。<br>
<code>if (x &gt; 0);</code> 那個分號是空敘述 → if 什麼都沒控制。</div>

<h2>⑤ 迴圈</h2>
<table>
<tr><th>寫法</th><th>檢查時機</th><th>最少次數</th></tr>
<tr><td><code>for (int i=0; i&lt;n; i++)</code></td><td>每輪開始前</td><td class="c">0</td></tr>
<tr><td><code>while (條件)</code></td><td>每輪開始前</td><td class="c">0</td></tr>
<tr><td><code>do { } while (條件);</code></td><td>每輪<b>結束後</b></td><td class="c">1</td></tr>
<tr><td><code>foreach (var v in A)</code></td><td>整個集合</td><td class="c">0</td></tr>
</table>
<pre>for (int i = 1; i &lt;= 5; i++)   // 1 2 3 4 5
    Console.Write(i);

int i = 1;
while (i &lt;= 5) { Console.Write(i); i++; }

do { ... } while (條件);   // 至少跑一次</pre>
<div class="w"><b>break</b> 離開整個迴圈；<b>continue</b> 只跳過本輪；<b>return</b> 離開方法。<br>
<code>i &lt;= A.Length</code> 一定越界，要 <code>i &lt; A.Length</code>。</div>

<h2>⑥ 輸出與輸入</h2>
<pre>// 主控台
Console.WriteLine("Hello");          // 印出並換行
Console.Write("A");                  // 印出不換行
string s = Console.ReadLine();       // 讀一行（string）

// Windows Forms
int a = Convert.ToInt32(textBox1.Text);
textBox2.Text = a.ToString();
MessageBox.Show("總和是 " + a);

// 字串插值（比 + 串接清楚）
string msg = $"姓名 {name}，分數 {score}";
string msg2 = $"{a} + {b} = {a + b}";</pre>

<h2>⑦ 常見編譯錯誤訊息</h2>
<table>
<tr><th>訊息（英文關鍵字）</th><th>意思</th></tr>
<tr><td><code>CS1002 ; expected</code></td><td>少分號</td></tr>
<tr><td><code>CS1513 } expected</code></td><td>大括號沒配對</td></tr>
<tr><td><code>CS0029 Cannot convert</code></td><td>型別不合（如 int → string）</td></tr>
<tr><td><code>CS0165 Use of unassigned</code></td><td>區域變數沒給值就用</td></tr>
<tr><td><code>CS0161 not all code paths return</code></td><td>有回傳型別卻漏 return</td></tr>
<tr><td><code>CS0168 variable declared but never used</code></td><td>宣告了沒用（警告）</td></tr>
</table>
<div class="k"><b>考題若問「為什麼無法編譯」</b>，答案通常是型別（CS0029）或語法（CS1002／CS1513）。</div>

<h2>⑧ 預設值與命名</h2>
<table>
<tr><th>宣告在哪</th><th>沒給值時</th></tr>
<tr><td>方法裡的區域變數</td><td><b>編譯錯誤</b>（不能使用未指定變數）</td></tr>
<tr><td>類別的欄位</td><td>數字 0、bool false、string／物件 null</td></tr>
<tr><td>陣列元素</td><td><code>new int[5]</code> 全 0、<code>new string[3]</code> 全 null</td></tr>
</table>
<div class="k"><b>命名</b>：字母／底線／數字，不能數字開頭，不能是保留字，大小寫有別。<br>
<code>const</code> 宣告後不能再指定。</div>

</div>
<div class="foot">考場速查 1／4　語法速查　｜　搭配網站第 1–7 章（基礎篇）</div>
"""

P2 = """
<h1>考場速查 2／4　題型破解 <small>判斷輸出 · 找錯 · 改錯</small></h1>
<div class="cols">

<h2>① 三種題型與答法</h2>
<table>
<tr><th>題目問法</th><th>你要做的事</th></tr>
<tr><td>「執行後顯示什麼？」</td><td>抄初值 → 一行一行更新 → 畫表</td></tr>
<tr><td>「錯在哪一行？」</td><td>寫行號，並說出錯誤種類</td></tr>
<tr><td>「要改成哪一行？」</td><td>寫出<b>完整</b>的正確那一行</td></tr>
</table>

<h2>② 五步追蹤法</h2>
<div class="k"><b>①</b> 抄下所有變數初值　<b>②</b> 標出會改變變數的行<br>
<b>③</b> 一行一行執行並更新表格　<b>④</b> 先判斷結構種類（獨立 if？else if？巢狀？）<br>
<b>⑤</b> 答案寫「顯示什麼」，多個訊息要寫<b>順序</b></div>

<h3>範例：變數被前一行改過</h3>
<pre>int score = 58;
if (score &lt; 60) score = score + 5;   // 58 → 63
if (score &gt;= 60) Console.Write("及格");
else              Console.Write("不及格");</pre>
<table>
<tr><th>步驟</th><th>score</th><th>顯示</th></tr>
<tr><td>① 初值</td><td class="c">58</td><td>—</td></tr>
<tr><td>② 58&lt;60 → 加 5</td><td class="c"><b>63</b></td><td>—</td></tr>
<tr><td>③ 63&gt;=60 成立</td><td class="c">63</td><td>及格</td></tr>
<tr><td>④ else 跳過</td><td class="c">63</td><td>（不印不及格）</td></tr>
</table>

<h3>範例：兩個獨立 if</h3>
<pre>int s = 85;
if (s &gt;= 60) Console.Write("A");
if (s &gt;= 90) Console.Write("B");
else          Console.Write("C");    →  A C</pre>
<div class="w">不是 if…else if！85 ≥ 60 印 A；85 ≥ 90 不成立 → else 印 C。</div>

<h3>範例：迴圈加總</h3>
<pre>int sum = 0;
for (int i = 2; i &lt;= 8; i = i + 3) sum += i;   // 2+5+8 = 15</pre>
<table>
<tr><th>圈</th><th>i</th><th>條件</th><th>sum</th></tr>
<tr><td>1</td><td class="c">2</td><td>true</td><td class="c">2</td></tr>
<tr><td>2</td><td class="c">5</td><td>true</td><td class="c">7</td></tr>
<tr><td>3</td><td class="c">8</td><td>true</td><td class="c">15</td></tr>
<tr><td>—</td><td class="c">11</td><td>false</td><td class="c">15</td></tr>
</table>

<h2>③ 十大錯誤（考前只看這張）</h2>
<table>
<tr><th>#</th><th>錯</th><th>症狀</th><th>改成</th></tr>
<tr><td>1</td><td><code>if (num = 10)</code></td><td>編譯錯誤</td><td><code>==</code></td></tr>
<tr><td>2</td><td><code>if (x&gt;0);</code></td><td>空敘述</td><td>刪分號</td></tr>
<tr><td>3</td><td>if 下兩行沒 { }</td><td>第二行永遠執行</td><td>加大括號</td></tr>
<tr><td>4</td><td><code>i &lt;= A.Length</code></td><td>越界（執行期）</td><td><code>i &lt; A.Length</code></td></tr>
<tr><td>5</td><td><code>n % i</code>，i=0</td><td>除以零（執行期）</td><td>i 從 1 開始</td></tr>
<tr><td>6</td><td><code>int avg = sum/n;</code></td><td>小數被截掉</td><td><code>(double)sum/n</code></td></tr>
<tr><td>7</td><td>case 少 break</td><td>貫穿印多行</td><td>補 break</td></tr>
<tr><td>8</td><td>漏 return</td><td>CS0161 編譯錯誤</td><td>每條路徑都 return</td></tr>
<tr><td>9</td><td><code>Text = 100;</code></td><td>int 不能給 string</td><td><code>100.ToString()</code></td></tr>
<tr><td>10</td><td>建構子寫 void</td><td>new 時不執行</td><td>刪 void</td></tr>
</table>

<h2>④ 三種「錯」怎麼分</h2>
<table>
<tr><th>種類</th><th>例子</th></tr>
<tr><td><b>編譯</b></td><td>少分號、型別不合、<code>if (=)</code>、漏 return</td></tr>
<tr><td><b>執行</b></td><td>越界、除以零、Convert 失敗</td></tr>
<tr><td><b>邏輯</b></td><td>判斷順序反、<code>!=</code> 寫成 <code>==</code></td></tr>
</table>

<h2>⑤ 巢狀 if：先大後小</h2>
<pre>int age = 12, height = 155;
if (age &lt; 12)  Console.Write("兒童票");
else {
    if (height &gt;= 150) Console.Write("全票");
    else                Console.Write("優惠票");
}
// age=12 → 12&lt;12 不成立 → 看身高 → 155&gt;=150 → 全票</pre>
<div class="w"><b>&lt;</b> 不含等於！12 歲不算「未滿 12 歲」。要含 12 就寫 <code>&lt;= 12</code>。</div>

<h2>⑥ switch 搭配 when 條件</h2>
<pre>switch (true) {
  case true when BMI &lt; 18: grade = "過輕"; break;
  case true when BMI &lt; 24: grade = "正常"; break;
  case true when BMI &lt; 27: grade = "過重"; break;
  default:                 grade = "肥胖"; break;
}
// 由上往下比，第一個符合就 break
// 範圍小的要放前面，否則大範圍先吃掉</pre>

<h2>⑦ 邊界條件對照</h2>
<table>
<tr><th>寫法</th><th>age = 12 時</th></tr>
<tr><td><code>age &lt; 12</code></td><td>false（不含 12）</td></tr>
<tr><td><code>age &lt;= 12</code></td><td>true</td></tr>
<tr><td><code>age &gt; 12</code></td><td>false</td></tr>
<tr><td><code>age &gt;= 12</code></td><td>true</td></tr>
</table>
<div class="k">看到 <code>&lt;</code> 與 <code>&lt;=</code> 的題目，先代入<b>邊界那個數字</b>測一次。</div>

<h2>⑧ 30 秒自測（考前掃一遍）</h2>
<div class="k">
① <code>int avg = 250/3;</code> → <b>83</b>（不是 83.33）<br>
② <code>if (n = 5)</code> → <b>編譯錯誤</b><br>
③ <code>for (i=0;i&lt;=5;i++)</code> 跑 <b>6</b> 次<br>
④ <code>6 % 0</code> → <b>執行期例外</b><br>
⑤ <code>int max = 0;</code> 配全負數陣列 → <b>錯</b><br>
⑥ <code>switch</code> 少 break → <b>貫穿</b><br>
⑦ <code>x = 58; if(x&lt;60) x+=5;</code> 之後 x = <b>63</b><br>
⑧ <code>s.ToUpper()</code> 沒接回 s → <b>沒作用</b>
</div>

</div>
<div class="foot">考場速查 2／4　題型破解　｜　搭配網站第 8–9 章</div>
"""

P3 = """
<h1>考場速查 3／4　樣板程式碼 <small>照抄、改變數名</small></h1>
<div class="cols">

<h2>① 一維陣列四樣板</h2>
<pre>int[] A = { 5, 8, 2, 9, 1 };

// 求和 / 平均
int sum = 0;
for (int i = 0; i &lt; A.Length; i++) sum += A[i];
double avg = (double)sum / A.Length;

// 最大 / 最小
int max = A[0], min = A[0];
for (int i = 1; i &lt; A.Length; i++) {
    if (A[i] &gt; max) max = A[i];
    if (A[i] &lt; min) min = A[i];
}

// 找索引（找不到 -1）
int idx = -1;
for (int i = 0; i &lt; A.Length; i++)
    if (A[i] == target) { idx = i; break; }

// 反轉
for (int i = 0; i &lt; A.Length / 2; i++) {
    int t = A[i];
    A[i] = A[A.Length - 1 - i];
    A[A.Length - 1 - i] = t;
}</pre>

<h2>② 二維與不規則陣列</h2>
<pre>int[,] A = new int[3, 4];        // 3 列 4 行
Console.Write(A.GetLength(0));   // 3（列）
Console.Write(A.GetLength(1));   // 4（行）
Console.Write(A.Length);         // 12（總數）

for (int i = 0; i &lt; A.GetLength(0); i++)
    for (int j = 0; j &lt; A.GetLength(1); j++)
        A[i, j] = i * 4 + j;     // 先列後行

// 不規則陣列
int[][] J = new int[3][];
J[0] = new int[2];
J[1] = new int[4];
J[2] = new int[3];
Console.Write(J[1].Length);      // 4</pre>

<h2>③ 矩陣運算</h2>
<pre>// 相加（大小要一樣）
C[i, j] = A[i, j] + B[i, j];

// 轉置（B 是 4×3 → T 是 3×4）
T[j, i] = A[i, j];

// 相乘 C = A(n×m) × B(m×p) → n×p
for (int i = 0; i &lt; n; i++)
  for (int j = 0; j &lt; p; j++) {
      int s = 0;
      for (int k = 0; k &lt; m; k++) s += A[i, k] * B[k, j];
      C[i, j] = s;
  }</pre>
<div class="k"><b>相乘條件</b>：A 的行數（m）＝ B 的列數。<br>
<b>三層迴圈</b>：i＝結果的列、j＝結果的行、k＝共同維度。<br>
<b>s 一定要宣告在最內層之前</b>，每算一格重新歸零。</div>

<h2>④ 排序</h2>
<pre>// 氣泡：每輪把最大值推到後面
for (int i = 0; i &lt; n - 1; i++)
  for (int j = 0; j &lt; n - 1 - i; j++)
    if (A[j] &gt; A[j + 1]) { int t=A[j]; A[j]=A[j+1]; A[j+1]=t; }

// 選擇：每輪找最小值換到前面
for (int i = 0; i &lt; n - 1; i++) {
    int m = i;
    for (int j = i + 1; j &lt; n; j++)
        if (A[j] &lt; A[m]) m = j;
    if (m != i) { int t=A[i]; A[i]=A[m]; A[m]=t; }
}

// 插入：把目前的值插進前面已排好的部分
for (int i = 1; i &lt; n; i++) {
    int key = A[i], j = i - 1;
    while (j &gt;= 0 &amp;&amp; A[j] &gt; key) { A[j+1] = A[j]; j--; }
    A[j+1] = key;
}</pre>
<div class="k"><b>氣泡</b>：第一輪後最大值在最後。<b>選擇</b>：每輪最多交換一次。<br>
<b>插入</b>：前面已排序，逐一把 key 塞進去。三者都是<b>升冪</b>；要降冪把 <code>&gt;</code> 改 <code>&lt;</code>。</div>

<h2>⑤ 亂數與不重複抽籤（樂透）</h2>
<pre>Random r = new Random();          // 只 new 一次！
int n = r.Next(1, 50);            // 1~49（上限取不到）

// 重抽法
int[] pick = new int[6];
for (int i = 0; i &lt; 6; i++) {
    int v; bool dup;
    do {
        v = r.Next(1, 50); dup = false;
        for (int j = 0; j &lt; i; j++)
            if (pick[j] == v) dup = true;
    } while (dup);
    pick[i] = v;
}

// 洗牌法
int[] pool = new int[49];
for (int i = 0; i &lt; 49; i++) pool[i] = i + 1;
for (int i = 0; i &lt; 6; i++) {
    int k = r.Next(i, 49);
    int t = pool[i]; pool[i] = pool[k]; pool[k] = t;
}</pre>
<div class="w"><b>Random 不能放在迴圈裡 new</b>：時間種子太接近，會一直抽到同一個數。</div>

<h2>⑥ 字串處理樣板</h2>
<pre>string s = "  Hello,World  ";
s = s.Trim();                   // 去前後空白 → "Hello,World"
string[] p = s.Split(',');      // ["Hello","World"]
Console.Write(s.ToUpper());     // HELLO,WORLD
Console.Write(s.IndexOf("W"));  // 6
Console.Write(s.Substring(0, 5)); // Hello

for (int i = 0; i &lt; s.Length; i++)   // 逐字元
    if (s[i] == 'o') count++;</pre>

<h2>⑦ 巢狀迴圈印圖形</h2>
<pre>for (int i = 1; i &lt;= 5; i++) {          // 直角三角形
    for (int j = 1; j &lt;= i; j++) Console.Write("*");
    Console.WriteLine();
}</pre>
<div class="k"><b>內圈上限常跟外圈有關</b>（<code>j &lt;= i</code>），總次數不是固定的「外×內」。</div>

</div>
<div class="foot">考場速查 3／4　樣板程式碼　｜　搭配網站第 10–17 章</div>
"""

P4 = """
<h1>考場速查 4／4　函式 · 類別 · 檢查清單 <small>考前 10 分鐘看這頁</small></h1>
<div class="cols">

<h2>① 方法四種寫法</h2>
<pre>// 不進不出
static void PrintTitle() { Console.WriteLine("成績單"); }

// 有進不出
static void Show(string name, int score)
{ Console.WriteLine(name + "：" + score); }

// 有進有出
static double Average(int[] A) {
    int sum = 0;
    for (int i = 0; i &lt; A.Length; i++) sum += A[i];
    return (double)sum / A.Length;
}</pre>
<table>
<tr><th>名詞</th><th>意思</th></tr>
<tr><td>參數</td><td>定義時寫的變數（<code>int a</code>）</td></tr>
<tr><td>引數</td><td>呼叫時傳的值（<code>F(3)</code>）</td></tr>
<tr><td><code>void</code></td><td>不回傳</td></tr>
<tr><td><code>return</code></td><td>交回值並<b>立刻結束</b>方法</td></tr>
</table>
<div class="w">有回傳型別卻有路徑沒 return → <b>CS0161 編譯錯誤</b>。</div>

<h2>② 傳值 / ref / out</h2>
<table>
<tr><th></th><th>傳值</th><th>ref</th><th>out</th></tr>
<tr><td>改到本尊</td><td>否</td><td>是</td><td>是</td></tr>
<tr><td>呼叫前先給值</td><td>要</td><td><b>要</b></td><td><b>不用</b></td></tr>
<tr><td>方法內必須指定</td><td>不用</td><td>不用</td><td><b>要</b></td></tr>
<tr><td>呼叫寫法</td><td><code>F(n)</code></td><td><code>F(ref n)</code></td><td><code>F(out n)</code></td></tr>
</table>
<pre>static void Change(int x) { x = 9; }
static void ChangeRef(ref int x) { x = 9; }

int n = 5;
Change(n);        // n 仍是 5
ChangeRef(ref n); // n 變 9</pre>
<div class="k"><b>陣列是參考型別</b>，不用 ref 就能改元素；但方法裡 <code>A = new int[5]</code> 讓它指向新陣列，外面看不到（除非 ref）。</div>

<h2>③ 類別與屬性</h2>
<pre>class Student
{
    private int score;                  // 欄位（預設 private）
    public static int Count = 0;        // 靜態欄位

    public int Score                    // 屬性
    {
        get { return score; }
        set { score = value; }          // value 是傳進來的值
    }

    public Student() { Count++; }       // 建構子：沒有回傳型別
}

// 使用
Student s = new Student();
s.Score = 90;                  // 呼叫 set
Console.Write(s.Score);        // 呼叫 get
Console.Write(Student.Count);  // static 用類別名</pre>
<table>
<tr><th>名詞</th><th>重點</th></tr>
<tr><td>欄位</td><td>類別裡的變數，沒寫修飾詞＝private</td></tr>
<tr><td>屬性</td><td>get／set；set 裡的新值叫 <code>value</code></td></tr>
<tr><td>建構子</td><td>名稱同類別、<b>不能寫 void</b></td></tr>
<tr><td>static</td><td>屬於類別，用 <code>類別名.成員</code>，不需 new</td></tr>
</table>

<h2>④ 考前檢查清單</h2>
<div class="k">
□ 索引從 0 開始，長度是 <code>Length</code>，最大索引 <code>Length-1</code><br>
□ 迴圈條件是 <code>&lt;</code> 不是 <code>&lt;=</code><br>
□ 求平均有沒有 <code>(double)</code>？<br>
□ <code>sum</code>／<code>count</code> 是否宣告在迴圈外並歸零？<br>
□ <code>max</code> 是否用 <code>A[0]</code> 初始化？<br>
□ if 的大括號有沒有包住該包的兩行？<br>
□ switch 每個 case 都有 break？<br>
□ 有回傳值的方法每條路徑都有 return？<br>
□ 放進 Text 的是不是 <code>.ToString()</code> 過的字串？<br>
□ 找不到元素時回傳 <b>-1</b>（不是 0）？
</div>

<h2>⑤ 常用 API 速查</h2>
<table>
<tr><th>想做的事</th><th>寫法</th></tr>
<tr><td>字串長度</td><td><code>s.Length</code></td></tr>
<tr><td>取子字串</td><td><code>s.Substring(start, len)</code></td></tr>
<tr><td>找位置</td><td><code>s.IndexOf("x")</code></td></tr>
<tr><td>切割</td><td><code>"a,b".Split(',')</code></td></tr>
<tr><td>大小寫</td><td><code>s.ToUpper() / ToLower()</code></td></tr>
<tr><td>數字轉字串</td><td><code>n.ToString("F2")</code>（兩位小數）</td></tr>
<tr><td>字串轉數字</td><td><code>int.Parse(s)</code></td></tr>
<tr><td>四捨五入</td><td><code>Math.Round(x, 2)</code></td></tr>
<tr><td>絕對值／次方</td><td><code>Math.Abs(x)</code>／<code>Math.Pow(x, 2)</code></td></tr>
</table>

<h2>⑥ 作答流程（照這個順序）</h2>
<div class="k">
<b>①</b> 先掃一遍題目，把「一看就會」的做掉（拿基本分）<br>
<b>②</b> 判斷輸出題：抄初值 → 畫表 → 一行一行更新<br>
<b>③</b> 找錯題：先判斷是編譯／執行／邏輯哪一種<br>
<b>④</b> 不確定的先標記，全部做完再回來（不要卡住）<br>
<b>⑤</b> 最後 5 分鐘：檢查有沒有「看錯題目問什麼」
</div>

<h2>⑦ 題型對照：看到什麼就想到什麼</h2>
<table>
<tr><th>題目出現</th><th>先想</th></tr>
<tr><td><code>int[]</code>／<code>new int[</code></td><td>索引 0 起、Length、參考型別</td></tr>
<tr><td><code>for (… i &lt;=</code></td><td>是不是越界</td></tr>
<tr><td><code>%</code></td><td>整除判斷、除以零</td></tr>
<tr><td><code>/</code> 兩邊都 int</td><td>整數除法（小數被丟）</td></tr>
<tr><td><code>switch</code></td><td>有沒有 break、case 是否常數</td></tr>
<tr><td><code>=</code> 在 if 裡</td><td>編譯錯誤（要 ==）</td></tr>
<tr><td><code>ref</code>／<code>out</code></td><td>呼叫時也要寫、out 不用先給值</td></tr>
<tr><td><code>static</code></td><td>用類別名存取、不需 new</td></tr>
<tr><td><code>textBox.Text</code></td><td>字串（要 Convert／ToString）</td></tr>
</table>

</div>
<div class="foot">考場速查 4／4　函式·類別·檢查清單　｜　祝考試順利</div>
"""

ONE = """
<h1>考場速查（單頁） <small>1151 程式語言｜開書考</small></h1>
<div class="cols">
<h2>型別與轉換</h2>
<table>
<tr><td><code>int</code> 整數</td><td><code>double</code> 小數</td><td><code>bool</code> true/false</td></tr>
<tr><td><code>char</code> 'A'</td><td><code>string</code> "hi"</td><td><code>var</code> 自動猜</td></tr>
</table>
<div class="w">int 不能裝小數。<code>(int)3.9</code>=3（截斷）、<code>Convert.ToInt32(3.9)</code>=4（四捨五入）。<br>
TextBox 是字串：讀用 <code>Convert.ToInt32(...)</code>，寫用 <code>.ToString()</code>。</div>

<h2>運算子</h2>
<div class="k"><code>7/2=3</code>（整數除法）　<code>7.0/2=3.5</code>　<code>7%2=1</code>　
<code>a+=b</code>＝<code>a=a+b</code>　<code>x++</code> 先用再加</div>
<div class="w"><code>=</code> 存值、<code>==</code> 比較。<code>if (num = 10)</code> → 編譯錯誤（int 不是 bool）。</div>

<h2>條件</h2>
<div class="k"><code>if…else if…else</code> 只走<b>第一條成立</b>的路；兩個獨立 <code>if</code> 會各判斷一次。<br>
<code>else</code> 配對<b>最近</b>的 if。沒有 <code>{ }</code> 時 if 只管下一行。<br>
<code>switch</code> 每個 case 要 <code>break</code>；<code>case</code> 只能接常數，條件式用 <code>case true when …:</code></div>

<h2>迴圈</h2>
<div class="k"><code>for</code>／<code>while</code> 最少 0 次、<code>do-while</code> 最少 1 次。<br>
<code>break</code> 離開整個迴圈、<code>continue</code> 跳過本輪。<br>
<b>i &lt; A.Length</b>（不是 &lt;=）。巢狀迴圈總次數＝外圈×內圈。</div>

<h2>陣列</h2>
<table>
<tr><td>索引 0 起</td><td>長度 <code>A.Length</code></td><td>最大索引 Length-1</td></tr>
<tr><td colspan="3"><code>int[,] B = new int[3,4]</code>：<code>GetLength(0)</code>=列、<code>(1)</code>=行、<code>Length</code>=12</td></tr>
</table>
<div class="k">求平均 <code>(double)sum/n</code>；最大值 <code>= A[0]</code>；找不到回 <b>-1</b>；陣列是參考型別（<code>b=a</code> 同資料）。</div>

<h2>四個樣板</h2>
<pre>int sum = 0;
for (int i = 0; i &lt; A.Length; i++) sum += A[i];
double avg = (double)sum / A.Length;

int max = A[0];
for (int i = 1; i &lt; A.Length; i++) if (A[i] &gt; max) max = A[i];

for (int i = 0; i &lt; n; i++)
  for (int j = 0; j &lt; p; j++) {
      int s = 0;
      for (int k = 0; k &lt; m; k++) s += A[i,k] * B[k,j];
      C[i,j] = s;
  }</pre>

<h2>十大錯誤</h2>
<div class="w">
1 <code>if (num = 10)</code> → <code>==</code>　
2 <code>if (x&gt;0);</code> → 刪分號<br>
3 if 下兩行沒 { } → 加大括號　
4 <code>i &lt;= Length</code> → 越界<br>
5 <code>n % 0</code> → i 從 1 開始　
6 <code>int avg = sum/n</code> → <code>(double)</code><br>
7 case 少 break → 貫穿　
8 漏 return → CS0161<br>
9 <code>Text = 100</code> → <code>.ToString()</code>　
10 建構子寫 void → 刪 void
</div>

<h2>函式</h2>
<div class="k">參數是定義、引數是呼叫；<code>ref</code> 呼叫前先給值、<code>out</code> 由方法給；陣列不用 ref 就能改元素。</div>

<h2>排序（升冪）</h2>
<pre>// 氣泡：每輪把大的往後推
for (int i = 0; i &lt; n - 1; i++)
  for (int j = 0; j &lt; n - 1 - i; j++)
    if (A[j] &gt; A[j+1]) { int t=A[j]; A[j]=A[j+1]; A[j+1]=t; }

// 選擇：每輪找最小換到前面
for (int i = 0; i &lt; n - 1; i++) {
    int m = i;
    for (int j = i+1; j &lt; n; j++) if (A[j] &lt; A[m]) m = j;
    if (m != i) { int t=A[i]; A[i]=A[m]; A[m]=t; }
}</pre>

<h2>不重複抽籤</h2>
<pre>Random r = new Random();          // 只 new 一次
int[] pick = new int[6];
for (int i = 0; i &lt; 6; i++) {
    int v; bool dup;
    do { v = r.Next(1, 50); dup = false;
         for (int j = 0; j &lt; i; j++) if (pick[j] == v) dup = true;
    } while (dup);
    pick[i] = v;
}</pre>

<h2>ref／out</h2>
<table>
<tr><th></th><th>ref</th><th>out</th></tr>
<tr><td>呼叫前先給值</td><td>要</td><td>不用</td></tr>
<tr><td>方法內要指定</td><td>不用</td><td>要</td></tr>
<tr><td>呼叫寫法</td><td><code>F(ref n)</code></td><td><code>F(out n)</code></td></tr>
</table>

<h2>考前檢查</h2>
<div class="k">
□ 索引 0 起、<code>Length</code> 是元素數　□ 迴圈用 <code>&lt;</code> 不用 <code>&lt;=</code><br>
□ 平均要 <code>(double)sum/n</code>　□ <code>max = A[0]</code>　□ 找不到回 <b>-1</b><br>
□ <code>sum</code>／<code>count</code> 在迴圈外歸零　□ <code>switch</code> 有 break<br>
□ 有回傳就每條路徑都 return　□ Text 放的是 <code>.ToString()</code>
</div>

</div>
<div class="foot">C# 考場速查（單頁版）　·　詳細內容見網站第 1–22 章</div>
"""


def html(pages, cls=""):
    return ("<!DOCTYPE html><html lang='zh-Hant'><head><meta charset='utf-8'>"
            "<style>" + CSS + "</style></head><body>"
            + "".join("<div class='page" + (" " + cls if cls else "") + "'>" + p + "</div>" for p in pages)
            + "</body></html>")


def build(pages, out_pdf, out_html, cls=""):
    src = html(pages, cls)
    io.open(out_html, "w", encoding="utf-8", newline="").write(src)
    chrome = CHROME if os.path.exists(CHROME) else EDGE
    if os.path.exists(out_pdf):
        os.remove(out_pdf)
    cmd = [chrome, "--headless=new", "--disable-gpu", "--no-sandbox",
           "--no-pdf-header-footer", "--run-all-compositor-stages-before-draw",
           "--virtual-time-budget=15000", "--print-to-pdf=" + out_pdf,
           "file:///" + out_html.replace("\\", "/")]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=180)
    ok = os.path.exists(out_pdf) and os.path.getsize(out_pdf) > 3000
    print("%-28s %s  %d bytes" % (os.path.basename(out_pdf), "OK" if ok else "FAIL",
                                  os.path.getsize(out_pdf) if os.path.exists(out_pdf) else 0))
    if not ok:
        print(r.stderr[-600:])
    return ok


def main():
    d = HERE
    build([P1, P2, P3, P4], os.path.join(d, "考場速查_開書考用.pdf"),
          os.path.join(d, "_print_4p.html"))
    build([ONE], os.path.join(d, "考場速查_一頁A4.pdf"),
          os.path.join(d, "_print_1p.html"), cls="one")


if __name__ == "__main__":
    main()
