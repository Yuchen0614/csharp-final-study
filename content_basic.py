# -*- coding: utf-8 -*-
"""基礎篇（從零開始）＋題型破解（判斷輸出／找錯改錯）＋開書考速查。
block 型別：h3 / p / list / code / table / callout / key / trace
"""


def P(x):
    return {"t": "p", "x": x}


def H(x):
    return {"t": "h3", "x": x}


def L(*items):
    return {"t": "list", "items": list(items)}


def C(src, cap="", lang="csharp"):
    return {"t": "code", "cap": cap, "lang": lang, "src": src}


def T(head, rows):
    return {"t": "table", "head": head, "rows": rows}


def CALL(kind, x):
    return {"t": "callout", "kind": kind, "x": x}


def KEY(x):
    return {"t": "key", "x": x}


def TR(cols, rows, cap=""):
    return {"t": "trace", "cap": cap, "cols": cols, "rows": rows}


BASIC_SECTIONS = [

# ============================================================ 導覽
{
 "id": "plan", "num": "0", "tag": "導覽",
 "title": "這份教材怎麼用（先讀這頁）",
 "blocks": [
  P("這份教材分成三塊，你可以照順序讀，也可以只看需要的那一塊："),
  T(["區塊", "內容", "什麼時候讀"],
    [["<b>基礎篇</b>（1–7）",
      "從「什麼是變數」開始，把 C# 的語法一次補齊：型別、運算子、if／switch、for／while、陣列、字串、方法。",
      "完全沒學過，或期中之後覺得基礎不穩。讀完你才有能力「看懂題目在寫什麼」。"],
     ["<b>題型破解</b>（8–9）",
      "老師的出題方式只有三種：判斷輸出、錯在哪一行、要改成哪一行。這裡把 20 題期中考題拆成可套用的流程。",
      "考前 3 天，一定要讀。這是拿分最快的一塊。"],
     ["<b>期末主題</b>（10–21）",
      "陣列、二維、不規則陣列、矩陣、亂數樂透、三種排序、函式、ref／out、類別與 static。",
      "考前 1 週，主力在這。"],
     ["<b>開書考速查</b>（22）",
      "可直接列印的紙本速查：語法表、樣板程式碼、十大錯誤。考試當天帶這張。",
      "考試當天。"]]),
  CALL("tip",
       "<b>考試規則（延續期中）</b><br>上機選擇題、<b>開書考只收紙本</b>、梅花座、13:30 後禁手機、"
       "桌面只能開考試網頁、不可提前離場。<br>"
       "因為只收紙本，所以「列印一份速查表帶進去」是被允許的 —— 但<b>不能帶筆電、不能開手機</b>。"
       "本站最後一章有現成的 A4 速查，直接印。"),
  CALL("warn",
       "<b>不要再背「答案」</b><br>這科的題目每次數字都不一樣（分期中 20 題就是同一個句型換數字）。"
       "真正要背的是<b>「追蹤的動作」</b>：把變數的值一列一列寫下來。"
       "考試時在題目紙空白處畫一個小表格，比在腦中想快 5 倍，而且不會錯。"),
  P("<b>三輪讀書法（建議）</b>"),
  L("第 1 輪（約 2 小時）：基礎篇 A1–A5 讀過去，每個 code 區塊都在腦中跑一遍。看不懂的地方先跳過。",
    "第 2 輪（約 2.5 小時）：讀期末主題 1–12，邊讀邊自己寫一次樣板（矩陣乘法、排序、樂透各寫一次）。",
    "第 3 輪（考前 1 天）：只讀 B1–B2 題型破解 + 做題庫，錯的看詳解，最後印速查表。"),
 ],
},

# ============================================================ A1
{
 "id": "basic-1", "num": "1", "tag": "基礎 A1",
 "title": "C# 程式的長相：從 Main 到畫面輸出",
 "blocks": [
  P("先把「一支程式長什麼樣子」看懂，後面才不會被一堆大括號嚇到。"
    "C# 的程式是由<b>很多個敘述句（statement）</b>組成，每個敘述句用<b>分號 ;</b>結尾，"
    "好幾個敘述句用<b>大括號 { }</b>包成一個區塊。"),
  C(r"""using System;                  // 引用「系統內建工具箱」

namespace HelloApp             // 命名空間：資料夾的概念，先不用管
{
    class Program              // 類別：程式的容器
    {
        static void Main()     // 程式進入點：從這裡開始執行
        {
            Console.WriteLine("Hello");   // 印出一行字
            Console.ReadLine();           // 等使用者按 Enter（避免視窗一閃就關）
        }
    }
}""", "完整的 C# 主控台程式（考試不會考這個結構，但要知道 Main 是起點）"),
  T(["這一行", "白話解釋", "考試會不會考"],
    [["using System;", "把 System 這個工具箱打開，才能用 Console、Math、Convert。", "不會"],
     ["namespace", "命名空間，避免不同專案的名稱撞在一起。", "不會"],
     ["class Program", "類別，裡面放程式。", "只考「類別裡可以放什麼」"],
     ["static void Main()", "程式的入口。沒有它就不能執行。", "偶爾考"],
     ["Console.WriteLine", "把字印到畫面並換行。", "會（Console 版）"],
     ["Console.ReadLine", "讀一行使用者輸入（回傳 string）。", "會"]]),
  H("Windows Forms 版：考試真正看到的樣子"),
  P("這門課用的是 <b>Windows Forms</b>，所以考題裡的程式幾乎都長這樣："
    "在按鈕的事件裡寫程式，用 <code>textBox</code> 讀輸入、用 <code>MessageBox</code> 或 <code>textBox</code> 顯示結果。"),
  C(r"""private void button1_Click(object sender, EventArgs e)
{
    // ① 從文字方塊讀資料（文字方塊的內容永远是 string）
    int a = Convert.ToInt32(textBox1.Text);
    int b = Convert.ToInt32(textBox2.Text);

    // ② 計算
    int sum = a + b;

    // ③ 顯示結果（兩種都常見）
    textBox3.Text = sum.ToString();
    MessageBox.Show("總和是 " + sum);
}""", "按鈕事件：讀輸入 → 算 → 顯示。整份考卷的程式都是這個骨架"),
  T(["寫法", "意思", "什麼時候用"],
    [["textBox1.Text", "文字方塊裡的<b>字串</b>（就算打 123，它也是 \"123\"）", "讀輸入"],
     ["Convert.ToInt32(x)", "把字串轉成 int；轉不動會擲出例外", "要算數之前"],
     ["textBox3.Text = ...", "把結果寫回文字方塊（必須是字串，所以要 ToString()）", "顯示在表單上"],
     ["MessageBox.Show(...)", "跳出一個小視窗", "顯示訊息"],
     ["Console.WriteLine(...)", "印在主控台", "Console 版題目"]]),
  CALL("warn",
       "<b>三個最常見的「低級錯」</b><br>"
       "① 少分號 → 編譯錯誤 CS1002。<br>"
       "② 大括號沒配對 → 編譯錯誤。<br>"
       "③ 打到<b>全形</b>的「（）；＝」→ 編譯錯誤（因為那不是程式符號）。"
       "考試看到「無法編譯」的選項，先想這三個。"),
  H("註解：給人看的字，程式不會執行"),
  C(r"""// 單行註解：從 // 到這行結束
/* 多行註解：
   這一段都不會被執行
   int x = 999;   ← 寫在裡面也不會跑 */
int y = 1;   // 行尾也可以註解""", "兩種註解"),
  CALL("tip",
       "<b>題目裡的註解是提示，不是程式</b><br>"
       "考題很愛寫 <code>// 這行有錯</code> 或 <code>// 這行不會執行</code>，"
       "但真正的判斷要看程式碼本身。反過來說，把某一行註解掉（加 //）"
       "就等於把它刪掉，這也是「要怎麼改」的常見答案。"),
  KEY("程式＝一堆敘述句（分號結尾）＋區塊（大括號）；Windows Forms 的骨架就是「讀 textBox → 算 → 寫 textBox／MessageBox」。"),
 ]
},

# ============================================================ A2
{
 "id": "basic-2", "num": "2", "tag": "基礎 A2",
 "title": "變數與型別：盒子裡能裝什麼",
 "blocks": [
  P("<b>變數</b>就是一個有名字的盒子。宣告變數＝開一個盒子並貼上標籤："
    "<code>int score;</code> 表示「開一個叫 score 的盒子，只能裝整數」。"
    "之後 <code>score = 60;</code> 就是把 60 放進去。"),
  P("為什麼要分型別？因為電腦記憶體裡的 0 與 1 沒有意義，"
    "要由型別告訴它「這串位元要當整數、還是當小數、還是當文字」。"),
  T(["型別", "裝什麼", "範圍／大小", "宣告例子"],
    [["<code>int</code>", "整數", "約 ±21 億（4 bytes）", "int n = 85;"],
     ["<code>double</code>", "小數（預設用這個）", "15~16 位有效數字（8 bytes）", "double h = 1.75;"],
     ["<code>float</code>", "小數（較省記憶體）", "7 位，值後面要加 f", "float f = 1.5f;"],
     ["<code>decimal</code>", "錢（精確小數）", "28~29 位，後面要加 m", "decimal m = 99.95m;"],
     ["<code>bool</code>", "真／假", "只有 true、false", "bool ok = true;"],
     ["<code>char</code>", "一個字元", "用單引號，只能一個字", "char c = 'A';"],
     ["<code>string</code>", "一串文字", "用雙引號，可為 null", "string s = \"hi\";"],
     ["<code>var</code>", "讓編譯器猜", "一宣告就固定，不能改型別", "var x = 3.5;  // double"]]),
  C(r"""int    count = 10;        // 整數
double price = 99.5;      // 小數
string name  = "小明";     // 字串（雙引號）
char   grade = 'A';       // 字元（單引號，只能一個字）
bool   pass  = false;     // 布林

// 一次宣告多個同型別
int a = 1, b = 2, c = 3;

// 先宣告、後給值（區域變數要先給值才能用！）
int total;
total = a + b;""", "宣告與初始化"),
  CALL("warn",
       "<b>必考錯誤：型別放不進去</b><br>"
       "<code>int x = 3.5;</code> → 編譯錯誤（不能把 double 直接塞進 int）。<br>"
       "<code>int x = (int)3.5;</code> → 可以，但小數會被<b>截掉</b>（不是四捨五入），x = 3。<br>"
       "<code>int x = Convert.ToInt32(3.5);</code> → 可以，而且會<b>四捨五入</b>成 4。<br>"
       "這三種寫法的差別是選擇題常考點。"),
  H("字串其實不是「值」"),
  P("<code>string</code> 是<b>參考型別</b>（盒子裡裝的是「文字在哪裡」的地址），"
    "但 C# 讓它用起來像值：指派時看起來像複製。真正要小心的是陣列與物件（後面章節會講）。"),
  C(r"""string s1 = "abc";
string s2 = s1;        // 看起來像複製
s2 = s2 + "d";         // 這裡其實是「產生新字串」再讓 s2 指過去
// s1 仍然是 "abc"

int x = 5, y = x;      // int 是值型別：真的複製一份
y = 7;                 // x 仍然是 5""", "值型別 vs 參考型別的第一個印象"),
  H("常數：宣告後不能改"),
  C(r"""const double PI = 3.14159;
// PI = 3;   // ✗ 編譯錯誤：常數不能重新指定

const int PASS = 60;
if (score >= PASS) { /* ... */ }""", "const 常數"),
  H("預設值：宣告了沒給值會是什麼？"),
  T(["宣告的位置", "沒給值會怎樣"],
    [["<b>區域變數</b>（方法裡面）", "<b>編譯錯誤</b>：使用未指定的區域變數（CS0165）。一定要先給值。"],
     ["<b>欄位</b>（類別裡）", "自動有預設值：數字 0、bool false、string／物件 null。"],
     ["<b>陣列元素</b>", "自動有預設值：new int[5] 全是 0、new bool[3] 全是 false、new string[2] 全是 null。"]]),
  CALL("tip",
       "<b>命名規則（考題偶爾用這個設陷阱）</b><br>"
       "① 只能用字母、底線、數字，且<b>不能數字開頭</b>（<code>int 1a;</code> 錯）。<br>"
       "② 不能是保留字（int、if、class…）。<br>"
       "③ 大小寫有差：<code>Score</code> 和 <code>score</code> 是兩個不同的變數。"),
  TR(["程式", "此時 score", "說明"],
     [["<code>int score = 58;</code>", "58", "開盒子放 58"],
      ["<code>score = score + 5;</code>", "63", "右邊先算 58+5=63，再存回左邊"],
      ["<code>score = score + 5;</code>", "68", "再執行一次就變 68 —— 變數是「現在的值」不是「最初的值」"]],
     "追蹤練習：變數會被改，所以要一行一行看"),
  KEY("int／double／bool／string 四種最常用；int 不能直接裝小數；區域變數沒給值不能用；變數的值會被後面的程式改掉。"),
 ]
},

# ============================================================ A3
{
 "id": "basic-3", "num": "3", "tag": "基礎 A3",
 "title": "運算子與型別轉換（小數點在哪裡決定答案）",
 "blocks": [
  P("運算子就是「做動作的符號」。這一節看起來很基本，但<b>整數除法</b>與<b>型別轉換</b>"
    "是選擇題最愛的陷阱，因為答案會差很多。"),
  H("算術運算子"),
  T(["運算子", "意思", "例子", "結果"],
    [["+ - * /", "加減乘除", "7 / 2", "<b>3</b> ← 整數除法，小数被丟掉"],
     ["/", "除法", "7.0 / 2", "3.5 ← 有一邊是 double 就做小數除法"],
     ["%", "取餘數", "7 % 2", "1"],
     ["%", "取餘數（判斷整除）", "6 % 3", "0 → 代表 3 整除 6"]]),
  C(r"""int a = 7, b = 2;
Console.WriteLine(a / b);          // 3      ← 整數除法
Console.WriteLine(a % b);          // 1
Console.WriteLine((double)a / b);  // 3.5    ← 先轉型再做
Console.WriteLine(a / 2.0);        // 3.5    ← 其中一邊是小數也可以

int sum = 1 + 2 + 3;
int avg1 = sum / 3;                // 2      ← 錯！整數除法
double avg2 = (double)sum / 3;     // 2.0    ← 正確寫法
double avg3 = sum / 3.0;           // 2.0    ← 也可以""", "整數除法：平均分數最常踩的坑"),
  CALL("warn",
       "<b>「求平均」為什麼一定要轉型？</b><br>"
       "三個 int 相加除以 3，如果寫 <code>sum / 3</code>，C# 會做<b>整數除法</b>，小數直接丟掉。"
       "85、90、88 的平均是 87.67，但 <code>(85+90+88)/3</code> 會得到 <b>87</b>。"
       "題目問「顯示什麼」時，這就是 A 與 B 的差別。"),
  H("比較運算子：結果一定是 true 或 false"),
  T(["運算子", "意思", "例子", "結果"],
    [["==", "等於（<b>兩個等號</b>）", "5 == 5", "true"],
     ["!=", "不等於", "5 != 3", "true"],
     ["> <", "大於／小於", "3 < 5", "true"],
     [">= <=", "大於等於／小於等於", "5 >= 5", "true"],
     ["=", "指定（<b>一個等號</b>）", "x = 5", "不是判斷！是把 5 存進 x"]]),
  CALL("warn",
       "<b>= 與 == 是兩個完全不同的東西</b><br>"
       "<code>if (num = 10)</code> → 編譯錯誤（CS0029：無法將 int 隱含轉換為 bool），"
       "因為 <code>num = 10</code> 的結果是整數 10，不是 true／false。<br>"
       "在 C／C++ 裡這行可以編譯（10 被當成 true），但在 <b>C# 一定編不過</b>。"
       "考題問「為什麼無法編譯」時，答案是這個。"),
  H("邏輯運算子"),
  T(["運算子", "意思", "什麼時候是 true"],
    [["&amp;&amp;", "而且（AND）", "左右<b>都</b>成立"],
     ["||", "或者（OR）", "左右<b>至少一個</b>成立"],
     ["!", "不是（NOT）", "把 true 變 false、false 變 true"]]),
  C(r"""int age = 20;
bool hasTicket = true;

if (age >= 18 && hasTicket)      // 兩個都要成立
    Console.WriteLine("可以入場");

if (age < 12 || age > 65)        // 只要一個成立
    Console.WriteLine("優惠票");

if (!hasTicket)                  // 反過來
    Console.WriteLine("沒有票");""", "邏輯組合"),
  P("<b>短路求值</b>：<code>A &amp;&amp; B</code> 如果 A 已經是 false，B <b>根本不會執行</b>；"
    "<code>A || B</code> 如果 A 是 true，B 也不會執行。"
    "所以 <code>if (i &lt; n &amp;&amp; a[i] &gt; 0)</code> 是安全的寫法 —— 順序寫反就會越界。"),
  H("++ 與 --：放在前面和後面不一樣"),
  TR(["程式", "印出來的 x", "為什麼"],
     [["<code>int x = 5; Console.Write(x++);</code>", "5", "先<b>用</b>再加：印 5，之後 x 變 6"],
      ["<code>int x = 5; Console.Write(++x);</code>", "6", "先<b>加</b>再用：x 先變 6，印 6"],
      ["<code>int x = 5; x++; Console.Write(x);</code>", "6", "單獨一行時，前後置結果一樣"]],
     "後置 ++ 與前置 ++ 的差別（只在「同一個式子裡」才看得出來）"),
  H("複合指定：a += b 等於 a = a + b"),
  C(r"""int x = 10;
x += 5;    // x = 15   （等於 x = x + 5）
x -= 3;    // x = 12
x *= 2;    // x = 24
x /= 4;    // x = 6
x %= 4;    // x = 2

string s = "A";
s += "B";  // s = "AB"  ← 字串也可以用 += 接起來""", "複合指定"),
  H("型別轉換：把一種型別變成另一種"),
  T(["寫法", "方向", "例子", "失敗時"],
    [["隱含轉換", "小 → 大（不會掉資料）", "int → double：<code>double d = 5;</code>", "不會失敗"],
     ["顯式轉型 (cast)", "大 → 小（可能掉資料）", "<code>int i = (int)3.9;</code> → 3（截掉）", "不檢查，直接截斷"],
     ["Convert.ToXXX()", "字串 ↔ 數字", "<code>Convert.ToInt32(\"12\")</code> → 12", "<b>擲出例外</b>（程式當掉）"],
     ["int.Parse()", "字串 → 數字", "<code>int.Parse(\"12\")</code> → 12", "<b>擲出例外</b>"],
     ["int.TryParse()", "字串 → 數字（安全版）", "<code>int.TryParse(s, out n)</code> → true／false", "回傳 false，不當掉"],
     [".ToString()", "任何 → 字串", "<code>12.ToString()</code> → \"12\"", "幾乎不會失敗"]]),
  C(r"""// 字串轉數字（Windows Forms 讀進來的都是字串）
int a = Convert.ToInt32(textBox1.Text);
double b = Convert.ToDouble(textBox2.Text);

// 數字轉字串（要放進 textBox 一定要轉）
textBox3.Text = a.ToString();
textBox3.Text = (a + b).ToString("F2");   // F2 = 保留兩位小數

// 轉型 vs 轉換的差別
int i1 = (int)3.9;                 // 3   （截掉小數）
int i2 = Convert.ToInt32(3.9);     // 4   （四捨五入）
int i3 = Convert.ToInt32("3.9");   // ✗ 例外！字串 "3.9" 不是整數格式""", "三種轉換的實際用法"),
  CALL("warn",
       "<b>兩個必考例外</b><br>"
       "① <code>Convert.ToInt32(\"abc\")</code> → <b>FormatException</b>（格式不對），程式執行到這行就中斷。<br>"
       "② <code>10 / 0</code>（整數除以零）→ <b>DivideByZeroException</b>；"
       "但 <code>10.0 / 0</code>（double）→ 得到 Infinity，<b>不會</b>擲例外。<br>"
       "這兩個是「執行錯誤」而非「編譯錯誤」，題目問「執行後發生什麼」時要分清楚。"),
  H("三元運算子：一行寫完 if…else"),
  C(r"""int score = 75;
string result = (score >= 60) ? "及格" : "不及格";
// 條件成立拿問號後面那個，不成立拿冒號後面那個

// 等於下面這段
string result2;
if (score >= 60) result2 = "及格";
else             result2 = "不及格";""", "? : 三元運算子"),
  KEY("整數除法會丟小數（求平均要轉型）；= 是存值、== 才是比較；&& 有短路；x++ 與 ++x 只有在同一個式子裡才有差；Convert 失敗會擲例外。"),
 ]
},

# ============================================================ A4
{
 "id": "basic-4", "num": "4", "tag": "基礎 A4",
 "title": "條件判斷：if／else／switch（期中考的主戰場）",
 "blocks": [
  P("期中考 20 題幾乎全在考這一節與下一節。這一節只要掌握三件事："
    "<b>if 的配對規則</b>、<b>if…else if…else 只走一條路</b>、<b>大括號的有無</b>。"),
  H("① 最基本的 if"),
  C(r"""int score = 85;

if (score >= 60)
{
    MessageBox.Show("及格");
}""", "if：條件成立才執行大括號裡的事"),
  P("括號裡必須是 <b>bool</b>（true／false）。<code>if (score)</code> 在 C# 是錯的"
    "（int 不是 bool），這點和 C／C++ 不同。"),
  H("② 兩個獨立的 if：兩個都會判斷"),
  C(r"""int score = 85;
if (score >= 60) { MessageBox.Show("及格"); }
if (score >= 90) { MessageBox.Show("表現優異"); }
else            { MessageBox.Show("還有進步空間"); }""", "★ 期中考第 1 題：注意這裡<b>不是</b> if…else if…else"),
  TR(["步驟", "判斷", "結果"],
     [["① 第一個 if", "85 &gt;= 60 → true", "顯示「及格」"],
      ["② 第二個 if", "85 &gt;= 90 → false", "不顯示「表現優異」"],
      ["③ 第二個 if 的 else", "因為第二個 if 不成立", "顯示「還有進步空間」"]],
     "考試追蹤：兩個 if 是獨立事件，各自判斷一次"),
  CALL("warn",
       "<b>else 只配對「最近的那個 if」</b><br>"
       "上面那段程式其實是「if(60)」+「if(90)…else」，所以 else 屬於 90 那個。"
       "85 分 → 顯示「及格」與「還有進步空間」<b>兩個</b>訊息。<br>"
       "如果改成 <code>else if (score &gt;= 90)</code>，就變成三選一，85 分只會顯示「及格」。"
       "這兩種寫法的差別就是選擇題在考的。"),
  H("③ if…else if…else：三選一，走一條就不再看後面"),
  C(r"""int cost = 6000;

if (cost >= 2000)          // ← 先判斷小的門檻
{
    textBox2.Text = (cost * 0.9).ToString();
}
else if (cost >= 5000)     // ← 永遠輪不到
{
    textBox2.Text = (cost * 0.8).ToString();
}
else
{
    textBox2.Text = cost.ToString();
}""", "★ 期中考第 4 題：判斷順序寫反"),
  TR(["步驟", "代入 cost = 6000", "會發生什麼"],
     [["① 第一個 if", "6000 &gt;= 2000 → true", "進入九折分支"],
      ["② 計算", "6000 × 0.9", "顯示 5400"],
      ["③ 後面的 else if", "整段<b>跳過</b>（即使 6000 &gt;= 5000）", "八折永遠不會執行"]],
     "順序錯誤：大門檻要放前面"),
  CALL("tip",
       "<b>判斷順序的通用規則</b><br>"
       "「分等級」的題目（折扣、成績等第、BMI、票價）→ <b>範圍最小的條件放最前面</b>，"
       "或用 <code>&gt;=</code> 由大到小排。<br>"
       "口訣：<b>先問最嚴格的那一關</b>，過了就不用再問寬鬆的。"),
  H("④ 巢狀 if：先決定大方向，再看細節"),
  C(r"""int age = 12, height = 155;

if (age < 12)
{
    MessageBox.Show("兒童票");
}
else
{
    if (height >= 150) MessageBox.Show("全票");
    else               MessageBox.Show("優惠票");
}""", "★ 期中考第 7 題：age=12 不算兒童票（&lt; 不含等於）"),
  TR(["步驟", "判斷", "走哪條路"],
     [["① 年齡", "12 &lt; 12 → false", "不進兒童票"],
      ["② else", "年齡條件不成立", "進入身高判斷"],
      ["③ 身高", "155 &gt;= 150 → true", "顯示「全票」"],
      ["④ 結束", "內層 else 被跳過", "只顯示「全票」"]],
     "12 歲不算「未滿 12 歲」—— 邊界條件是考點"),
  H("⑤ 大括號的陷阱：沒有 { } 時，if 只管一行"),
  C(r"""int money = 80;

if (money >= 100)
    money = money - 100;        // ← 只有這一行受 if 控制
    MessageBox.Show("購買成功"); // ← 這一行不受控制，永遠會執行！

// 正確寫法
if (money >= 100)
{
    money = money - 100;
    MessageBox.Show("購買成功");
}""", "★ 期中考第 8 題：縮排整齊不代表它們是同一組"),
  CALL("warn",
       "<b>縮排不會改變程式行為</b><br>C# 只看大括號，不看縮排。"
       "少了 { }，if 只控制「緊接在後面的那一個敘述」。"
       "同樣的坑還有：<code>if (x &gt; 0);</code>（多一個分號）→ 那個分號是「空敘述」，"
       "if 什麼都沒控制，後面的程式照樣執行。"),
  H("⑥ switch：多選一，搭配 when 與 break"),
  C(r"""switch (day)
{
    case 1:
        Console.WriteLine("星期一");
        break;                 // ← 一定要 break，否則會「貫穿」到下一格
    case 2:
    case 3:                    // 兩格共用同一段程式：故意不寫 break
        Console.WriteLine("平日");
        break;
    default:                   // 以上都不符合
        Console.WriteLine("其他");
        break;
}""", "switch 基本型"),
  C(r"""bool a = true;
switch (a)
{
    case true when BMI < 18:  textBox4.Text = "體重過輕"; break;
    case true when BMI < 27:  textBox4.Text = "體重過重"; break;
    case true when BMI < 24:  textBox4.Text = "體重正常"; break;
    default:                  textBox4.Text = "體重肥胖"; break;
}""", "★ 期中考第 2 題：when 條件的順序錯，BMI 20 被歸成「過重」"),
  TR(["輸入", "BMI", "依序判斷", "結果"],
     [["63 kg、1.5 m", "63 ÷ 2.25 = 28", "28&lt;18 否 → 28&lt;27 否 → 28&lt;24 否", "default：體重肥胖"],
      ["45 kg、1.5 m", "45 ÷ 2.25 = 20", "20&lt;18 否 → <b>20&lt;27 是</b> → break", "體重過重（分類錯誤！）"]],
     "when 是由上往下檢查，第一個符合的就 break，後面的沒機會"),
  CALL("warn",
       "<b>switch 的三個考點</b><br>"
       "① 少了 <code>break</code> → 會繼續執行下一個 case（貫穿），答題常問「為什麼印出兩行」。<br>"
       "② <code>case</code> 後面必須是<b>常數</b>，不能寫 <code>case BMI &lt; 18:</code>，要寫 <code>case true when BMI &lt; 18:</code>。<br>"
       "③ 順序：<b>範圍小的寫前面</b>，否則大範圍會先把小範圍吃掉。"),
  H("⑦ 判斷結構總整理"),
  T(["寫法", "會執行幾條路", "什麼時候用", "考題陷阱"],
    [["<code>if</code> × N", "每條各自判斷，可能全執行", "彼此獨立的條件", "以為是 if…else if"],
     ["if…else", "二選一", "只有兩種情況", "else 配對到哪個 if"],
     ["if…else if…else", "三選一（只走第一條成立的）", "分等級", "順序寫反、門檻放錯"],
     ["巢狀 if", "先大後小", "先分類再細分", "邊界條件（&lt; 與 &lt;=）"],
     ["switch", "跳到符合的那一格", "固定值、多選一", "漏 break、case 非固定值"]]),
  KEY("if 的條件必須是 bool；else 只配對最近的 if；if…else if…else 走一條就結束；沒有大括號時 if 只管一行；switch 的 when 由上往下、範圍小的放前面。"),
 ]
},

# ============================================================ A5
{
 "id": "basic-5", "num": "5", "tag": "基礎 A5",
 "title": "迴圈：for／while／do-while（期中的另一半）",
 "blocks": [
  P("迴圈＝把同一段程式重複執行。考試只問三件事：<b>從哪裡開始</b>、"
    "<b>什麼時候停</b>、<b>每次怎麼變</b>。把這三個寫成一張表，答案就出來了。"),
  H("① for：次數明確時用"),
  C(r"""for (int i = 1; i <= 5; i++)
{
    Console.WriteLine(i);      // 1 2 3 4 5
}""", "for 的三段式"),
  T(["位置", "寫什麼", "意思"],
    [["第 1 段（初始化）", "int i = 1", "一開始執行<b>一次</b>"],
     ["第 2 段（條件）", "i &lt;= 5", "每輪<b>開始前</b>檢查，false 就跳出"],
     ["第 3 段（更新）", "i++", "每輪<b>結束後</b>執行"]]),
  P("執行順序是：<b>初始化 → 檢查條件 → 跑本體 → 更新 → 檢查條件 → …</b>。"
    "很多人以為「更新」在最後才做一次，其實每一輪都會做。"),
  C(r"""int sum = 0;
int start = 2, end = 8, inc = 3;
for (int i = start; i <= end; i = i + inc)
{
    sum = sum + i;
}
textBox4.Text = sum.ToString();""", "★ 期中考第 9 題：i 每次不是 +1，而是 +3"),
  TR(["第幾次", "i", "i &lt;= 8 ?", "sum"],
     [["初始", "2", "—", "0"],
      ["第 1 圈", "2", "true", "0 + 2 = 2"],
      ["第 2 圈", "5", "true", "2 + 5 = 7"],
      ["第 3 圈", "8", "true", "7 + 8 = 15"],
      ["下一次", "11", "false", "不執行，維持 15"]],
     "答案 15（不是 2+3+4+5+6+7+8=35）"),
  CALL("warn",
       "<b>迴圈題一定「畫表」</b><br>只要把「第幾圈 / i 的值 / 條件 / 累計值」四欄寫下來，"
       "就不會錯。憑感覺算最容易在「最後一次」出錯 —— 例如 i = 11 那一圈是<b>不執行</b>的。"),
  H("② while：條件成立就一直做"),
  C(r"""int i = 1;
while (i <= 5)
{
    Console.WriteLine(i);
    i++;              // ← 忘了這行就是無窮迴圈
}""", "while：先檢查再做"),
  H("③ do-while：先做一次，再檢查"),
  C(r"""int i = 10;
do
{
    Console.WriteLine(i);   // 會印出 10（即使條件一開始就不成立）
    i++;
} while (i <= 5);""", "do-while：至少執行一次"),
  T(["迴圈", "何時檢查", "最少執行次數", "適合"],
    [["for", "每輪開始前", "0 次", "次數明確（陣列走訪、九九乘法表）"],
     ["while", "每輪開始前", "0 次", "次數不確定（直到抽到不重複的號碼）"],
     ["do-while", "每輪<b>結束後</b>", "<b>1 次</b>", "一定要先做一次（輸入驗證、重抽）"]]),
  H("④ 累加器與計數器：兩個最基本的花招"),
  C(r"""int[] A = { 5, 8, 2, 9, 1 };

int sum = 0;        // 累加器：先歸零
int count = 0;      // 計數器：先歸零
double max = A[0];  // 找最大值：先拿第一個當基準

for (int i = 0; i < A.Length; i++)
{
    sum += A[i];
    if (A[i] > 60) count++;
    if (A[i] > max) max = A[i];
}
double avg = (double)sum / A.Length;   // ★ 記得轉型""", "四個樣板一次看懂"),
  CALL("tip",
       "<b>樣板背下來</b><br>"
       "求和：<code>int sum = 0;</code> → 迴圈 <code>sum += A[i];</code><br>"
       "計數：<code>int count = 0;</code> → 迴圈 <code>if (條件) count++;</code><br>"
       "最大值：<code>int max = A[0];</code> → 迴圈從 <b>i = 1</b> 開始比。<br>"
       "這三個開頭寫錯（例如 sum 沒歸零、max 設 0 導致全負數時錯誤），是最常見的失分。"),
  H("⑤ 巢狀迴圈：外圈跑一次，內圈跑一整輪"),
  C(r"""for (int i = 1; i <= 3; i++)          // 外圈：3 次
{
    for (int j = 1; j <= 4; j++)      // 內圈：每次都 4 次
    {
        Console.Write(i + "x" + j + " ");
    }
    Console.WriteLine();              // 每列印完換行
}
// 總共執行 3 × 4 = 12 次""", "巢狀迴圈：總次數＝外圈 × 內圈"),
  TR(["i = 1", "j = 1,2,3,4", "印出 1x1 1x2 1x3 1x4，換行"],
     [["i = 2", "j = 1,2,3,4", "印出 2x1 … 2x4，換行"],
      ["i = 3", "j = 1,2,3,4", "印出 3x1 … 3x4，換行"]],
     "外圈每動一次，內圈就從頭跑一遍"),
  H("⑥ break 與 continue"),
  C(r"""for (int i = 1; i <= 10; i++)
{
    if (i == 5) break;      // 整個迴圈「結束」，後面的 6~10 都不做
    if (i % 2 == 0) continue; // 跳過這一輪剩下的程式，直接進下一輪
    Console.Write(i + " ");   // 印出 1 3
}""", "break 跳出、continue 跳過"),
  T(["關鍵字", "作用", "差別"],
    [["break", "立刻<b>離開</b>整個迴圈", "後面的圈都不跑了"],
     ["continue", "跳過本輪剩下的程式，<b>進下一輪</b>", "迴圈還在繼續"],
     ["return", "離開<b>整個方法</b>", "連迴圈後面的程式也不跑"]]),
  H("⑦ 迴圈最愛考的六個錯誤"),
  T(["錯誤", "症狀", "正確寫法"],
    [["<code>for (int i = 0; i &lt;= A.Length; i++)</code>", "最後一圈越界 → IndexOutOfRangeException", "<code>i &lt; A.Length</code>"],
     ["迴圈裡忘了 i++", "無窮迴圈（程式卡住）", "加 <code>i++</code> 或 <code>i += 1</code>"],
     ["<code>for (int i = 0; i &lt; n; i++);</code>", "多一個分號 = 空迴圈，什麼都沒做", "刪掉分號"],
     ["sum 宣告在迴圈<b>裡面</b>", "每次歸零，最後只剩最後一個值", "宣告在迴圈<b>外面</b>"],
     ["<code>n % i</code> 而 i 從 0 開始", "<b>除以零</b> → DivideByZeroException", "i 從 1 開始"],
     ["整數除法求平均", "小數被丟掉", "<code>(double)sum / n</code>"]]),
  C(r"""int n = 6;
for (int i = 0; i <= n; i++)     // ★ 期中考第 10 題：i = 0 時 6 % 0 會當掉
{
    if (n % i == 0) textBox2.Text += i.ToString() + "\r\n";
}

// 修正：從 1 開始
for (int i = 1; i <= n; i++) { /* ... */ }""", "除以零的經典題"),
  KEY("for＝次數明確、while＝條件式、do-while＝至少一次；迴圈題一定畫表追蹤；sum／count 要宣告在外面並歸零；i &lt; Length 不是 &lt;=。"),
 ]
},

# ============================================================ A6
{
 "id": "basic-6", "num": "6", "tag": "基礎 A6",
 "title": "陣列與字串入門（期末的主角）",
 "blocks": [
  P("如果要存 50 個學生的成績，宣告 50 個變數是不可能的。"
    "<b>陣列</b>就是「同一種型別、排在一起的一堆格子」，用一個名字＋編號就能管理。"),
  C(r"""int[] a = { 1, 2, 3, 4, 5 };      // 宣告同時給值
int[] b = new int[5];              // 只給大小 → 全部 0
string[] names = new string[3];    // 全部 null

a[0] = 99;                         // 改第 0 格
Console.WriteLine(a[4]);           // 讀第 4 格 → 5
Console.WriteLine(a.Length);       // 5（元素個數）""", "陣列的基本操作"),
  T(["概念", "說明", "常考陷阱"],
    [["索引", "<b>從 0 開始</b>，5 個元素的索引是 0~4", "a[5] 會越界（執行期錯誤）"],
     ["<code>a.Length</code>", "元素<b>個數</b>", "不是最大索引；最大索引是 Length-1"],
     ["預設值", "int→0、bool→false、string→null", "沒給值不代表沒有值"],
     ["參考型別", "<code>int[] x = a;</code> 是<b>同一個陣列</b>", "改 x 等於改 a"]]),
  P("<b>為什麼「陣列是參考型別」很重要？</b>因為 <code>int[] b = a;</code> 不是複製一份，"
    "而是讓 b 指向同一排格子。之後 <code>b[0] = 99;</code> 連 a[0] 都變了。"
    "這在「把陣列傳進函式」時是必考點。"),
  H("走訪：把每格拿出來處理"),
  C(r"""int[] A = { 3, 7, 1, 9 };

// for：拿得到索引，可讀可改
for (int i = 0; i < A.Length; i++)
{
    Console.WriteLine(A[i]);
    A[i] = A[i] * 2;              // 可以改
}

// foreach：只拿值，不能改
foreach (int v in A)
{
    Console.WriteLine(v);
    // v = 0;   // ✗ 編譯錯誤：迭代變數是唯讀
}""", "for 與 foreach 的差別"),
  T(["", "for", "foreach"],
    [["拿得到索引嗎", "可以（i）", "不行"],
     ["可以改元素嗎", "可以（A[i] = …）", "不行（v 唯讀）"],
     ["適合", "需要位置、要修改", "只讀、跑完整個陣列"]]),
  H("四個必背樣板"),
  C(r"""// ① 求和與平均
int sum = 0;
for (int i = 0; i < A.Length; i++) sum += A[i];
double avg = (double)sum / A.Length;      // ★ 一定要轉型

// ② 最大值與最小值
int max = A[0], min = A[0];
for (int i = 1; i < A.Length; i++)        // ★ 從 1 開始
{
    if (A[i] > max) max = A[i];
    if (A[i] < min) min = A[i];
}

// ③ 找某個值（找不到回傳 -1）
int idx = -1;
for (int i = 0; i < A.Length; i++)
    if (A[i] == target) { idx = i; break; }

// ④ 反轉
for (int i = 0; i < A.Length / 2; i++)    // ★ 只跑到一半
{
    int t = A[i];
    A[i] = A[A.Length - 1 - i];
    A[A.Length - 1 - i] = t;
}""", "考題 90% 從這四個變化出來"),
  CALL("warn",
       "<b>三個一定要記住的細節</b><br>"
       "① 求平均一定要 <code>(double)sum / A.Length</code>，否則小數被丟掉。<br>"
       "② 找最大值要 <code>int max = A[0]</code>，不能設 0（陣列全是負數時會錯）。<br>"
       "③ 找不到元素要回傳 <b>-1</b>，不能回傳 0（0 是合法索引）。"),
  H("字串：其實是一串字元"),
  C(r"""string s = "Hello";
Console.WriteLine(s.Length);        // 5
Console.WriteLine(s[0]);            // H    ← 可以用索引讀
Console.WriteLine(s.ToUpper());     // HELLO
Console.WriteLine(s.ToLower());     // hello
Console.WriteLine(s.Substring(1, 3)); // ell  ← 從索引 1 取 3 個
Console.WriteLine(s.IndexOf("l"));  // 2
Console.WriteLine(s.Replace("l", "L")); // HeLLo

string[] parts = "a,b,c".Split(',');   // 切成三個字串
string joined = string.Join("-", parts); // a-b-c
int n = int.Parse("123");              // 字串轉數字""", "字串常用方法"),
  P("<b>字串不可變（immutable）</b>：<code>s.ToUpper()</code> 不會改變 s，"
    "而是<b>回傳一個新字串</b>。所以要寫 <code>s = s.ToUpper();</code> 才有用。"
    "同理 <code>s += \"x\"</code> 每次都會產生新字串。"),
  CALL("tip",
       "<b>字串比較</b>：<code>==</code> 在 C# 的 string 上比的是<b>內容</b>（不是位置），"
       "所以 <code>\"abc\" == \"abc\"</code> 是 true。但如果你要比「忽略大小寫」，"
       "要用 <code>string.Equals(a, b, StringComparison.OrdinalIgnoreCase)</code>。"),
  KEY("索引從 0 開始、Length 是元素數；陣列是參考型別；for 可改、foreach 唯讀；求平均要轉型；字串方法都回傳新字串。"),
 ]
},

# ============================================================ A7
{
 "id": "basic-7", "num": "7", "tag": "基礎 A7",
 "title": "方法（函式）：把程式切成小塊",
 "blocks": [
  P("<b>方法</b>（method，也叫函式）就是「一段有名字的程式」，可以重複呼叫。"
    "好處是同樣的邏輯不必寫十次，而且程式變得好讀。"),
  C(r"""// 定義：static 回傳型別 名稱(參數列)
static int Add(int a, int b)
{
    return a + b;          // 有回傳值就一定要 return
}

static void SayHi(string name)   // void = 不回傳
{
    Console.WriteLine("Hi " + name);
}

static void Main()
{
    int x = Add(3, 5);     // 呼叫：3 和 5 是「引數」
    SayHi("小明");
    Console.WriteLine(x);  // 8
}""", "定義與呼叫"),
  T(["名詞", "意思", "例子"],
    [["參數（parameter）", "定義時寫的變數", "<code>Add(int a, int b)</code> 的 a、b"],
     ["引數（argument）", "呼叫時實際傳進去的值", "<code>Add(3, 5)</code> 的 3、5"],
     ["回傳型別", "方法會交回什麼型別", "int / double / string / void（不回傳）"],
     ["return", "交回值並<b>立刻結束方法</b>", "<code>return a + b;</code>"]]),
  H("四種常見寫法"),
  C(r"""// ① 不進不出
static void PrintTitle() { Console.WriteLine("成績單"); }

// ② 有進不出
static void PrintScore(string name, int score)
{
    Console.WriteLine(name + "：" + score);
}

// ③ 有進有出
static double Average(int[] A)
{
    int sum = 0;
    for (int i = 0; i < A.Length; i++) sum += A[i];
    return (double)sum / A.Length;
}

// ④ 有出沒進
static int ReadInt()
{
    return Convert.ToInt32(Console.ReadLine());
}""", "依「有沒有參數／有沒有回傳」分成四類"),
  CALL("warn",
       "<b>有回傳型別卻漏寫 return → 編譯錯誤 CS0161</b><br>"
       "「not all code paths return a value」（不是所有路徑都會傳回值）。"
       "例如 if 裡有 return、else 沒有，編譯器就會擋。<br>"
       "反過來，<code>void</code> 的方法寫 <code>return 5;</code> 也是錯的（void 不能回傳值）。"),
  H("區域變數與欄位"),
  T(["", "區域變數", "欄位（field）"],
    [["宣告位置", "方法裡面", "類別裡面、方法外面"],
     ["存活範圍", "方法執行完就消失", "物件還在就還在"],
     ["沒給值", "<b>編譯錯誤</b>（不能使用未指定的變數）", "自動有預設值（0／false／null）"],
     ["同名", "方法裡宣告的會蓋掉外面的", "用 this.xxx 區分"]]),
  H("傳值與傳參考（期末一定會考）"),
  C(r"""static void Change(int x)      { x = 999; }          // 改副本
static void ChangeRef(ref int x) { x = 999; }         // 改本尊
static void GetTwo(out int a, out int b) { a = 1; b = 2; }  // 負責給值

static void Main()
{
    int n = 5;
    Change(n);        Console.WriteLine(n);   // 5    ← 沒變
    ChangeRef(ref n); Console.WriteLine(n);   // 999  ← 變了

    int p, q;                     // 不用先給值
    GetTwo(out p, out q);         // 函式裡一定要指定
    Console.WriteLine(p + q);     // 3
}""", "ref：帶進去；out：帶出來"),
  T(["", "傳值（預設）", "ref", "out"],
    [["方法內改參數", "改到副本", "改到本尊", "改到本尊"],
     ["呼叫前要先給值", "要", "<b>要</b>", "<b>不用</b>"],
     ["方法內一定要指定", "不用", "不用", "<b>要</b>"],
     ["呼叫時要寫關鍵字", "不用", "要寫 ref", "要寫 out"]]),
  CALL("tip",
       "<b>陣列是參考型別，不用 ref 也能改內容</b><br>"
       "<code>static void Fill(int[] A) { A[0] = 9; }</code> 呼叫後外面看得到 9，"
       "因為陣列變數裡存的是「同一份資料的位置」。<br>"
       "但如果方法裡寫 <code>A = new int[5];</code>（讓它指向新陣列），外面<b>看不到</b> —— "
       "除非加 <code>ref</code>。這是進階陷阱。"),
  KEY("方法＝名字＋參數＋回傳；參數是定義、引數是呼叫；有回傳就一定要 return；ref 帶進去、out 帶出來、陣列本身不用 ref。"),
 ]
},

# ============================================================ B1
{
 "id": "exam-1", "num": "8", "tag": "題型 B1",
 "title": "題型破解（一）：看程式碼判斷輸出",
 "blocks": [
  P("這科的考試只有三種句型，第一種是<b>「執行後 textBox1 顯示什麼？」</b>。"
    "它不是在考你聰明，是在考你有沒有<b>照順序追蹤變數</b>。"),
  CALL("tip",
       "<b>五步追蹤法（考試時照做，不要憑感覺）</b><br>"
       "① 先把<b>所有變數的初值</b>寫在題目空白處。<br>"
       "② 找出「會改變變數」的每一行（<code>=</code>、<code>++</code>、<code>+=</code>）。<br>"
       "③ 從上往下一行一行執行，<b>每執行一行就更新一次表</b>。<br>"
       "④ 遇到 if／switch 先問「這是哪一種結構」（獨立 if？else if？巢狀？）。<br>"
       "⑤ 答案要寫「<b>顯示什麼</b>」，不是「變數等於多少」；多個訊息要按<b>先後順序</b>寫。"),
  H("範例 1：變數被前一行改過"),
  C(r"""int score = 58;
if (score < 60)
{
    score = score + 5;
}
if (score >= 60)
{
    MessageBox.Show("及格");
}
else
{
    MessageBox.Show("不及格");
}""", "題目"),
  TR(["步驟", "執行內容", "此時 score", "顯示"],
     [["①", "int score = 58", "58", "—"],
      ["②", "58 &lt; 60 → true", "58", "—"],
      ["③", "score = 58 + 5", "<b>63</b>", "—"],
      ["④", "63 &gt;= 60 → true", "63", "「及格」"],
      ["⑤", "第二個 if 成立，else 跳過", "63", "不顯示「不及格」"]],
     "答案：score = 63，只顯示「及格」"),
  CALL("warn",
       "<b>最容易錯的地方</b>：用「一開始是 58」去判斷結果。"
       "程式是<b>照順序</b>執行的，第 ③ 步就把 score 改成 63 了。"
       "只要看到 <code>score = score + 5</code> 這種「自己改自己」的行，一定要停下來算新值。"),
  H("範例 2：兩條獨立的 if"),
  C(r"""int score = 85;
if (score >= 60) { MessageBox.Show("及格"); }
if (score >= 90) { MessageBox.Show("表現優異"); }
else            { MessageBox.Show("還有進步空間"); }""", "題目"),
  TR(["順序", "判斷", "結果"],
     [["①", "85 &gt;= 60 → true", "「及格」"],
      ["②", "85 &gt;= 90 → false", "（不顯示優異）"],
      ["③", "else 屬於第二個 if", "「還有進步空間」"]],
     "答案：依序顯示「及格」→「還有進步空間」共兩個"),
  P("判斷關鍵：<b>這不是 if…else if…else</b>。如果是，85 分只會顯示「及格」一個。"
    "看到題目有兩個 <code>if</code> 卻只有一個 <code>else</code>，就要知道 else 是配給<b>最近</b>的那個。"),
  H("範例 3：迴圈加總"),
  C(r"""int sum = 0;
for (int i = 2; i <= 8; i = i + 3)
{
    sum = sum + i;
}
textBox4.Text = sum.ToString();""", "題目"),
  TR(["圈數", "i", "條件 i&lt;=8", "sum"],
     [["初始", "2", "—", "0"],
      ["1", "2", "true", "2"],
      ["2", "5", "true", "7"],
      ["3", "8", "true", "15"],
      ["4", "11", "false", "15（不變）"]],
     "答案：15"),
  CALL("tip",
       "<b>迴圈題的三個檢查點</b><br>"
       "① 起始值是多少（不是每次都從 0 開始）。<br>"
       "② 更新是 <code>i++</code> 還是 <code>i += 3</code>（題目很愛改這個）。<br>"
       "③ 條件是 <code>&lt;</code> 還是 <code>&lt;=</code>（差一圈，答案差很多）。"),
  H("範例 4：巢狀迴圈＋break"),
  C(r"""int total = 0;
for (int i = 1; i <= 3; i++)
{
    for (int j = 1; j <= 3; j++)
    {
        if (i == j) break;      // 只跳出「內圈」
        total += i * j;
    }
}
Console.WriteLine(total);""", "題目"),
  TR(["i", "j 迴圈會做什麼", "total 變化"],
     [["1", "j=1 → i==j → break（什麼都沒加）", "0"],
      ["2", "j=1 → 2!=1 → +2；j=2 → break", "2"],
      ["3", "j=1 → +3；j=2 → +6；j=3 → break", "11"]],
     "答案：11"),
  CALL("warn",
       "<b>break 只跳出「最內層」那一圈</b><br>"
       "這題的 break 在內圈，所以外圈照樣跑完 3 次。如果題目問「總共執行幾次內圈本體」，"
       "要算的是「進入內圈的次數」而不是「加了幾次」。"),
  H("判斷輸出的檢查清單"),
  L("變數初值抄下來了嗎？（尤其是宣告時就給值的）",
    "有沒有「自己改自己」的行？",
    "if 是獨立、else if、還是巢狀？",
    "for 的起始／條件／更新各是什麼？",
    "條件是 &lt; 還是 &lt;=？（差一圈）",
    "break／continue 在哪一層？",
    "答案是「顯示什麼」還是「變數值」？多個訊息要寫順序。"),
  KEY("追蹤輸出＝抄初值 → 一行一行更新 → 畫表 → 注意結構種類與邊界。不用聰明，只要不放棄追蹤。"),
 ]
},

# ============================================================ B2
{
 "id": "exam-2", "num": "9", "tag": "題型 B2",
 "title": "題型破解（二）：錯在哪一行、要改成哪一行",
 "blocks": [
  P("第二種句型是<b>「這段程式的錯誤在哪一行？」</b>或<b>「要改成哪一行才會正確？」</b>。"
    "它考的其實是「你知不知道每個語法的規則」。下面把歷年出現過的錯誤一次列完。"),
  H("先把三種「錯」分清楚"),
  T(["種類", "什麼時候發現", "例子", "題目問法"],
    [["<b>編譯錯誤</b>", "按執行前就擋下來", "<code>if (num = 10)</code>、少分號、型別不合", "「無法編譯」"],
     ["<b>執行錯誤</b>（例外）", "跑到那一行才當掉", "<code>a[5]</code> 越界、<code>n % 0</code>、Convert 失敗", "「執行時發生例外」"],
     ["<b>邏輯錯誤</b>", "可以跑，但答案錯", "判斷順序反了、<code>!=</code> 寫成 <code>==</code>", "「結果不正確」"]]),
  CALL("tip",
       "<b>看到選項在問「哪一種錯誤」時</b>：<br>"
       "① 語法／型別／括號／分號 → 編譯錯誤。<br>"
       "② 除以零、陣列越界、轉型失敗 → 執行錯誤。<br>"
       "③ 程式跑得動但數字不對 → 邏輯錯誤。"),
  H("十大錯誤對照表（考前只看這張）"),
  T(["#", "錯誤寫法", "錯誤訊息／症狀", "正確寫法"],
    [["1", "<code>if (num = 10)</code>", "CS0029 無法將 int 轉為 bool（編譯）", "<code>if (num == 10)</code>"],
     ["2", "<code>if (x &gt; 0);</code>", "多一個分號 → 空敘述，if 什麼都沒控制", "刪掉分號"],
     ["3", "if 下兩行卻沒有 { }", "只有第一行受控制，第二行永遠執行", "加大括號"],
     ["4", "<code>for (int i = 0; i &lt;= A.Length; i++)</code>", "IndexOutOfRangeException（執行）", "<code>i &lt; A.Length</code>"],
     ["5", "<code>n % i</code> 且 <code>i = 0</code>", "DivideByZeroException（執行）", "i 從 1 開始"],
     ["6", "<code>int avg = sum / n;</code>", "小數被截掉（邏輯錯）", "<code>(double)sum / n</code>"],
     ["7", "switch 的 case 少了 break", "貫穿：印出後面那格的內容", "每個 case 補 break"],
     ["8", "有回傳型別卻沒有 return", "CS0161 不是所有路徑都傳回值（編譯）", "每條路徑都 return"],
     ["9", "<code>textBox1.Text = 100;</code>", "CS0029 無法將 int 轉為 string（編譯）", "<code>100.ToString()</code>"],
     ["10", "建構子寫了 void", "<code>void Student()</code> 變成普通方法，new 時不會執行", "刪掉 void"]]),
  H("錯誤 1：= 與 =="),
  C(r"""// ✗ 錯誤
int num = 10;
if (num = 10) { MessageBox.Show("數值是10"); }

// ✓ 正確
if (num == 10) { MessageBox.Show("數值是10"); }""", "把指定當成比較"),
  P("為什麼 C# 會擋？因為 <code>num = 10</code> 是「把 10 存進 num」，"
    "整個式子的值是 <b>int</b>；而 <code>if (...)</code> 只接受 <b>bool</b>。型別不合 → 編譯錯誤。"
    "（C／C++ 會把它當成 true，所以舊觀念要改掉。）"),
  H("錯誤 2 &amp; 3：分號與大括號"),
  C(r"""// ✗ if 後面多一個分號
if (x > 0);
{
    Console.WriteLine("正數");   // 不管 x 是多少都會印
}

// ✗ 少了 { }，第二行不受控制
if (money >= 100)
    money -= 100;
    MessageBox.Show("購買成功");   // 永遠執行

// ✓
if (money >= 100)
{
    money -= 100;
    MessageBox.Show("購買成功");
}""", "空敘述與大括號"),
  H("錯誤 4 &amp; 5：越界與除以零"),
  C(r"""int[] A = new int[5];          // 合法索引 0~4
for (int i = 0; i <= A.Length; i++)   // ✗ i = 5 時越界
    Console.WriteLine(A[i]);

for (int i = 0; i < A.Length; i++)    // ✓
    Console.WriteLine(A[i]);

int n = 6;
for (int i = 0; i <= n; i++)          // ✗ i = 0 → 6 % 0
    if (n % i == 0) Console.WriteLine(i);

for (int i = 1; i <= n; i++)          // ✓
    if (n % i == 0) Console.WriteLine(i);""", "兩個「執行期」錯誤"),
  H("錯誤 6：整數除法"),
  C(r"""int sum = 261, n = 3;
int  a = sum / n;          // ✗ 87（小數被丟掉）
double b = (double)sum / n; // ✓ 87.0
double c = sum / 3.0;       // ✓ 87.0""", "求平均要轉型"),
  H("錯誤 7：switch 貫穿"),
  C(r"""switch (x)
{
    case 1:
        Console.WriteLine("一");
        // ✗ 少了 break → 會繼續印「二」
    case 2:
        Console.WriteLine("二");
        break;
}

// ✓ 每格都要 break（除非故意讓多格共用）
switch (x)
{
    case 1:
        Console.WriteLine("一");
        break;
    case 2:
        Console.WriteLine("二");
        break;
}""", "漏 break"),
  H("錯誤 8：漏 return"),
  C(r"""// ✗ 編譯錯誤 CS0161
static int Sign(int x)
{
    if (x > 0) return 1;
    else if (x < 0) return -1;
    // x == 0 時沒有回傳 → 編譯器擋
}

// ✓ 補上最後一條路徑
static int Sign(int x)
{
    if (x > 0) return 1;
    if (x < 0) return -1;
    return 0;
}""", "不是所有路徑都傳回值"),
  H("錯誤 9：型別不合"),
  C(r"""// ✗ textBox.Text 只能放 string
textBox1.Text = 100;
textBox1.Text = total;

// ✓ 先轉成字串
textBox1.Text = 100.ToString();
textBox1.Text = total.ToString();

// ✗ 字串不能直接算數
int x = textBox1.Text + 5;

// ✓ 先轉成數字
int x = Convert.ToInt32(textBox1.Text) + 5;""", "Text 是字串"),
  H("答題技巧：改錯題怎麼寫才拿分"),
  L("題目問「錯在哪一行」→ 直接寫<b>行號</b>（或把那一行抄出來）。",
    "題目問「要改成哪一行」→ 寫<b>完整的新行</b>，不要只寫「把 = 改成 ==」（有時要連型別一起改）。",
    "題目問「為什麼」→ 用<b>規則</b>回答：「if 的條件必須是 bool，而 num = 10 的結果是 int」。",
    "不確定的時候，先問自己：這行如果編譯器看到，它會怎麼判斷型別？"),
  KEY("改錯題＝辨認錯誤種類（編譯／執行／邏輯）→ 對照十大錯誤表 → 寫出完整正確的那一行。"),
 ]
},

# ============================================================ 速查
{
 "id": "sheet", "num": "22", "tag": "開書考",
 "title": "開書考速查（列印這一張帶進去）",
 "blocks": [
  P("老師的規則是<b>開書考、只收紙本</b>。所以最有用的做法是：把下面這幾張表印出來，"
    "考前 10 分鐘再掃一遍，考試中卡住就翻。"),
  CALL("tip",
       "<b>怎麼印</b><br>這個資料夾裡有兩個檔案：<br>"
       "① <a href=\"考場速查_開書考用.pdf\" target=\"_blank\"><b>考場速查_開書考用.pdf</b></a>"
       " —— 4 頁 A4（雙面兩張），語法＋題型＋樣板程式碼＋錯誤表。<br>"
       "② <a href=\"考場速查_一頁A4.pdf\" target=\"_blank\"><b>考場速查_一頁A4.pdf</b></a>"
       " —— 只有 1 頁，最精簡版（真的只能帶一張時用）。<br>"
       "列印設定：A4、直式、邊界「最小」、關閉頁首頁尾、100%。"),
  H("① 語法速查"),
  T(["要做什麼", "寫法", "備註"],
    [["宣告整數／小數", "<code>int n = 5;</code>　<code>double d = 1.5;</code>", "int 不能裝小數"],
     ["讀輸入", "<code>Convert.ToInt32(textBox1.Text)</code>", "Text 是字串"],
     ["顯示", "<code>textBox1.Text = x.ToString();</code>", "或 MessageBox.Show"],
     ["字串插值", "<code>$\"{name} 得了 {score} 分\"</code>", "比 + 串接好讀"],
     ["求平均", "<code>(double)sum / n</code>", "一定要轉型"],
     ["取餘數", "<code>a % b</code>", "判斷整除用 == 0"],
     ["隨機整數", "<code>r.Next(1, 50)</code>", "1~49，上限取不到"],
     ["陣列長度", "<code>A.Length</code>", "最大索引是 Length-1"],
     ["二維長度", "<code>A.GetLength(0)</code>／<code>(1)</code>", "列／行"],
     ["建立二維", "<code>new int[3, 4]</code>", "3 列 4 行"],
     ["不規則陣列", "<code>int[][] J = new int[3][];</code>", "再逐列 new"],
     ["方法", "<code>static int Add(int a, int b) { return a+b; }</code>", ""],
     ["傳參考", "<code>void F(ref int x)</code>　<code>void G(out int y)</code>", "呼叫也要寫 ref／out"],
     ["類別屬性", "<code>public int Age { get; set; }</code>", "set 裡的新值叫 value"],
     ["static 成員", "<code>Student.Count</code>", "用類別名，不用 new"]]),
  H("② 四個必背樣板"),
  C(r"""// 求平均
int sum = 0;
for (int i = 0; i < A.Length; i++) sum += A[i];
double avg = (double)sum / A.Length;

// 找最大值
int max = A[0];
for (int i = 1; i < A.Length; i++) if (A[i] > max) max = A[i];

// 矩陣相乘（C = A × B）
for (int i = 0; i < n; i++)
    for (int j = 0; j < p; j++) {
        int s = 0;
        for (int k = 0; k < m; k++) s += A[i, k] * B[k, j];
        C[i, j] = s;
    }

// 不重複抽籤（重抽法）
int[] pick = new int[6];
for (int i = 0; i < 6; i++) {
    int v; bool dup;
    do {
        v = r.Next(1, 50); dup = false;
        for (int j = 0; j < i; j++) if (pick[j] == v) dup = true;
    } while (dup);
    pick[i] = v;
}""", "考試時直接照抄、改變數名"),
  H("③ 考場檢查清單"),
  L("index 從 0 開始；長度是 Length，最大索引是 Length-1。",
    "for 的條件是 <b>&lt;</b> 不是 <b>&lt;=</b>。",
    "求平均有沒有 (double)？",
    "sum／count 有沒有宣告在迴圈外面並歸零？",
    "if 的大括號有沒有包住該包的兩行？",
    "switch 每個 case 有沒有 break？",
    "有回傳值的方法每條路徑都有 return 嗎？",
    "Text 放進去的是不是 .ToString() 過的字串？"),
 ],
},
]
