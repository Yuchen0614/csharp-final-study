// 由 build.py 自動產生，請勿手改
window.STUDY = {
 "meta": {
  "title": "C# 程式語言 · 期末衝刺（含基礎篇）",
  "subtitle": "1151 程式語言（光電二合）｜基礎語法 → 題型破解 → 陣列 · 矩陣 · 亂數 · 排序 · 函式 · 類別",
  "updated": "2026-12-02",
  "notice": "考試延續期中：上機選擇題、開書考<b>只收紙本</b>。本站從「什麼是變數」開始補基礎，再拆解 20 題期中的三種題型，最後是期末主題。第 22 章是可列印的考場速查。"
 },
 "sections": [
  {
   "id": "plan",
   "num": "0",
   "tag": "導覽",
   "title": "這份教材怎麼用（先讀這頁）",
   "blocks": [
    {
     "t": "p",
     "x": "這份教材分成三塊，你可以照順序讀，也可以只看需要的那一塊："
    },
    {
     "t": "table",
     "head": [
      "區塊",
      "內容",
      "什麼時候讀"
     ],
     "rows": [
      [
       "<b>基礎篇</b>（1–7）",
       "從「什麼是變數」開始，把 C# 的語法一次補齊：型別、運算子、if／switch、for／while、陣列、字串、方法。",
       "完全沒學過，或期中之後覺得基礎不穩。讀完你才有能力「看懂題目在寫什麼」。"
      ],
      [
       "<b>題型破解</b>（8–9）",
       "老師的出題方式只有三種：判斷輸出、錯在哪一行、要改成哪一行。這裡把 20 題期中考題拆成可套用的流程。",
       "考前 3 天，一定要讀。這是拿分最快的一塊。"
      ],
      [
       "<b>期末主題</b>（10–21）",
       "陣列、二維、不規則陣列、矩陣、亂數樂透、三種排序、函式、ref／out、類別與 static。",
       "考前 1 週，主力在這。"
      ],
      [
       "<b>開書考速查</b>（22）",
       "可直接列印的紙本速查：語法表、樣板程式碼、十大錯誤。考試當天帶這張。",
       "考試當天。"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "tip",
     "x": "<b>考試規則（延續期中）</b><br>上機選擇題、<b>開書考只收紙本</b>、梅花座、13:30 後禁手機、桌面只能開考試網頁、不可提前離場。<br>因為只收紙本，所以「列印一份速查表帶進去」是被允許的 —— 但<b>不能帶筆電、不能開手機</b>。本站最後一章有現成的 A4 速查，直接印。"
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>不要再背「答案」</b><br>這科的題目每次數字都不一樣（分期中 20 題就是同一個句型換數字）。真正要背的是<b>「追蹤的動作」</b>：把變數的值一列一列寫下來。考試時在題目紙空白處畫一個小表格，比在腦中想快 5 倍，而且不會錯。"
    },
    {
     "t": "p",
     "x": "<b>三輪讀書法（建議）</b>"
    },
    {
     "t": "list",
     "items": [
      "第 1 輪（約 2 小時）：基礎篇 A1–A5 讀過去，每個 code 區塊都在腦中跑一遍。看不懂的地方先跳過。",
      "第 2 輪（約 2.5 小時）：讀期末主題 1–12，邊讀邊自己寫一次樣板（矩陣乘法、排序、樂透各寫一次）。",
      "第 3 輪（考前 1 天）：只讀 B1–B2 題型破解 + 做題庫，錯的看詳解，最後印速查表。"
     ]
    }
   ]
  },
  {
   "id": "basic-1",
   "num": "1",
   "tag": "基礎 A1",
   "title": "C# 程式的長相：從 Main 到畫面輸出",
   "blocks": [
    {
     "t": "p",
     "x": "先把「一支程式長什麼樣子」看懂，後面才不會被一堆大括號嚇到。C# 的程式是由<b>很多個敘述句（statement）</b>組成，每個敘述句用<b>分號 ;</b>結尾，好幾個敘述句用<b>大括號 { }</b>包成一個區塊。"
    },
    {
     "t": "code",
     "cap": "完整的 C# 主控台程式（考試不會考這個結構，但要知道 Main 是起點）",
     "lang": "csharp",
     "src": "using System;                  // 引用「系統內建工具箱」\n\nnamespace HelloApp             // 命名空間：資料夾的概念，先不用管\n{\n    class Program              // 類別：程式的容器\n    {\n        static void Main()     // 程式進入點：從這裡開始執行\n        {\n            Console.WriteLine(\"Hello\");   // 印出一行字\n            Console.ReadLine();           // 等使用者按 Enter（避免視窗一閃就關）\n        }\n    }\n}"
    },
    {
     "t": "table",
     "head": [
      "這一行",
      "白話解釋",
      "考試會不會考"
     ],
     "rows": [
      [
       "using System;",
       "把 System 這個工具箱打開，才能用 Console、Math、Convert。",
       "不會"
      ],
      [
       "namespace",
       "命名空間，避免不同專案的名稱撞在一起。",
       "不會"
      ],
      [
       "class Program",
       "類別，裡面放程式。",
       "只考「類別裡可以放什麼」"
      ],
      [
       "static void Main()",
       "程式的入口。沒有它就不能執行。",
       "偶爾考"
      ],
      [
       "Console.WriteLine",
       "把字印到畫面並換行。",
       "會（Console 版）"
      ],
      [
       "Console.ReadLine",
       "讀一行使用者輸入（回傳 string）。",
       "會"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "Windows Forms 版：考試真正看到的樣子"
    },
    {
     "t": "p",
     "x": "這門課用的是 <b>Windows Forms</b>，所以考題裡的程式幾乎都長這樣：在按鈕的事件裡寫程式，用 <code>textBox</code> 讀輸入、用 <code>MessageBox</code> 或 <code>textBox</code> 顯示結果。"
    },
    {
     "t": "code",
     "cap": "按鈕事件：讀輸入 → 算 → 顯示。整份考卷的程式都是這個骨架",
     "lang": "csharp",
     "src": "private void button1_Click(object sender, EventArgs e)\n{\n    // ① 從文字方塊讀資料（文字方塊的內容永远是 string）\n    int a = Convert.ToInt32(textBox1.Text);\n    int b = Convert.ToInt32(textBox2.Text);\n\n    // ② 計算\n    int sum = a + b;\n\n    // ③ 顯示結果（兩種都常見）\n    textBox3.Text = sum.ToString();\n    MessageBox.Show(\"總和是 \" + sum);\n}"
    },
    {
     "t": "table",
     "head": [
      "寫法",
      "意思",
      "什麼時候用"
     ],
     "rows": [
      [
       "textBox1.Text",
       "文字方塊裡的<b>字串</b>（就算打 123，它也是 \"123\"）",
       "讀輸入"
      ],
      [
       "Convert.ToInt32(x)",
       "把字串轉成 int；轉不動會擲出例外",
       "要算數之前"
      ],
      [
       "textBox3.Text = ...",
       "把結果寫回文字方塊（必須是字串，所以要 ToString()）",
       "顯示在表單上"
      ],
      [
       "MessageBox.Show(...)",
       "跳出一個小視窗",
       "顯示訊息"
      ],
      [
       "Console.WriteLine(...)",
       "印在主控台",
       "Console 版題目"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>三個最常見的「低級錯」</b><br>① 少分號 → 編譯錯誤 CS1002。<br>② 大括號沒配對 → 編譯錯誤。<br>③ 打到<b>全形</b>的「（）；＝」→ 編譯錯誤（因為那不是程式符號）。考試看到「無法編譯」的選項，先想這三個。"
    },
    {
     "t": "h3",
     "x": "註解：給人看的字，程式不會執行"
    },
    {
     "t": "code",
     "cap": "兩種註解",
     "lang": "csharp",
     "src": "// 單行註解：從 // 到這行結束\n/* 多行註解：\n   這一段都不會被執行\n   int x = 999;   ← 寫在裡面也不會跑 */\nint y = 1;   // 行尾也可以註解"
    },
    {
     "t": "callout",
     "kind": "tip",
     "x": "<b>題目裡的註解是提示，不是程式</b><br>考題很愛寫 <code>// 這行有錯</code> 或 <code>// 這行不會執行</code>，但真正的判斷要看程式碼本身。反過來說，把某一行註解掉（加 //）就等於把它刪掉，這也是「要怎麼改」的常見答案。"
    },
    {
     "t": "key",
     "x": "程式＝一堆敘述句（分號結尾）＋區塊（大括號）；Windows Forms 的骨架就是「讀 textBox → 算 → 寫 textBox／MessageBox」。"
    }
   ]
  },
  {
   "id": "basic-2",
   "num": "2",
   "tag": "基礎 A2",
   "title": "變數與型別：盒子裡能裝什麼",
   "blocks": [
    {
     "t": "p",
     "x": "<b>變數</b>就是一個有名字的盒子。宣告變數＝開一個盒子並貼上標籤：<code>int score;</code> 表示「開一個叫 score 的盒子，只能裝整數」。之後 <code>score = 60;</code> 就是把 60 放進去。"
    },
    {
     "t": "p",
     "x": "為什麼要分型別？因為電腦記憶體裡的 0 與 1 沒有意義，要由型別告訴它「這串位元要當整數、還是當小數、還是當文字」。"
    },
    {
     "t": "table",
     "head": [
      "型別",
      "裝什麼",
      "範圍／大小",
      "宣告例子"
     ],
     "rows": [
      [
       "<code>int</code>",
       "整數",
       "約 ±21 億（4 bytes）",
       "int n = 85;"
      ],
      [
       "<code>double</code>",
       "小數（預設用這個）",
       "15~16 位有效數字（8 bytes）",
       "double h = 1.75;"
      ],
      [
       "<code>float</code>",
       "小數（較省記憶體）",
       "7 位，值後面要加 f",
       "float f = 1.5f;"
      ],
      [
       "<code>decimal</code>",
       "錢（精確小數）",
       "28~29 位，後面要加 m",
       "decimal m = 99.95m;"
      ],
      [
       "<code>bool</code>",
       "真／假",
       "只有 true、false",
       "bool ok = true;"
      ],
      [
       "<code>char</code>",
       "一個字元",
       "用單引號，只能一個字",
       "char c = 'A';"
      ],
      [
       "<code>string</code>",
       "一串文字",
       "用雙引號，可為 null",
       "string s = \"hi\";"
      ],
      [
       "<code>var</code>",
       "讓編譯器猜",
       "一宣告就固定，不能改型別",
       "var x = 3.5;  // double"
      ]
     ]
    },
    {
     "t": "code",
     "cap": "宣告與初始化",
     "lang": "csharp",
     "src": "int    count = 10;        // 整數\ndouble price = 99.5;      // 小數\nstring name  = \"小明\";     // 字串（雙引號）\nchar   grade = 'A';       // 字元（單引號，只能一個字）\nbool   pass  = false;     // 布林\n\n// 一次宣告多個同型別\nint a = 1, b = 2, c = 3;\n\n// 先宣告、後給值（區域變數要先給值才能用！）\nint total;\ntotal = a + b;"
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>必考錯誤：型別放不進去</b><br><code>int x = 3.5;</code> → 編譯錯誤（不能把 double 直接塞進 int）。<br><code>int x = (int)3.5;</code> → 可以，但小數會被<b>截掉</b>（不是四捨五入），x = 3。<br><code>int x = Convert.ToInt32(3.5);</code> → 可以，而且會<b>四捨五入</b>成 4。<br>這三種寫法的差別是選擇題常考點。"
    },
    {
     "t": "h3",
     "x": "字串其實不是「值」"
    },
    {
     "t": "p",
     "x": "<code>string</code> 是<b>參考型別</b>（盒子裡裝的是「文字在哪裡」的地址），但 C# 讓它用起來像值：指派時看起來像複製。真正要小心的是陣列與物件（後面章節會講）。"
    },
    {
     "t": "code",
     "cap": "值型別 vs 參考型別的第一個印象",
     "lang": "csharp",
     "src": "string s1 = \"abc\";\nstring s2 = s1;        // 看起來像複製\ns2 = s2 + \"d\";         // 這裡其實是「產生新字串」再讓 s2 指過去\n// s1 仍然是 \"abc\"\n\nint x = 5, y = x;      // int 是值型別：真的複製一份\ny = 7;                 // x 仍然是 5"
    },
    {
     "t": "h3",
     "x": "常數：宣告後不能改"
    },
    {
     "t": "code",
     "cap": "const 常數",
     "lang": "csharp",
     "src": "const double PI = 3.14159;\n// PI = 3;   // ✗ 編譯錯誤：常數不能重新指定\n\nconst int PASS = 60;\nif (score >= PASS) { /* ... */ }"
    },
    {
     "t": "h3",
     "x": "預設值：宣告了沒給值會是什麼？"
    },
    {
     "t": "table",
     "head": [
      "宣告的位置",
      "沒給值會怎樣"
     ],
     "rows": [
      [
       "<b>區域變數</b>（方法裡面）",
       "<b>編譯錯誤</b>：使用未指定的區域變數（CS0165）。一定要先給值。"
      ],
      [
       "<b>欄位</b>（類別裡）",
       "自動有預設值：數字 0、bool false、string／物件 null。"
      ],
      [
       "<b>陣列元素</b>",
       "自動有預設值：new int[5] 全是 0、new bool[3] 全是 false、new string[2] 全是 null。"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "tip",
     "x": "<b>命名規則（考題偶爾用這個設陷阱）</b><br>① 只能用字母、底線、數字，且<b>不能數字開頭</b>（<code>int 1a;</code> 錯）。<br>② 不能是保留字（int、if、class…）。<br>③ 大小寫有差：<code>Score</code> 和 <code>score</code> 是兩個不同的變數。"
    },
    {
     "t": "trace",
     "cap": "追蹤練習：變數會被改，所以要一行一行看",
     "cols": [
      "程式",
      "此時 score",
      "說明"
     ],
     "rows": [
      [
       "<code>int score = 58;</code>",
       "58",
       "開盒子放 58"
      ],
      [
       "<code>score = score + 5;</code>",
       "63",
       "右邊先算 58+5=63，再存回左邊"
      ],
      [
       "<code>score = score + 5;</code>",
       "68",
       "再執行一次就變 68 —— 變數是「現在的值」不是「最初的值」"
      ]
     ]
    },
    {
     "t": "key",
     "x": "int／double／bool／string 四種最常用；int 不能直接裝小數；區域變數沒給值不能用；變數的值會被後面的程式改掉。"
    }
   ]
  },
  {
   "id": "basic-3",
   "num": "3",
   "tag": "基礎 A3",
   "title": "運算子與型別轉換（小數點在哪裡決定答案）",
   "blocks": [
    {
     "t": "p",
     "x": "運算子就是「做動作的符號」。這一節看起來很基本，但<b>整數除法</b>與<b>型別轉換</b>是選擇題最愛的陷阱，因為答案會差很多。"
    },
    {
     "t": "h3",
     "x": "算術運算子"
    },
    {
     "t": "table",
     "head": [
      "運算子",
      "意思",
      "例子",
      "結果"
     ],
     "rows": [
      [
       "+ - * /",
       "加減乘除",
       "7 / 2",
       "<b>3</b> ← 整數除法，小数被丟掉"
      ],
      [
       "/",
       "除法",
       "7.0 / 2",
       "3.5 ← 有一邊是 double 就做小數除法"
      ],
      [
       "%",
       "取餘數",
       "7 % 2",
       "1"
      ],
      [
       "%",
       "取餘數（判斷整除）",
       "6 % 3",
       "0 → 代表 3 整除 6"
      ]
     ]
    },
    {
     "t": "code",
     "cap": "整數除法：平均分數最常踩的坑",
     "lang": "csharp",
     "src": "int a = 7, b = 2;\nConsole.WriteLine(a / b);          // 3      ← 整數除法\nConsole.WriteLine(a % b);          // 1\nConsole.WriteLine((double)a / b);  // 3.5    ← 先轉型再做\nConsole.WriteLine(a / 2.0);        // 3.5    ← 其中一邊是小數也可以\n\nint sum = 1 + 2 + 3;\nint avg1 = sum / 3;                // 2      ← 錯！整數除法\ndouble avg2 = (double)sum / 3;     // 2.0    ← 正確寫法\ndouble avg3 = sum / 3.0;           // 2.0    ← 也可以"
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>「求平均」為什麼一定要轉型？</b><br>三個 int 相加除以 3，如果寫 <code>sum / 3</code>，C# 會做<b>整數除法</b>，小數直接丟掉。85、90、88 的平均是 87.67，但 <code>(85+90+88)/3</code> 會得到 <b>87</b>。題目問「顯示什麼」時，這就是 A 與 B 的差別。"
    },
    {
     "t": "h3",
     "x": "比較運算子：結果一定是 true 或 false"
    },
    {
     "t": "table",
     "head": [
      "運算子",
      "意思",
      "例子",
      "結果"
     ],
     "rows": [
      [
       "==",
       "等於（<b>兩個等號</b>）",
       "5 == 5",
       "true"
      ],
      [
       "!=",
       "不等於",
       "5 != 3",
       "true"
      ],
      [
       "> <",
       "大於／小於",
       "3 < 5",
       "true"
      ],
      [
       ">= <=",
       "大於等於／小於等於",
       "5 >= 5",
       "true"
      ],
      [
       "=",
       "指定（<b>一個等號</b>）",
       "x = 5",
       "不是判斷！是把 5 存進 x"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>= 與 == 是兩個完全不同的東西</b><br><code>if (num = 10)</code> → 編譯錯誤（CS0029：無法將 int 隱含轉換為 bool），因為 <code>num = 10</code> 的結果是整數 10，不是 true／false。<br>在 C／C++ 裡這行可以編譯（10 被當成 true），但在 <b>C# 一定編不過</b>。考題問「為什麼無法編譯」時，答案是這個。"
    },
    {
     "t": "h3",
     "x": "邏輯運算子"
    },
    {
     "t": "table",
     "head": [
      "運算子",
      "意思",
      "什麼時候是 true"
     ],
     "rows": [
      [
       "&amp;&amp;",
       "而且（AND）",
       "左右<b>都</b>成立"
      ],
      [
       "||",
       "或者（OR）",
       "左右<b>至少一個</b>成立"
      ],
      [
       "!",
       "不是（NOT）",
       "把 true 變 false、false 變 true"
      ]
     ]
    },
    {
     "t": "code",
     "cap": "邏輯組合",
     "lang": "csharp",
     "src": "int age = 20;\nbool hasTicket = true;\n\nif (age >= 18 && hasTicket)      // 兩個都要成立\n    Console.WriteLine(\"可以入場\");\n\nif (age < 12 || age > 65)        // 只要一個成立\n    Console.WriteLine(\"優惠票\");\n\nif (!hasTicket)                  // 反過來\n    Console.WriteLine(\"沒有票\");"
    },
    {
     "t": "p",
     "x": "<b>短路求值</b>：<code>A &amp;&amp; B</code> 如果 A 已經是 false，B <b>根本不會執行</b>；<code>A || B</code> 如果 A 是 true，B 也不會執行。所以 <code>if (i &lt; n &amp;&amp; a[i] &gt; 0)</code> 是安全的寫法 —— 順序寫反就會越界。"
    },
    {
     "t": "h3",
     "x": "++ 與 --：放在前面和後面不一樣"
    },
    {
     "t": "trace",
     "cap": "後置 ++ 與前置 ++ 的差別（只在「同一個式子裡」才看得出來）",
     "cols": [
      "程式",
      "印出來的 x",
      "為什麼"
     ],
     "rows": [
      [
       "<code>int x = 5; Console.Write(x++);</code>",
       "5",
       "先<b>用</b>再加：印 5，之後 x 變 6"
      ],
      [
       "<code>int x = 5; Console.Write(++x);</code>",
       "6",
       "先<b>加</b>再用：x 先變 6，印 6"
      ],
      [
       "<code>int x = 5; x++; Console.Write(x);</code>",
       "6",
       "單獨一行時，前後置結果一樣"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "複合指定：a += b 等於 a = a + b"
    },
    {
     "t": "code",
     "cap": "複合指定",
     "lang": "csharp",
     "src": "int x = 10;\nx += 5;    // x = 15   （等於 x = x + 5）\nx -= 3;    // x = 12\nx *= 2;    // x = 24\nx /= 4;    // x = 6\nx %= 4;    // x = 2\n\nstring s = \"A\";\ns += \"B\";  // s = \"AB\"  ← 字串也可以用 += 接起來"
    },
    {
     "t": "h3",
     "x": "型別轉換：把一種型別變成另一種"
    },
    {
     "t": "table",
     "head": [
      "寫法",
      "方向",
      "例子",
      "失敗時"
     ],
     "rows": [
      [
       "隱含轉換",
       "小 → 大（不會掉資料）",
       "int → double：<code>double d = 5;</code>",
       "不會失敗"
      ],
      [
       "顯式轉型 (cast)",
       "大 → 小（可能掉資料）",
       "<code>int i = (int)3.9;</code> → 3（截掉）",
       "不檢查，直接截斷"
      ],
      [
       "Convert.ToXXX()",
       "字串 ↔ 數字",
       "<code>Convert.ToInt32(\"12\")</code> → 12",
       "<b>擲出例外</b>（程式當掉）"
      ],
      [
       "int.Parse()",
       "字串 → 數字",
       "<code>int.Parse(\"12\")</code> → 12",
       "<b>擲出例外</b>"
      ],
      [
       "int.TryParse()",
       "字串 → 數字（安全版）",
       "<code>int.TryParse(s, out n)</code> → true／false",
       "回傳 false，不當掉"
      ],
      [
       ".ToString()",
       "任何 → 字串",
       "<code>12.ToString()</code> → \"12\"",
       "幾乎不會失敗"
      ]
     ]
    },
    {
     "t": "code",
     "cap": "三種轉換的實際用法",
     "lang": "csharp",
     "src": "// 字串轉數字（Windows Forms 讀進來的都是字串）\nint a = Convert.ToInt32(textBox1.Text);\ndouble b = Convert.ToDouble(textBox2.Text);\n\n// 數字轉字串（要放進 textBox 一定要轉）\ntextBox3.Text = a.ToString();\ntextBox3.Text = (a + b).ToString(\"F2\");   // F2 = 保留兩位小數\n\n// 轉型 vs 轉換的差別\nint i1 = (int)3.9;                 // 3   （截掉小數）\nint i2 = Convert.ToInt32(3.9);     // 4   （四捨五入）\nint i3 = Convert.ToInt32(\"3.9\");   // ✗ 例外！字串 \"3.9\" 不是整數格式"
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>兩個必考例外</b><br>① <code>Convert.ToInt32(\"abc\")</code> → <b>FormatException</b>（格式不對），程式執行到這行就中斷。<br>② <code>10 / 0</code>（整數除以零）→ <b>DivideByZeroException</b>；但 <code>10.0 / 0</code>（double）→ 得到 Infinity，<b>不會</b>擲例外。<br>這兩個是「執行錯誤」而非「編譯錯誤」，題目問「執行後發生什麼」時要分清楚。"
    },
    {
     "t": "h3",
     "x": "三元運算子：一行寫完 if…else"
    },
    {
     "t": "code",
     "cap": "? : 三元運算子",
     "lang": "csharp",
     "src": "int score = 75;\nstring result = (score >= 60) ? \"及格\" : \"不及格\";\n// 條件成立拿問號後面那個，不成立拿冒號後面那個\n\n// 等於下面這段\nstring result2;\nif (score >= 60) result2 = \"及格\";\nelse             result2 = \"不及格\";"
    },
    {
     "t": "key",
     "x": "整數除法會丟小數（求平均要轉型）；= 是存值、== 才是比較；&& 有短路；x++ 與 ++x 只有在同一個式子裡才有差；Convert 失敗會擲例外。"
    }
   ]
  },
  {
   "id": "basic-4",
   "num": "4",
   "tag": "基礎 A4",
   "title": "條件判斷：if／else／switch（期中考的主戰場）",
   "blocks": [
    {
     "t": "p",
     "x": "期中考 20 題幾乎全在考這一節與下一節。這一節只要掌握三件事：<b>if 的配對規則</b>、<b>if…else if…else 只走一條路</b>、<b>大括號的有無</b>。"
    },
    {
     "t": "h3",
     "x": "① 最基本的 if"
    },
    {
     "t": "code",
     "cap": "if：條件成立才執行大括號裡的事",
     "lang": "csharp",
     "src": "int score = 85;\n\nif (score >= 60)\n{\n    MessageBox.Show(\"及格\");\n}"
    },
    {
     "t": "p",
     "x": "括號裡必須是 <b>bool</b>（true／false）。<code>if (score)</code> 在 C# 是錯的（int 不是 bool），這點和 C／C++ 不同。"
    },
    {
     "t": "h3",
     "x": "② 兩個獨立的 if：兩個都會判斷"
    },
    {
     "t": "code",
     "cap": "★ 期中考第 1 題：注意這裡<b>不是</b> if…else if…else",
     "lang": "csharp",
     "src": "int score = 85;\nif (score >= 60) { MessageBox.Show(\"及格\"); }\nif (score >= 90) { MessageBox.Show(\"表現優異\"); }\nelse            { MessageBox.Show(\"還有進步空間\"); }"
    },
    {
     "t": "trace",
     "cap": "考試追蹤：兩個 if 是獨立事件，各自判斷一次",
     "cols": [
      "步驟",
      "判斷",
      "結果"
     ],
     "rows": [
      [
       "① 第一個 if",
       "85 &gt;= 60 → true",
       "顯示「及格」"
      ],
      [
       "② 第二個 if",
       "85 &gt;= 90 → false",
       "不顯示「表現優異」"
      ],
      [
       "③ 第二個 if 的 else",
       "因為第二個 if 不成立",
       "顯示「還有進步空間」"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>else 只配對「最近的那個 if」</b><br>上面那段程式其實是「if(60)」+「if(90)…else」，所以 else 屬於 90 那個。85 分 → 顯示「及格」與「還有進步空間」<b>兩個</b>訊息。<br>如果改成 <code>else if (score &gt;= 90)</code>，就變成三選一，85 分只會顯示「及格」。這兩種寫法的差別就是選擇題在考的。"
    },
    {
     "t": "h3",
     "x": "③ if…else if…else：三選一，走一條就不再看後面"
    },
    {
     "t": "code",
     "cap": "★ 期中考第 4 題：判斷順序寫反",
     "lang": "csharp",
     "src": "int cost = 6000;\n\nif (cost >= 2000)          // ← 先判斷小的門檻\n{\n    textBox2.Text = (cost * 0.9).ToString();\n}\nelse if (cost >= 5000)     // ← 永遠輪不到\n{\n    textBox2.Text = (cost * 0.8).ToString();\n}\nelse\n{\n    textBox2.Text = cost.ToString();\n}"
    },
    {
     "t": "trace",
     "cap": "順序錯誤：大門檻要放前面",
     "cols": [
      "步驟",
      "代入 cost = 6000",
      "會發生什麼"
     ],
     "rows": [
      [
       "① 第一個 if",
       "6000 &gt;= 2000 → true",
       "進入九折分支"
      ],
      [
       "② 計算",
       "6000 × 0.9",
       "顯示 5400"
      ],
      [
       "③ 後面的 else if",
       "整段<b>跳過</b>（即使 6000 &gt;= 5000）",
       "八折永遠不會執行"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "tip",
     "x": "<b>判斷順序的通用規則</b><br>「分等級」的題目（折扣、成績等第、BMI、票價）→ <b>範圍最小的條件放最前面</b>，或用 <code>&gt;=</code> 由大到小排。<br>口訣：<b>先問最嚴格的那一關</b>，過了就不用再問寬鬆的。"
    },
    {
     "t": "h3",
     "x": "④ 巢狀 if：先決定大方向，再看細節"
    },
    {
     "t": "code",
     "cap": "★ 期中考第 7 題：age=12 不算兒童票（&lt; 不含等於）",
     "lang": "csharp",
     "src": "int age = 12, height = 155;\n\nif (age < 12)\n{\n    MessageBox.Show(\"兒童票\");\n}\nelse\n{\n    if (height >= 150) MessageBox.Show(\"全票\");\n    else               MessageBox.Show(\"優惠票\");\n}"
    },
    {
     "t": "trace",
     "cap": "12 歲不算「未滿 12 歲」—— 邊界條件是考點",
     "cols": [
      "步驟",
      "判斷",
      "走哪條路"
     ],
     "rows": [
      [
       "① 年齡",
       "12 &lt; 12 → false",
       "不進兒童票"
      ],
      [
       "② else",
       "年齡條件不成立",
       "進入身高判斷"
      ],
      [
       "③ 身高",
       "155 &gt;= 150 → true",
       "顯示「全票」"
      ],
      [
       "④ 結束",
       "內層 else 被跳過",
       "只顯示「全票」"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "⑤ 大括號的陷阱：沒有 { } 時，if 只管一行"
    },
    {
     "t": "code",
     "cap": "★ 期中考第 8 題：縮排整齊不代表它們是同一組",
     "lang": "csharp",
     "src": "int money = 80;\n\nif (money >= 100)\n    money = money - 100;        // ← 只有這一行受 if 控制\n    MessageBox.Show(\"購買成功\"); // ← 這一行不受控制，永遠會執行！\n\n// 正確寫法\nif (money >= 100)\n{\n    money = money - 100;\n    MessageBox.Show(\"購買成功\");\n}"
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>縮排不會改變程式行為</b><br>C# 只看大括號，不看縮排。少了 { }，if 只控制「緊接在後面的那一個敘述」。同樣的坑還有：<code>if (x &gt; 0);</code>（多一個分號）→ 那個分號是「空敘述」，if 什麼都沒控制，後面的程式照樣執行。"
    },
    {
     "t": "h3",
     "x": "⑥ switch：多選一，搭配 when 與 break"
    },
    {
     "t": "code",
     "cap": "switch 基本型",
     "lang": "csharp",
     "src": "switch (day)\n{\n    case 1:\n        Console.WriteLine(\"星期一\");\n        break;                 // ← 一定要 break，否則會「貫穿」到下一格\n    case 2:\n    case 3:                    // 兩格共用同一段程式：故意不寫 break\n        Console.WriteLine(\"平日\");\n        break;\n    default:                   // 以上都不符合\n        Console.WriteLine(\"其他\");\n        break;\n}"
    },
    {
     "t": "code",
     "cap": "★ 期中考第 2 題：when 條件的順序錯，BMI 20 被歸成「過重」",
     "lang": "csharp",
     "src": "bool a = true;\nswitch (a)\n{\n    case true when BMI < 18:  textBox4.Text = \"體重過輕\"; break;\n    case true when BMI < 27:  textBox4.Text = \"體重過重\"; break;\n    case true when BMI < 24:  textBox4.Text = \"體重正常\"; break;\n    default:                  textBox4.Text = \"體重肥胖\"; break;\n}"
    },
    {
     "t": "trace",
     "cap": "when 是由上往下檢查，第一個符合的就 break，後面的沒機會",
     "cols": [
      "輸入",
      "BMI",
      "依序判斷",
      "結果"
     ],
     "rows": [
      [
       "63 kg、1.5 m",
       "63 ÷ 2.25 = 28",
       "28&lt;18 否 → 28&lt;27 否 → 28&lt;24 否",
       "default：體重肥胖"
      ],
      [
       "45 kg、1.5 m",
       "45 ÷ 2.25 = 20",
       "20&lt;18 否 → <b>20&lt;27 是</b> → break",
       "體重過重（分類錯誤！）"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>switch 的三個考點</b><br>① 少了 <code>break</code> → 會繼續執行下一個 case（貫穿），答題常問「為什麼印出兩行」。<br>② <code>case</code> 後面必須是<b>常數</b>，不能寫 <code>case BMI &lt; 18:</code>，要寫 <code>case true when BMI &lt; 18:</code>。<br>③ 順序：<b>範圍小的寫前面</b>，否則大範圍會先把小範圍吃掉。"
    },
    {
     "t": "h3",
     "x": "⑦ 判斷結構總整理"
    },
    {
     "t": "table",
     "head": [
      "寫法",
      "會執行幾條路",
      "什麼時候用",
      "考題陷阱"
     ],
     "rows": [
      [
       "<code>if</code> × N",
       "每條各自判斷，可能全執行",
       "彼此獨立的條件",
       "以為是 if…else if"
      ],
      [
       "if…else",
       "二選一",
       "只有兩種情況",
       "else 配對到哪個 if"
      ],
      [
       "if…else if…else",
       "三選一（只走第一條成立的）",
       "分等級",
       "順序寫反、門檻放錯"
      ],
      [
       "巢狀 if",
       "先大後小",
       "先分類再細分",
       "邊界條件（&lt; 與 &lt;=）"
      ],
      [
       "switch",
       "跳到符合的那一格",
       "固定值、多選一",
       "漏 break、case 非固定值"
      ]
     ]
    },
    {
     "t": "key",
     "x": "if 的條件必須是 bool；else 只配對最近的 if；if…else if…else 走一條就結束；沒有大括號時 if 只管一行；switch 的 when 由上往下、範圍小的放前面。"
    }
   ]
  },
  {
   "id": "basic-5",
   "num": "5",
   "tag": "基礎 A5",
   "title": "迴圈：for／while／do-while（期中的另一半）",
   "blocks": [
    {
     "t": "p",
     "x": "迴圈＝把同一段程式重複執行。考試只問三件事：<b>從哪裡開始</b>、<b>什麼時候停</b>、<b>每次怎麼變</b>。把這三個寫成一張表，答案就出來了。"
    },
    {
     "t": "h3",
     "x": "① for：次數明確時用"
    },
    {
     "t": "code",
     "cap": "for 的三段式",
     "lang": "csharp",
     "src": "for (int i = 1; i <= 5; i++)\n{\n    Console.WriteLine(i);      // 1 2 3 4 5\n}"
    },
    {
     "t": "table",
     "head": [
      "位置",
      "寫什麼",
      "意思"
     ],
     "rows": [
      [
       "第 1 段（初始化）",
       "int i = 1",
       "一開始執行<b>一次</b>"
      ],
      [
       "第 2 段（條件）",
       "i &lt;= 5",
       "每輪<b>開始前</b>檢查，false 就跳出"
      ],
      [
       "第 3 段（更新）",
       "i++",
       "每輪<b>結束後</b>執行"
      ]
     ]
    },
    {
     "t": "p",
     "x": "執行順序是：<b>初始化 → 檢查條件 → 跑本體 → 更新 → 檢查條件 → …</b>。很多人以為「更新」在最後才做一次，其實每一輪都會做。"
    },
    {
     "t": "code",
     "cap": "★ 期中考第 9 題：i 每次不是 +1，而是 +3",
     "lang": "csharp",
     "src": "int sum = 0;\nint start = 2, end = 8, inc = 3;\nfor (int i = start; i <= end; i = i + inc)\n{\n    sum = sum + i;\n}\ntextBox4.Text = sum.ToString();"
    },
    {
     "t": "trace",
     "cap": "答案 15（不是 2+3+4+5+6+7+8=35）",
     "cols": [
      "第幾次",
      "i",
      "i &lt;= 8 ?",
      "sum"
     ],
     "rows": [
      [
       "初始",
       "2",
       "—",
       "0"
      ],
      [
       "第 1 圈",
       "2",
       "true",
       "0 + 2 = 2"
      ],
      [
       "第 2 圈",
       "5",
       "true",
       "2 + 5 = 7"
      ],
      [
       "第 3 圈",
       "8",
       "true",
       "7 + 8 = 15"
      ],
      [
       "下一次",
       "11",
       "false",
       "不執行，維持 15"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>迴圈題一定「畫表」</b><br>只要把「第幾圈 / i 的值 / 條件 / 累計值」四欄寫下來，就不會錯。憑感覺算最容易在「最後一次」出錯 —— 例如 i = 11 那一圈是<b>不執行</b>的。"
    },
    {
     "t": "h3",
     "x": "② while：條件成立就一直做"
    },
    {
     "t": "code",
     "cap": "while：先檢查再做",
     "lang": "csharp",
     "src": "int i = 1;\nwhile (i <= 5)\n{\n    Console.WriteLine(i);\n    i++;              // ← 忘了這行就是無窮迴圈\n}"
    },
    {
     "t": "h3",
     "x": "③ do-while：先做一次，再檢查"
    },
    {
     "t": "code",
     "cap": "do-while：至少執行一次",
     "lang": "csharp",
     "src": "int i = 10;\ndo\n{\n    Console.WriteLine(i);   // 會印出 10（即使條件一開始就不成立）\n    i++;\n} while (i <= 5);"
    },
    {
     "t": "table",
     "head": [
      "迴圈",
      "何時檢查",
      "最少執行次數",
      "適合"
     ],
     "rows": [
      [
       "for",
       "每輪開始前",
       "0 次",
       "次數明確（陣列走訪、九九乘法表）"
      ],
      [
       "while",
       "每輪開始前",
       "0 次",
       "次數不確定（直到抽到不重複的號碼）"
      ],
      [
       "do-while",
       "每輪<b>結束後</b>",
       "<b>1 次</b>",
       "一定要先做一次（輸入驗證、重抽）"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "④ 累加器與計數器：兩個最基本的花招"
    },
    {
     "t": "code",
     "cap": "四個樣板一次看懂",
     "lang": "csharp",
     "src": "int[] A = { 5, 8, 2, 9, 1 };\n\nint sum = 0;        // 累加器：先歸零\nint count = 0;      // 計數器：先歸零\ndouble max = A[0];  // 找最大值：先拿第一個當基準\n\nfor (int i = 0; i < A.Length; i++)\n{\n    sum += A[i];\n    if (A[i] > 60) count++;\n    if (A[i] > max) max = A[i];\n}\ndouble avg = (double)sum / A.Length;   // ★ 記得轉型"
    },
    {
     "t": "callout",
     "kind": "tip",
     "x": "<b>樣板背下來</b><br>求和：<code>int sum = 0;</code> → 迴圈 <code>sum += A[i];</code><br>計數：<code>int count = 0;</code> → 迴圈 <code>if (條件) count++;</code><br>最大值：<code>int max = A[0];</code> → 迴圈從 <b>i = 1</b> 開始比。<br>這三個開頭寫錯（例如 sum 沒歸零、max 設 0 導致全負數時錯誤），是最常見的失分。"
    },
    {
     "t": "h3",
     "x": "⑤ 巢狀迴圈：外圈跑一次，內圈跑一整輪"
    },
    {
     "t": "code",
     "cap": "巢狀迴圈：總次數＝外圈 × 內圈",
     "lang": "csharp",
     "src": "for (int i = 1; i <= 3; i++)          // 外圈：3 次\n{\n    for (int j = 1; j <= 4; j++)      // 內圈：每次都 4 次\n    {\n        Console.Write(i + \"x\" + j + \" \");\n    }\n    Console.WriteLine();              // 每列印完換行\n}\n// 總共執行 3 × 4 = 12 次"
    },
    {
     "t": "trace",
     "cap": "外圈每動一次，內圈就從頭跑一遍",
     "cols": [
      "i = 1",
      "j = 1,2,3,4",
      "印出 1x1 1x2 1x3 1x4，換行"
     ],
     "rows": [
      [
       "i = 2",
       "j = 1,2,3,4",
       "印出 2x1 … 2x4，換行"
      ],
      [
       "i = 3",
       "j = 1,2,3,4",
       "印出 3x1 … 3x4，換行"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "⑥ break 與 continue"
    },
    {
     "t": "code",
     "cap": "break 跳出、continue 跳過",
     "lang": "csharp",
     "src": "for (int i = 1; i <= 10; i++)\n{\n    if (i == 5) break;      // 整個迴圈「結束」，後面的 6~10 都不做\n    if (i % 2 == 0) continue; // 跳過這一輪剩下的程式，直接進下一輪\n    Console.Write(i + \" \");   // 印出 1 3\n}"
    },
    {
     "t": "table",
     "head": [
      "關鍵字",
      "作用",
      "差別"
     ],
     "rows": [
      [
       "break",
       "立刻<b>離開</b>整個迴圈",
       "後面的圈都不跑了"
      ],
      [
       "continue",
       "跳過本輪剩下的程式，<b>進下一輪</b>",
       "迴圈還在繼續"
      ],
      [
       "return",
       "離開<b>整個方法</b>",
       "連迴圈後面的程式也不跑"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "⑦ 迴圈最愛考的六個錯誤"
    },
    {
     "t": "table",
     "head": [
      "錯誤",
      "症狀",
      "正確寫法"
     ],
     "rows": [
      [
       "<code>for (int i = 0; i &lt;= A.Length; i++)</code>",
       "最後一圈越界 → IndexOutOfRangeException",
       "<code>i &lt; A.Length</code>"
      ],
      [
       "迴圈裡忘了 i++",
       "無窮迴圈（程式卡住）",
       "加 <code>i++</code> 或 <code>i += 1</code>"
      ],
      [
       "<code>for (int i = 0; i &lt; n; i++);</code>",
       "多一個分號 = 空迴圈，什麼都沒做",
       "刪掉分號"
      ],
      [
       "sum 宣告在迴圈<b>裡面</b>",
       "每次歸零，最後只剩最後一個值",
       "宣告在迴圈<b>外面</b>"
      ],
      [
       "<code>n % i</code> 而 i 從 0 開始",
       "<b>除以零</b> → DivideByZeroException",
       "i 從 1 開始"
      ],
      [
       "整數除法求平均",
       "小數被丟掉",
       "<code>(double)sum / n</code>"
      ]
     ]
    },
    {
     "t": "code",
     "cap": "除以零的經典題",
     "lang": "csharp",
     "src": "int n = 6;\nfor (int i = 0; i <= n; i++)     // ★ 期中考第 10 題：i = 0 時 6 % 0 會當掉\n{\n    if (n % i == 0) textBox2.Text += i.ToString() + \"\\r\\n\";\n}\n\n// 修正：從 1 開始\nfor (int i = 1; i <= n; i++) { /* ... */ }"
    },
    {
     "t": "key",
     "x": "for＝次數明確、while＝條件式、do-while＝至少一次；迴圈題一定畫表追蹤；sum／count 要宣告在外面並歸零；i &lt; Length 不是 &lt;=。"
    }
   ]
  },
  {
   "id": "basic-6",
   "num": "6",
   "tag": "基礎 A6",
   "title": "陣列與字串入門（期末的主角）",
   "blocks": [
    {
     "t": "p",
     "x": "如果要存 50 個學生的成績，宣告 50 個變數是不可能的。<b>陣列</b>就是「同一種型別、排在一起的一堆格子」，用一個名字＋編號就能管理。"
    },
    {
     "t": "code",
     "cap": "陣列的基本操作",
     "lang": "csharp",
     "src": "int[] a = { 1, 2, 3, 4, 5 };      // 宣告同時給值\nint[] b = new int[5];              // 只給大小 → 全部 0\nstring[] names = new string[3];    // 全部 null\n\na[0] = 99;                         // 改第 0 格\nConsole.WriteLine(a[4]);           // 讀第 4 格 → 5\nConsole.WriteLine(a.Length);       // 5（元素個數）"
    },
    {
     "t": "table",
     "head": [
      "概念",
      "說明",
      "常考陷阱"
     ],
     "rows": [
      [
       "索引",
       "<b>從 0 開始</b>，5 個元素的索引是 0~4",
       "a[5] 會越界（執行期錯誤）"
      ],
      [
       "<code>a.Length</code>",
       "元素<b>個數</b>",
       "不是最大索引；最大索引是 Length-1"
      ],
      [
       "預設值",
       "int→0、bool→false、string→null",
       "沒給值不代表沒有值"
      ],
      [
       "參考型別",
       "<code>int[] x = a;</code> 是<b>同一個陣列</b>",
       "改 x 等於改 a"
      ]
     ]
    },
    {
     "t": "p",
     "x": "<b>為什麼「陣列是參考型別」很重要？</b>因為 <code>int[] b = a;</code> 不是複製一份，而是讓 b 指向同一排格子。之後 <code>b[0] = 99;</code> 連 a[0] 都變了。這在「把陣列傳進函式」時是必考點。"
    },
    {
     "t": "h3",
     "x": "走訪：把每格拿出來處理"
    },
    {
     "t": "code",
     "cap": "for 與 foreach 的差別",
     "lang": "csharp",
     "src": "int[] A = { 3, 7, 1, 9 };\n\n// for：拿得到索引，可讀可改\nfor (int i = 0; i < A.Length; i++)\n{\n    Console.WriteLine(A[i]);\n    A[i] = A[i] * 2;              // 可以改\n}\n\n// foreach：只拿值，不能改\nforeach (int v in A)\n{\n    Console.WriteLine(v);\n    // v = 0;   // ✗ 編譯錯誤：迭代變數是唯讀\n}"
    },
    {
     "t": "table",
     "head": [
      "",
      "for",
      "foreach"
     ],
     "rows": [
      [
       "拿得到索引嗎",
       "可以（i）",
       "不行"
      ],
      [
       "可以改元素嗎",
       "可以（A[i] = …）",
       "不行（v 唯讀）"
      ],
      [
       "適合",
       "需要位置、要修改",
       "只讀、跑完整個陣列"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "四個必背樣板"
    },
    {
     "t": "code",
     "cap": "考題 90% 從這四個變化出來",
     "lang": "csharp",
     "src": "// ① 求和與平均\nint sum = 0;\nfor (int i = 0; i < A.Length; i++) sum += A[i];\ndouble avg = (double)sum / A.Length;      // ★ 一定要轉型\n\n// ② 最大值與最小值\nint max = A[0], min = A[0];\nfor (int i = 1; i < A.Length; i++)        // ★ 從 1 開始\n{\n    if (A[i] > max) max = A[i];\n    if (A[i] < min) min = A[i];\n}\n\n// ③ 找某個值（找不到回傳 -1）\nint idx = -1;\nfor (int i = 0; i < A.Length; i++)\n    if (A[i] == target) { idx = i; break; }\n\n// ④ 反轉\nfor (int i = 0; i < A.Length / 2; i++)    // ★ 只跑到一半\n{\n    int t = A[i];\n    A[i] = A[A.Length - 1 - i];\n    A[A.Length - 1 - i] = t;\n}"
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>三個一定要記住的細節</b><br>① 求平均一定要 <code>(double)sum / A.Length</code>，否則小數被丟掉。<br>② 找最大值要 <code>int max = A[0]</code>，不能設 0（陣列全是負數時會錯）。<br>③ 找不到元素要回傳 <b>-1</b>，不能回傳 0（0 是合法索引）。"
    },
    {
     "t": "h3",
     "x": "字串：其實是一串字元"
    },
    {
     "t": "code",
     "cap": "字串常用方法",
     "lang": "csharp",
     "src": "string s = \"Hello\";\nConsole.WriteLine(s.Length);        // 5\nConsole.WriteLine(s[0]);            // H    ← 可以用索引讀\nConsole.WriteLine(s.ToUpper());     // HELLO\nConsole.WriteLine(s.ToLower());     // hello\nConsole.WriteLine(s.Substring(1, 3)); // ell  ← 從索引 1 取 3 個\nConsole.WriteLine(s.IndexOf(\"l\"));  // 2\nConsole.WriteLine(s.Replace(\"l\", \"L\")); // HeLLo\n\nstring[] parts = \"a,b,c\".Split(',');   // 切成三個字串\nstring joined = string.Join(\"-\", parts); // a-b-c\nint n = int.Parse(\"123\");              // 字串轉數字"
    },
    {
     "t": "p",
     "x": "<b>字串不可變（immutable）</b>：<code>s.ToUpper()</code> 不會改變 s，而是<b>回傳一個新字串</b>。所以要寫 <code>s = s.ToUpper();</code> 才有用。同理 <code>s += \"x\"</code> 每次都會產生新字串。"
    },
    {
     "t": "callout",
     "kind": "tip",
     "x": "<b>字串比較</b>：<code>==</code> 在 C# 的 string 上比的是<b>內容</b>（不是位置），所以 <code>\"abc\" == \"abc\"</code> 是 true。但如果你要比「忽略大小寫」，要用 <code>string.Equals(a, b, StringComparison.OrdinalIgnoreCase)</code>。"
    },
    {
     "t": "key",
     "x": "索引從 0 開始、Length 是元素數；陣列是參考型別；for 可改、foreach 唯讀；求平均要轉型；字串方法都回傳新字串。"
    }
   ]
  },
  {
   "id": "basic-7",
   "num": "7",
   "tag": "基礎 A7",
   "title": "方法（函式）：把程式切成小塊",
   "blocks": [
    {
     "t": "p",
     "x": "<b>方法</b>（method，也叫函式）就是「一段有名字的程式」，可以重複呼叫。好處是同樣的邏輯不必寫十次，而且程式變得好讀。"
    },
    {
     "t": "code",
     "cap": "定義與呼叫",
     "lang": "csharp",
     "src": "// 定義：static 回傳型別 名稱(參數列)\nstatic int Add(int a, int b)\n{\n    return a + b;          // 有回傳值就一定要 return\n}\n\nstatic void SayHi(string name)   // void = 不回傳\n{\n    Console.WriteLine(\"Hi \" + name);\n}\n\nstatic void Main()\n{\n    int x = Add(3, 5);     // 呼叫：3 和 5 是「引數」\n    SayHi(\"小明\");\n    Console.WriteLine(x);  // 8\n}"
    },
    {
     "t": "table",
     "head": [
      "名詞",
      "意思",
      "例子"
     ],
     "rows": [
      [
       "參數（parameter）",
       "定義時寫的變數",
       "<code>Add(int a, int b)</code> 的 a、b"
      ],
      [
       "引數（argument）",
       "呼叫時實際傳進去的值",
       "<code>Add(3, 5)</code> 的 3、5"
      ],
      [
       "回傳型別",
       "方法會交回什麼型別",
       "int / double / string / void（不回傳）"
      ],
      [
       "return",
       "交回值並<b>立刻結束方法</b>",
       "<code>return a + b;</code>"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "四種常見寫法"
    },
    {
     "t": "code",
     "cap": "依「有沒有參數／有沒有回傳」分成四類",
     "lang": "csharp",
     "src": "// ① 不進不出\nstatic void PrintTitle() { Console.WriteLine(\"成績單\"); }\n\n// ② 有進不出\nstatic void PrintScore(string name, int score)\n{\n    Console.WriteLine(name + \"：\" + score);\n}\n\n// ③ 有進有出\nstatic double Average(int[] A)\n{\n    int sum = 0;\n    for (int i = 0; i < A.Length; i++) sum += A[i];\n    return (double)sum / A.Length;\n}\n\n// ④ 有出沒進\nstatic int ReadInt()\n{\n    return Convert.ToInt32(Console.ReadLine());\n}"
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>有回傳型別卻漏寫 return → 編譯錯誤 CS0161</b><br>「not all code paths return a value」（不是所有路徑都會傳回值）。例如 if 裡有 return、else 沒有，編譯器就會擋。<br>反過來，<code>void</code> 的方法寫 <code>return 5;</code> 也是錯的（void 不能回傳值）。"
    },
    {
     "t": "h3",
     "x": "區域變數與欄位"
    },
    {
     "t": "table",
     "head": [
      "",
      "區域變數",
      "欄位（field）"
     ],
     "rows": [
      [
       "宣告位置",
       "方法裡面",
       "類別裡面、方法外面"
      ],
      [
       "存活範圍",
       "方法執行完就消失",
       "物件還在就還在"
      ],
      [
       "沒給值",
       "<b>編譯錯誤</b>（不能使用未指定的變數）",
       "自動有預設值（0／false／null）"
      ],
      [
       "同名",
       "方法裡宣告的會蓋掉外面的",
       "用 this.xxx 區分"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "傳值與傳參考（期末一定會考）"
    },
    {
     "t": "code",
     "cap": "ref：帶進去；out：帶出來",
     "lang": "csharp",
     "src": "static void Change(int x)      { x = 999; }          // 改副本\nstatic void ChangeRef(ref int x) { x = 999; }         // 改本尊\nstatic void GetTwo(out int a, out int b) { a = 1; b = 2; }  // 負責給值\n\nstatic void Main()\n{\n    int n = 5;\n    Change(n);        Console.WriteLine(n);   // 5    ← 沒變\n    ChangeRef(ref n); Console.WriteLine(n);   // 999  ← 變了\n\n    int p, q;                     // 不用先給值\n    GetTwo(out p, out q);         // 函式裡一定要指定\n    Console.WriteLine(p + q);     // 3\n}"
    },
    {
     "t": "table",
     "head": [
      "",
      "傳值（預設）",
      "ref",
      "out"
     ],
     "rows": [
      [
       "方法內改參數",
       "改到副本",
       "改到本尊",
       "改到本尊"
      ],
      [
       "呼叫前要先給值",
       "要",
       "<b>要</b>",
       "<b>不用</b>"
      ],
      [
       "方法內一定要指定",
       "不用",
       "不用",
       "<b>要</b>"
      ],
      [
       "呼叫時要寫關鍵字",
       "不用",
       "要寫 ref",
       "要寫 out"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "tip",
     "x": "<b>陣列是參考型別，不用 ref 也能改內容</b><br><code>static void Fill(int[] A) { A[0] = 9; }</code> 呼叫後外面看得到 9，因為陣列變數裡存的是「同一份資料的位置」。<br>但如果方法裡寫 <code>A = new int[5];</code>（讓它指向新陣列），外面<b>看不到</b> —— 除非加 <code>ref</code>。這是進階陷阱。"
    },
    {
     "t": "key",
     "x": "方法＝名字＋參數＋回傳；參數是定義、引數是呼叫；有回傳就一定要 return；ref 帶進去、out 帶出來、陣列本身不用 ref。"
    }
   ]
  },
  {
   "id": "exam-1",
   "num": "8",
   "tag": "題型 B1",
   "title": "題型破解（一）：看程式碼判斷輸出",
   "blocks": [
    {
     "t": "p",
     "x": "這科的考試只有三種句型，第一種是<b>「執行後 textBox1 顯示什麼？」</b>。它不是在考你聰明，是在考你有沒有<b>照順序追蹤變數</b>。"
    },
    {
     "t": "callout",
     "kind": "tip",
     "x": "<b>五步追蹤法（考試時照做，不要憑感覺）</b><br>① 先把<b>所有變數的初值</b>寫在題目空白處。<br>② 找出「會改變變數」的每一行（<code>=</code>、<code>++</code>、<code>+=</code>）。<br>③ 從上往下一行一行執行，<b>每執行一行就更新一次表</b>。<br>④ 遇到 if／switch 先問「這是哪一種結構」（獨立 if？else if？巢狀？）。<br>⑤ 答案要寫「<b>顯示什麼</b>」，不是「變數等於多少」；多個訊息要按<b>先後順序</b>寫。"
    },
    {
     "t": "h3",
     "x": "範例 1：變數被前一行改過"
    },
    {
     "t": "code",
     "cap": "題目",
     "lang": "csharp",
     "src": "int score = 58;\nif (score < 60)\n{\n    score = score + 5;\n}\nif (score >= 60)\n{\n    MessageBox.Show(\"及格\");\n}\nelse\n{\n    MessageBox.Show(\"不及格\");\n}"
    },
    {
     "t": "trace",
     "cap": "答案：score = 63，只顯示「及格」",
     "cols": [
      "步驟",
      "執行內容",
      "此時 score",
      "顯示"
     ],
     "rows": [
      [
       "①",
       "int score = 58",
       "58",
       "—"
      ],
      [
       "②",
       "58 &lt; 60 → true",
       "58",
       "—"
      ],
      [
       "③",
       "score = 58 + 5",
       "<b>63</b>",
       "—"
      ],
      [
       "④",
       "63 &gt;= 60 → true",
       "63",
       "「及格」"
      ],
      [
       "⑤",
       "第二個 if 成立，else 跳過",
       "63",
       "不顯示「不及格」"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>最容易錯的地方</b>：用「一開始是 58」去判斷結果。程式是<b>照順序</b>執行的，第 ③ 步就把 score 改成 63 了。只要看到 <code>score = score + 5</code> 這種「自己改自己」的行，一定要停下來算新值。"
    },
    {
     "t": "h3",
     "x": "範例 2：兩條獨立的 if"
    },
    {
     "t": "code",
     "cap": "題目",
     "lang": "csharp",
     "src": "int score = 85;\nif (score >= 60) { MessageBox.Show(\"及格\"); }\nif (score >= 90) { MessageBox.Show(\"表現優異\"); }\nelse            { MessageBox.Show(\"還有進步空間\"); }"
    },
    {
     "t": "trace",
     "cap": "答案：依序顯示「及格」→「還有進步空間」共兩個",
     "cols": [
      "順序",
      "判斷",
      "結果"
     ],
     "rows": [
      [
       "①",
       "85 &gt;= 60 → true",
       "「及格」"
      ],
      [
       "②",
       "85 &gt;= 90 → false",
       "（不顯示優異）"
      ],
      [
       "③",
       "else 屬於第二個 if",
       "「還有進步空間」"
      ]
     ]
    },
    {
     "t": "p",
     "x": "判斷關鍵：<b>這不是 if…else if…else</b>。如果是，85 分只會顯示「及格」一個。看到題目有兩個 <code>if</code> 卻只有一個 <code>else</code>，就要知道 else 是配給<b>最近</b>的那個。"
    },
    {
     "t": "h3",
     "x": "範例 3：迴圈加總"
    },
    {
     "t": "code",
     "cap": "題目",
     "lang": "csharp",
     "src": "int sum = 0;\nfor (int i = 2; i <= 8; i = i + 3)\n{\n    sum = sum + i;\n}\ntextBox4.Text = sum.ToString();"
    },
    {
     "t": "trace",
     "cap": "答案：15",
     "cols": [
      "圈數",
      "i",
      "條件 i&lt;=8",
      "sum"
     ],
     "rows": [
      [
       "初始",
       "2",
       "—",
       "0"
      ],
      [
       "1",
       "2",
       "true",
       "2"
      ],
      [
       "2",
       "5",
       "true",
       "7"
      ],
      [
       "3",
       "8",
       "true",
       "15"
      ],
      [
       "4",
       "11",
       "false",
       "15（不變）"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "tip",
     "x": "<b>迴圈題的三個檢查點</b><br>① 起始值是多少（不是每次都從 0 開始）。<br>② 更新是 <code>i++</code> 還是 <code>i += 3</code>（題目很愛改這個）。<br>③ 條件是 <code>&lt;</code> 還是 <code>&lt;=</code>（差一圈，答案差很多）。"
    },
    {
     "t": "h3",
     "x": "範例 4：巢狀迴圈＋break"
    },
    {
     "t": "code",
     "cap": "題目",
     "lang": "csharp",
     "src": "int total = 0;\nfor (int i = 1; i <= 3; i++)\n{\n    for (int j = 1; j <= 3; j++)\n    {\n        if (i == j) break;      // 只跳出「內圈」\n        total += i * j;\n    }\n}\nConsole.WriteLine(total);"
    },
    {
     "t": "trace",
     "cap": "答案：11",
     "cols": [
      "i",
      "j 迴圈會做什麼",
      "total 變化"
     ],
     "rows": [
      [
       "1",
       "j=1 → i==j → break（什麼都沒加）",
       "0"
      ],
      [
       "2",
       "j=1 → 2!=1 → +2；j=2 → break",
       "2"
      ],
      [
       "3",
       "j=1 → +3；j=2 → +6；j=3 → break",
       "11"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>break 只跳出「最內層」那一圈</b><br>這題的 break 在內圈，所以外圈照樣跑完 3 次。如果題目問「總共執行幾次內圈本體」，要算的是「進入內圈的次數」而不是「加了幾次」。"
    },
    {
     "t": "h3",
     "x": "判斷輸出的檢查清單"
    },
    {
     "t": "list",
     "items": [
      "變數初值抄下來了嗎？（尤其是宣告時就給值的）",
      "有沒有「自己改自己」的行？",
      "if 是獨立、else if、還是巢狀？",
      "for 的起始／條件／更新各是什麼？",
      "條件是 &lt; 還是 &lt;=？（差一圈）",
      "break／continue 在哪一層？",
      "答案是「顯示什麼」還是「變數值」？多個訊息要寫順序。"
     ]
    },
    {
     "t": "key",
     "x": "追蹤輸出＝抄初值 → 一行一行更新 → 畫表 → 注意結構種類與邊界。不用聰明，只要不放棄追蹤。"
    }
   ]
  },
  {
   "id": "exam-2",
   "num": "9",
   "tag": "題型 B2",
   "title": "題型破解（二）：錯在哪一行、要改成哪一行",
   "blocks": [
    {
     "t": "p",
     "x": "第二種句型是<b>「這段程式的錯誤在哪一行？」</b>或<b>「要改成哪一行才會正確？」</b>。它考的其實是「你知不知道每個語法的規則」。下面把歷年出現過的錯誤一次列完。"
    },
    {
     "t": "h3",
     "x": "先把三種「錯」分清楚"
    },
    {
     "t": "table",
     "head": [
      "種類",
      "什麼時候發現",
      "例子",
      "題目問法"
     ],
     "rows": [
      [
       "<b>編譯錯誤</b>",
       "按執行前就擋下來",
       "<code>if (num = 10)</code>、少分號、型別不合",
       "「無法編譯」"
      ],
      [
       "<b>執行錯誤</b>（例外）",
       "跑到那一行才當掉",
       "<code>a[5]</code> 越界、<code>n % 0</code>、Convert 失敗",
       "「執行時發生例外」"
      ],
      [
       "<b>邏輯錯誤</b>",
       "可以跑，但答案錯",
       "判斷順序反了、<code>!=</code> 寫成 <code>==</code>",
       "「結果不正確」"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "tip",
     "x": "<b>看到選項在問「哪一種錯誤」時</b>：<br>① 語法／型別／括號／分號 → 編譯錯誤。<br>② 除以零、陣列越界、轉型失敗 → 執行錯誤。<br>③ 程式跑得動但數字不對 → 邏輯錯誤。"
    },
    {
     "t": "h3",
     "x": "十大錯誤對照表（考前只看這張）"
    },
    {
     "t": "table",
     "head": [
      "#",
      "錯誤寫法",
      "錯誤訊息／症狀",
      "正確寫法"
     ],
     "rows": [
      [
       "1",
       "<code>if (num = 10)</code>",
       "CS0029 無法將 int 轉為 bool（編譯）",
       "<code>if (num == 10)</code>"
      ],
      [
       "2",
       "<code>if (x &gt; 0);</code>",
       "多一個分號 → 空敘述，if 什麼都沒控制",
       "刪掉分號"
      ],
      [
       "3",
       "if 下兩行卻沒有 { }",
       "只有第一行受控制，第二行永遠執行",
       "加大括號"
      ],
      [
       "4",
       "<code>for (int i = 0; i &lt;= A.Length; i++)</code>",
       "IndexOutOfRangeException（執行）",
       "<code>i &lt; A.Length</code>"
      ],
      [
       "5",
       "<code>n % i</code> 且 <code>i = 0</code>",
       "DivideByZeroException（執行）",
       "i 從 1 開始"
      ],
      [
       "6",
       "<code>int avg = sum / n;</code>",
       "小數被截掉（邏輯錯）",
       "<code>(double)sum / n</code>"
      ],
      [
       "7",
       "switch 的 case 少了 break",
       "貫穿：印出後面那格的內容",
       "每個 case 補 break"
      ],
      [
       "8",
       "有回傳型別卻沒有 return",
       "CS0161 不是所有路徑都傳回值（編譯）",
       "每條路徑都 return"
      ],
      [
       "9",
       "<code>textBox1.Text = 100;</code>",
       "CS0029 無法將 int 轉為 string（編譯）",
       "<code>100.ToString()</code>"
      ],
      [
       "10",
       "建構子寫了 void",
       "<code>void Student()</code> 變成普通方法，new 時不會執行",
       "刪掉 void"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "錯誤 1：= 與 =="
    },
    {
     "t": "code",
     "cap": "把指定當成比較",
     "lang": "csharp",
     "src": "// ✗ 錯誤\nint num = 10;\nif (num = 10) { MessageBox.Show(\"數值是10\"); }\n\n// ✓ 正確\nif (num == 10) { MessageBox.Show(\"數值是10\"); }"
    },
    {
     "t": "p",
     "x": "為什麼 C# 會擋？因為 <code>num = 10</code> 是「把 10 存進 num」，整個式子的值是 <b>int</b>；而 <code>if (...)</code> 只接受 <b>bool</b>。型別不合 → 編譯錯誤。（C／C++ 會把它當成 true，所以舊觀念要改掉。）"
    },
    {
     "t": "h3",
     "x": "錯誤 2 &amp; 3：分號與大括號"
    },
    {
     "t": "code",
     "cap": "空敘述與大括號",
     "lang": "csharp",
     "src": "// ✗ if 後面多一個分號\nif (x > 0);\n{\n    Console.WriteLine(\"正數\");   // 不管 x 是多少都會印\n}\n\n// ✗ 少了 { }，第二行不受控制\nif (money >= 100)\n    money -= 100;\n    MessageBox.Show(\"購買成功\");   // 永遠執行\n\n// ✓\nif (money >= 100)\n{\n    money -= 100;\n    MessageBox.Show(\"購買成功\");\n}"
    },
    {
     "t": "h3",
     "x": "錯誤 4 &amp; 5：越界與除以零"
    },
    {
     "t": "code",
     "cap": "兩個「執行期」錯誤",
     "lang": "csharp",
     "src": "int[] A = new int[5];          // 合法索引 0~4\nfor (int i = 0; i <= A.Length; i++)   // ✗ i = 5 時越界\n    Console.WriteLine(A[i]);\n\nfor (int i = 0; i < A.Length; i++)    // ✓\n    Console.WriteLine(A[i]);\n\nint n = 6;\nfor (int i = 0; i <= n; i++)          // ✗ i = 0 → 6 % 0\n    if (n % i == 0) Console.WriteLine(i);\n\nfor (int i = 1; i <= n; i++)          // ✓\n    if (n % i == 0) Console.WriteLine(i);"
    },
    {
     "t": "h3",
     "x": "錯誤 6：整數除法"
    },
    {
     "t": "code",
     "cap": "求平均要轉型",
     "lang": "csharp",
     "src": "int sum = 261, n = 3;\nint  a = sum / n;          // ✗ 87（小數被丟掉）\ndouble b = (double)sum / n; // ✓ 87.0\ndouble c = sum / 3.0;       // ✓ 87.0"
    },
    {
     "t": "h3",
     "x": "錯誤 7：switch 貫穿"
    },
    {
     "t": "code",
     "cap": "漏 break",
     "lang": "csharp",
     "src": "switch (x)\n{\n    case 1:\n        Console.WriteLine(\"一\");\n        // ✗ 少了 break → 會繼續印「二」\n    case 2:\n        Console.WriteLine(\"二\");\n        break;\n}\n\n// ✓ 每格都要 break（除非故意讓多格共用）\nswitch (x)\n{\n    case 1:\n        Console.WriteLine(\"一\");\n        break;\n    case 2:\n        Console.WriteLine(\"二\");\n        break;\n}"
    },
    {
     "t": "h3",
     "x": "錯誤 8：漏 return"
    },
    {
     "t": "code",
     "cap": "不是所有路徑都傳回值",
     "lang": "csharp",
     "src": "// ✗ 編譯錯誤 CS0161\nstatic int Sign(int x)\n{\n    if (x > 0) return 1;\n    else if (x < 0) return -1;\n    // x == 0 時沒有回傳 → 編譯器擋\n}\n\n// ✓ 補上最後一條路徑\nstatic int Sign(int x)\n{\n    if (x > 0) return 1;\n    if (x < 0) return -1;\n    return 0;\n}"
    },
    {
     "t": "h3",
     "x": "錯誤 9：型別不合"
    },
    {
     "t": "code",
     "cap": "Text 是字串",
     "lang": "csharp",
     "src": "// ✗ textBox.Text 只能放 string\ntextBox1.Text = 100;\ntextBox1.Text = total;\n\n// ✓ 先轉成字串\ntextBox1.Text = 100.ToString();\ntextBox1.Text = total.ToString();\n\n// ✗ 字串不能直接算數\nint x = textBox1.Text + 5;\n\n// ✓ 先轉成數字\nint x = Convert.ToInt32(textBox1.Text) + 5;"
    },
    {
     "t": "h3",
     "x": "答題技巧：改錯題怎麼寫才拿分"
    },
    {
     "t": "list",
     "items": [
      "題目問「錯在哪一行」→ 直接寫<b>行號</b>（或把那一行抄出來）。",
      "題目問「要改成哪一行」→ 寫<b>完整的新行</b>，不要只寫「把 = 改成 ==」（有時要連型別一起改）。",
      "題目問「為什麼」→ 用<b>規則</b>回答：「if 的條件必須是 bool，而 num = 10 的結果是 int」。",
      "不確定的時候，先問自己：這行如果編譯器看到，它會怎麼判斷型別？"
     ]
    },
    {
     "t": "key",
     "x": "改錯題＝辨認錯誤種類（編譯／執行／邏輯）→ 對照十大錯誤表 → 寫出完整正確的那一行。"
    }
   ]
  },
  {
   "id": "array-basic",
   "num": "10",
   "tag": "陣列",
   "title": "陣列基礎：宣告、初始化、索引",
   "blocks": [
    {
     "t": "p",
     "x": "陣列是「同一種型別、連續排列的一堆格子」。每個格子有自己的<b>索引</b>，<b>C# 的索引從 0 開始</b>，所以 5 個元素的陣列，索引是 0、1、2、3、4，<b>沒有 5</b>。"
    },
    {
     "t": "code",
     "cap": "四種宣告寫法（考試常考哪一種合法、哪一種會編譯錯誤）",
     "lang": "csharp",
     "src": "int[] a = { 1, 2, 3, 4, 5 };          // ① 宣告同時給值\nint[] b = new int[5];                  // ② 只有大小，全部預設 0\nint[] c = new int[5] { 1, 2, 3, 4, 5 }; // ③ 大小 + 值（數量要一致）\nint[] d = new int[] { 1, 2, 3, 4, 5 };  // ④ 由值推算大小\n\n// 錯誤示範（考試很愛考）\n// int e[] = new int[5];        // ✗ C# 不寫在這裡\n// int[] f = new int[];         // ✗ 沒有大小也沒有值"
    },
    {
     "t": "table",
     "head": [
      "寫法",
      "元素個數",
      "內容"
     ],
     "rows": [
      [
       "new int[5]",
       "5",
       "a[0]…a[4] 全部是 0"
      ],
      [
       "{ 1, 2, 3 }",
       "3",
       "索引 0、1、2"
      ],
      [
       "new string[3]",
       "3",
       "全部是 null"
      ],
      [
       "new bool[2]",
       "2",
       "全部是 false"
      ]
     ]
    },
    {
     "t": "p",
     "x": "<b>陣列是參考型別</b>：變數裡存的是「指向那一排格子的位置」，所以 <code>int[] b = a;</code> 之後，a 和 b 是<b>同一份資料</b>，改 b 等於改 a。這點和期中的 int 變數（實值型別）完全不同，是必考陷阱。"
    },
    {
     "t": "code",
     "cap": "參考型別的證據",
     "lang": "csharp",
     "src": "int[] a = { 1, 2, 3 };\nint[] b = a;        // b 和 a 指向同一份資料\nb[0] = 99;\nMessageBox.Show(a[0].ToString());   // 顯示 99，不是 1\n\nint x = 5, y = x;   // 實值型別是複製一份\ny = 7;              // x 仍然是 5"
    },
    {
     "t": "table",
     "head": [
      "常數／屬性",
      "意思",
      "例子"
     ],
     "rows": [
      [
       "a.Length",
       "元素<b>個數</b>（不是最大索引）",
       "長度 5 → 最大索引 4"
      ],
      [
       "a[a.Length - 1]",
       "最後一個元素",
       "最常用的寫法"
      ],
      [
       "Array.IndexOf(a, v)",
       "找 v 在第幾個位置，找不到回傳 -1",
       "找不到時<b>不是 0</b>"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>三個必考錯誤</b><br>① <code>a[5]</code> 用在 5 個元素的陣列 → <b>IndexOutOfRangeException（執行錯誤）</b>，不是編譯錯誤。<br>② <code>a.Length</code> 是 5，但迴圈寫 <code>i &lt;= a.Length</code> 就會越界，正確是 <code>i &lt; a.Length</code>。<br>③ 陣列一旦宣告大小就<b>不能改</b>，要動態長度得用 List。"
    },
    {
     "t": "widget",
     "kind": "array1d"
    },
    {
     "t": "key",
     "x": "索引 0 起、Length 是元素數、陣列是參考型別、越界是執行期錯誤。"
    }
   ]
  },
  {
   "id": "array-walk",
   "num": "11",
   "tag": "陣列",
   "title": "走訪陣列：for 與 foreach",
   "blocks": [
    {
     "t": "p",
     "x": "走訪＝把每個元素拿出來處理一次。有兩種寫法，考題最愛問「這兩個差在哪」。"
    },
    {
     "t": "code",
     "cap": "同一個陣列的兩種走訪",
     "lang": "csharp",
     "src": "int[] A = { 1, 2, 3, 4, 5 };\n\n// ① for：拿得到索引，可以讀也可以改\nfor (int i = 0; i < A.Length; i++)\n{\n    textBox1.Text += A[i] + \"\\r\\n\";\n    A[i] = A[i] * 2;              // 可以改元素\n}\n\n// ② foreach：只拿到值，拿不到索引，不能改元素\nforeach (int n in A)\n{\n    textBox1.Text += n + \"\\r\\n\";\n    // n = n * 2;   // ✗ 編譯錯誤：foreach 變數是唯讀\n}"
    },
    {
     "t": "table",
     "head": [
      "比較",
      "for",
      "foreach"
     ],
     "rows": [
      [
       "拿得到索引嗎",
       "可以（i）",
       "不行"
      ],
      [
       "能修改元素嗎",
       "可以 A[i] = …",
       "不行（唯讀）"
      ],
      [
       "適合",
       "需要位置、要反轉、要跟別的元素比較",
       "單純把每個值讀出來"
      ],
      [
       "起始條件",
       "自己寫 i = 0; i &lt; A.Length",
       "自動跑完所有元素"
      ]
     ]
    },
    {
     "t": "code",
     "cap": "考型：這段的輸出是什麼？",
     "lang": "csharp",
     "src": "int[] A = { 3, 1, 4, 1, 5 };\nint sum = 0;\nforeach (int v in A)\n{\n    if (v % 2 == 1) sum += v;\n}\ntextBox1.Text = sum.ToString();    // 3+1+1+5 = 10"
    },
    {
     "t": "callout",
     "kind": "tip",
     "x": "<b>判斷技巧</b>：看到 <code>foreach</code> 先問「有沒有用到索引」。如果有（例如 <code>A[i+1]</code>、<code>A[A.Length-1-i]</code>），就只能用 <code>for</code>。"
    },
    {
     "t": "widget",
     "kind": "loopwalk"
    },
    {
     "t": "key",
     "x": "foreach 唯讀、無索引；要改值或要位置就用 for。"
    }
   ]
  },
  {
   "id": "array-patterns",
   "num": "12",
   "tag": "陣列",
   "title": "一維陣列六大題型（考題最多從這裡出）",
   "blocks": [
    {
     "t": "p",
     "x": "選擇題幾乎都是這六種的變形。每一種都背「起手式」，考場上直接套。"
    },
    {
     "t": "h3",
     "x": "① 加總與平均"
    },
    {
     "t": "code",
     "lang": "csharp",
     "src": "int sum = 0;\nfor (int i = 0; i < A.Length; i++) sum += A[i];\ndouble avg = (double)sum / A.Length;   // 注意：不轉型會整數除法"
    },
    {
     "t": "h3",
     "x": "② 最大值／最小值（起手式是「先假設第一個最大」）"
    },
    {
     "t": "code",
     "lang": "csharp",
     "src": "int max = A[0];\nfor (int i = 1; i < A.Length; i++)     // 從 1 開始，因為 A[0] 已經是候選\n{\n    if (A[i] > max) max = A[i];\n}"
    },
    {
     "t": "h3",
     "x": "③ 計數（有幾個及格、幾個偶數）"
    },
    {
     "t": "code",
     "lang": "csharp",
     "src": "int count = 0;\nforeach (int s in A)\n{\n    if (s >= 60) count++;\n}"
    },
    {
     "t": "h3",
     "x": "④ 找值（找到就 break，或記位置）"
    },
    {
     "t": "code",
     "lang": "csharp",
     "src": "int pos = -1;\nfor (int i = 0; i < A.Length; i++)\n{\n    if (A[i] == target) { pos = i; break; }\n}\n// pos == -1 代表找不到（不要用 0 當「找不到」）"
    },
    {
     "t": "h3",
     "x": "⑤ 反轉（頭尾交換，跑到一半就停）"
    },
    {
     "t": "code",
     "lang": "csharp",
     "src": "for (int i = 0; i < A.Length / 2; i++)\n{\n    int t = A[i];\n    A[i] = A[A.Length - 1 - i];\n    A[A.Length - 1 - i] = t;\n}"
    },
    {
     "t": "h3",
     "x": "⑥ 費氏數列（前兩項相加）"
    },
    {
     "t": "code",
     "lang": "csharp",
     "src": "int[] f = new int[10];\nf[0] = 0; f[1] = 1;\nfor (int i = 2; i < f.Length; i++)\n    f[i] = f[i - 1] + f[i - 2];\n// 0,1,1,2,3,5,8,13,21,34"
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>最高頻錯誤</b>：求平均忘了轉型。A 是 <code>int[]</code> 時，<code>sum / A.Length</code> 會做<b>整數除法</b>（17/5 = 3，不是 3.4）。寫成 <code>(double)sum / A.Length</code> 才會得到 3.4。"
    },
    {
     "t": "trace",
     "cap": "追蹤示範：A = {3, 1, 4, 1, 5}，求 max",
     "cols": [
      "i",
      "A[i]",
      "max（判斷後）"
     ],
     "rows": [
      [
       "起始",
       "—",
       "3（= A[0]）"
      ],
      [
       "1",
       "1",
       "3（1 > 3？否）"
      ],
      [
       "2",
       "4",
       "4（4 > 3？是）"
      ],
      [
       "3",
       "1",
       "4（1 > 4？否）"
      ],
      [
       "4",
       "5",
       "5（5 > 4？是）"
      ]
     ]
    },
    {
     "t": "widget",
     "kind": "minimax"
    },
    {
     "t": "key",
     "x": "六大題型的起手式背熟，題目再怎麼變都是這六個的組合。"
    }
   ]
  },
  {
   "id": "array-2d",
   "num": "13",
   "tag": "陣列",
   "title": "二維陣列：先列後行",
   "blocks": [
    {
     "t": "p",
     "x": "二維陣列像表格：有<b>列（row）</b>和<b>行（column）</b>。存取寫 <code>A[列, 行]</code>，而且一樣<b>從 0 開始</b>。考試最愛考的兩件事：<b>維度順序</b>和 <b>Length vs GetLength</b>。"
    },
    {
     "t": "code",
     "cap": "宣告與存取",
     "lang": "csharp",
     "src": "int[,] A = new int[3, 4];        // 3 列 4 行，共 12 個元素\nint[,] B = { { 1, 2, 3 },\n             { 4, 5, 6 } };      // 2 列 3 行\nB[0, 2];    // 1\nB[1, 0];    // 4\nB[1, 2];    // 6\n\nA.GetLength(0);   // 3 → 列數\nA.GetLength(1);   // 4 → 行數\nA.Length;         // 12 → 全部元素數（列×行）\nA.Rank;           // 2 → 維度數"
    },
    {
     "t": "code",
     "cap": "雙層迴圈走訪（外層列、內層行）",
     "lang": "csharp",
     "src": "for (int i = 0; i < B.GetLength(0); i++)      // 列\n{\n    for (int j = 0; j < B.GetLength(1); j++)  // 行\n    {\n        textBox1.Text += B[i, j] + \" \";\n    }\n    textBox1.Text += \"\\r\\n\";                  // 每一列印完換行\n}"
    },
    {
     "t": "table",
     "head": [
      "寫法",
      "對 3×4 的二維陣列",
      "常見誤解"
     ],
     "rows": [
      [
       "A.Length",
       "12",
       "常被誤認成列數"
      ],
      [
       "A.GetLength(0)",
       "3",
       "列數"
      ],
      [
       "A.GetLength(1)",
       "4",
       "行數"
      ],
      [
       "A.GetLength(2)",
       "執行錯誤",
       "沒有第 3 個維度"
      ],
      [
       "foreach (int v in A)",
       "跑 12 次",
       "順序是列優先（左到右、上到下）"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>最常見的錯</b>：把 <code>A.Length</code> 當成列數寫進外層迴圈 → 迴圈多跑 3 倍且越界。外層一律用 <code>GetLength(0)</code>，內層用 <code>GetLength(1)</code>。<b>另外 <code>int[,]</code> 和 <code>int[][]</code> 是不同東西</b>：前者是真二維，後者是「陣列的陣列」（不規則陣列）。"
    },
    {
     "t": "widget",
     "kind": "array2d"
    },
    {
     "t": "key",
     "x": "[列, 行] 先列後行；Length 是總數；列數 GetLength(0)、行數 GetLength(1)。"
    }
   ]
  },
  {
   "id": "array-jagged",
   "num": "14",
   "tag": "陣列",
   "title": "不規則陣列（jagged array）",
   "blocks": [
    {
     "t": "p",
     "x": "<code>int[][]</code> 是「每個元素本身又是一個陣列」，所以每一列長度可以不同。宣告要用 <b>兩個 new</b>。"
    },
    {
     "t": "code",
     "lang": "csharp",
     "src": "int[][] J = new int[3][];      // 3 列，但每列還沒配置\nJ[0] = new int[2];             // 第 0 列放 2 個\nJ[1] = new int[4];\nJ[2] = new int[3];\nJ[1][2] = 99;                  // 第 1 列的第 2 個\n\n// 直接給值\nint[][] K = { new int[] { 1, 2 },\n              new int[] { 3, 4, 5 } };\n\n// 走訪：外層用 Length、內層用該列的 Length\nfor (int i = 0; i < K.Length; i++)\n    for (int j = 0; j < K[i].Length; j++)\n        textBox1.Text += K[i][j] + \" \"; "
    },
    {
     "t": "table",
     "head": [
      "寫法",
      "意思",
      "能不能每列不同長"
     ],
     "rows": [
      [
       "int[,] A",
       "真正的二維陣列（矩形）",
       "不行，固定 列×行"
      ],
      [
       "int[][] A",
       "陣列的陣列（jagged）",
       "可以"
      ],
      [
       "A[i, j]",
       "二維陣列的存取",
       "—"
      ],
      [
       "A[i][j]",
       "jagged 的存取",
       "—"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<code>int[][] J = new int[3][4];</code> 是<b>錯的</b>（編譯錯誤）。jagged 只能先給列數，每列再用 <code>new int[n]</code> 配。"
    },
    {
     "t": "key",
     "x": "int[,] 是矩形；int[][] 是陣列的陣列，內層長度各自不同。"
    }
   ]
  },
  {
   "id": "matrix",
   "num": "15",
   "tag": "應用",
   "title": "矩陣運算：相加、轉置、乘法（作業 7）",
   "blocks": [
    {
     "t": "p",
     "x": "作業 7 考的是<b>矩陣乘法</b>。它比相加難，因為有三層迴圈和一個「乘再加」的累加規則。矩陣乘法能不能做，只看一件事：<b>前一個的行數 = 後一個的列數</b>。"
    },
    {
     "t": "table",
     "head": [
      "運算",
      "條件",
      "結果大小"
     ],
     "rows": [
      [
       "相加 A + B",
       "兩矩陣大小完全相同",
       "同大小"
      ],
      [
       "轉置 Aᵗ",
       "無條件",
       "行、列互換（m×n → n×m）"
      ],
      [
       "相乘 A × B",
       "A 的行數 = B 的列數",
       "A 的列數 × B 的行數"
      ]
     ]
    },
    {
     "t": "code",
     "cap": "矩陣相加",
     "lang": "csharp",
     "src": "int[,] C = new int[2, 3];\nfor (int i = 0; i < 2; i++)\n    for (int j = 0; j < 3; j++)\n        C[i, j] = A[i, j] + B[i, j];"
    },
    {
     "t": "code",
     "cap": "轉置",
     "lang": "csharp",
     "src": "int[,] T = new int[3, 2];        // 注意行列互換\nfor (int i = 0; i < 2; i++)\n    for (int j = 0; j < 3; j++)\n        T[j, i] = A[i, j];"
    },
    {
     "t": "code",
     "cap": "矩陣乘法（三層迴圈，第三層是「乘再加」）",
     "lang": "csharp",
     "src": "// A 是 m×n，B 是 n×p，結果 C 是 m×p\nint[,] C = new int[m, p];\nfor (int i = 0; i < m; i++)          // C 的列\n{\n    for (int j = 0; j < p; j++)      // C 的行\n    {\n        int sum = 0;                  // 每算一格都要歸零\n        for (int k = 0; k < n; k++)   // 共同維度\n        {\n            sum += A[i, k] * B[k, j];\n        }\n        C[i, j] = sum;\n    }\n}"
    },
    {
     "t": "trace",
     "cap": "手算示範：A(2×2) × B(2×3) 的第一格與第二格",
     "cols": [
      "要算的格子",
      "展開式",
      "結果"
     ],
     "rows": [
      [
       "C[0,0]",
       "A[0,0]*B[0,0] + A[0,1]*B[1,0] = 1*7 + 2*9",
       "25"
      ],
      [
       "C[0,1]",
       "A[0,0]*B[0,1] + A[0,1]*B[1,1] = 1*8 + 2*10",
       "28"
      ],
      [
       "C[0,2]",
       "A[0,0]*B[0,2] + A[0,1]*B[1,2] = 1*9 + 2*11",
       "31"
      ],
      [
       "C[1,0]",
       "A[1,0]*B[0,0] + A[1,1]*B[1,0] = 3*7 + 4*9",
       "57"
      ]
     ]
    },
    {
     "t": "p",
     "x": "<b>口訣</b>：C 的第 (i, j) 格 = 「A 的第 i 列」和「B 的第 j 行」對應相乘後加總。所以 A 的第 i 列要橫著走（k 變動），B 的第 j 行要豎著走（k 變動）。"
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>三個必錯點</b><br>① 迴圈順序寫成 <code>C[i,j] += A[i,j]*B[i,j]</code> → 那是「元素相乘」不是矩陣乘法。<br>② <code>sum</code> 宣告在最外層 → 上一格的結果會累加進來，答案愈來愈大。<br>③ 維度放錯：<code>new int[p, m]</code> 或內層跑 <code>p</code> 次 → 越界或答案錯位。"
    },
    {
     "t": "widget",
     "kind": "matrixmul"
    },
    {
     "t": "key",
     "x": "相乘條件 A行=B列；結果 m×p；第三層迴圈做「乘再加」，sum 要歸零。"
    }
   ]
  },
  {
   "id": "random",
   "num": "16",
   "tag": "應用",
   "title": "亂數與不重複抽籤（作業 6 樂透）",
   "blocks": [
    {
     "t": "p",
     "x": "樂透的重點不是 Random，而是<b>「怎麼確認沒重複」</b>。三種寫法都要會，考題會直接問「這段會不會抽到重複的號碼」。"
    },
    {
     "t": "code",
     "cap": "Random 基本用法",
     "lang": "csharp",
     "src": "Random rnd = new Random();       // 放在迴圈外，只建一次\nint n = rnd.Next(1, 50);         // 1 ≤ n < 50 → 1~49\nint m = rnd.Next(49) + 1;        // 0~48 加 1 → 1~49\n// rnd.Next(1, 50) 的 50 取不到，這是必考點"
    },
    {
     "t": "code",
     "cap": "寫法 A：抽到重複就重抽（while 檢查）",
     "lang": "csharp",
     "src": "int[] lotto = new int[6];\nRandom rnd = new Random();\nfor (int i = 0; i < 6; i++)\n{\n    int n;\n    bool dup;\n    do\n    {\n        n = rnd.Next(1, 50);\n        dup = false;\n        for (int j = 0; j < i; j++)        // 只跟已抽過的比\n            if (lotto[j] == n) { dup = true; break; }\n    } while (dup);\n    lotto[i] = n;\n}"
    },
    {
     "t": "code",
     "cap": "寫法 B：洗牌法（1~49 洗牌後取前 6 個）",
     "lang": "csharp",
     "src": "int[] pool = new int[49];\nfor (int i = 0; i < pool.Length; i++) pool[i] = i + 1;\n\nRandom rnd = new Random();\nfor (int i = pool.Length - 1; i > 0; i--)   // Fisher–Yates 洗牌\n{\n    int k = rnd.Next(0, i + 1);\n    int t = pool[i]; pool[i] = pool[k]; pool[k] = t;\n}\n// 取 pool[0] ~ pool[5]，保證不重複"
    },
    {
     "t": "table",
     "head": [
      "寫法",
      "優點",
      "考題常見問法"
     ],
     "rows": [
      [
       "A 重抽法",
       "直覺、程式短",
       "「最多會抽幾次？」「少了 dup 檢查會怎樣？」"
      ],
      [
       "B 洗牌法",
       "效率穩定、保證不重複",
       "「為什麼要從陣列尾端往前做？」"
      ],
      [
       "C 標記法（用 bool[50]）",
       "最快的檢查",
       "「用哪個陣列記錄號碼抽過沒？」"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>陷阱</b>：<code>Random rnd = new Random();</code> 寫在迴圈<b>裡面</b>，會因為時間種子相同而一直抽到同一個數字（看起來像「壞掉」）。此外 <code>rnd.Next(1, 50)</code> 的<b>上限取不到</b>，要抽到 49 就得寫 50。"
    },
    {
     "t": "widget",
     "kind": "lotto"
    },
    {
     "t": "key",
     "x": "Next 上限取不到；Random 建一次就好；不重複用「重抽檢查」或「洗牌」。"
    }
   ]
  },
  {
   "id": "sort",
   "num": "17",
   "tag": "演算法",
   "title": "排序三兄弟：氣泡、選擇、插入",
   "blocks": [
    {
     "t": "p",
     "x": "三種排序都是雙層迴圈，差別在<b>「每次拿誰跟誰比」</b>。選擇題考法：給一段程式問執行完的結果、問交換幾次、問迴圈跑幾次、問哪一行拿掉會壞掉。"
    },
    {
     "t": "code",
     "cap": "氣泡排序：相鄰兩兩比較，大的往後推",
     "lang": "csharp",
     "src": "void bubble_sort(int[] s, int len)\n{\n    int i, j, temp;\n    for (i = 0; i < len - 1; i++)              // 跑 len-1 輪\n        for (j = 0; j < len - 1 - i; j++)      // 每輪少比一個\n            if (s[j] > s[j + 1])               // 左邊比右邊大就交換\n            {\n                temp = s[j]; s[j] = s[j + 1]; s[j + 1] = temp;\n            }\n}"
    },
    {
     "t": "code",
     "cap": "選擇排序：每輪找最小值，換到前面",
     "lang": "csharp",
     "src": "void selection_sort(int[] a, int len)\n{\n    int i, j, temp;\n    for (i = 0; i < len - 1; i++)\n    {\n        int min = i;                            // 先假設自己在最小\n        for (j = i + 1; j < len; j++)\n            if (a[j] < a[min]) min = j;         // 找到更小的就記位置\n        if (min != i)                           // 真正需要才交換\n        {\n            temp = a[min]; a[min] = a[i]; a[i] = temp;\n        }\n    }\n}"
    },
    {
     "t": "code",
     "cap": "插入排序：像整理撲克牌",
     "lang": "csharp",
     "src": "void insertion_sort(int[] a, int len)\n{\n    for (int i = 1; i < len; i++)\n    {\n        int key = a[i];            // 抽出來的那張牌\n        int j = i - 1;\n        while (j >= 0 && a[j] > key)   // 比 key 大的往後搬\n        {\n            a[j + 1] = a[j];\n            j--;\n        }\n        a[j + 1] = key;            // 插進空位\n    }\n}"
    },
    {
     "t": "trace",
     "cap": "氣泡排序追蹤：{5, 3, 8, 1} 第一輪",
     "cols": [
      "j",
      "比較",
      "交換後陣列"
     ],
     "rows": [
      [
       "0",
       "5 > 3 → 是",
       "{3, 5, 8, 1}"
      ],
      [
       "1",
       "5 > 8 → 否",
       "{3, 5, 8, 1}"
      ],
      [
       "2",
       "8 > 1 → 是",
       "{3, 5, 1, 8}"
      ]
     ]
    },
    {
     "t": "table",
     "head": [
      "比較項目",
      "氣泡",
      "選擇",
      "插入"
     ],
     "rows": [
      [
       "每輪在做什麼",
       "相鄰比較、大的往後",
       "找最小值換到前面",
       "抓一個往前插"
      ],
      [
       "交換次數",
       "最多（可能每步都換）",
       "最少（每輪最多 1 次）",
       "靠搬移，不靠交換"
      ],
      [
       "最快情況",
       "已排序仍跑滿",
       "已排序仍跑滿",
       "已排序只需 n-1 次比較"
      ],
      [
       "內層起始",
       "j = 0",
       "j = i + 1",
       "j = i - 1（往前）"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>必考細節</b>：交換三個步驟一定要用暫存變數 <code>temp</code>；直接寫 <code>s[j] = s[j+1]; s[j+1] = s[j];</code> 會讓兩個值變成一樣。另外氣泡內層的 <code>len - 1 - i</code> 拿掉 <code>- i</code> 仍然排得出來，只是多做白工（考題常問「效率差在哪」）。"
    },
    {
     "t": "widget",
     "kind": "sort"
    },
    {
     "t": "key",
     "x": "交換要 temp；氣泡相鄰、選擇找最小、插入往前搬。"
    }
   ]
  },
  {
   "id": "func",
   "num": "18",
   "tag": "函式",
   "title": "函式：定義、呼叫、回傳",
   "blocks": [
    {
     "t": "p",
     "x": "函式（方法）＝把一段程式包起來取個名字，需要時呼叫。按鈕事件 <code>button1_Click</code> 本身就是一個函式。考試考「回傳值型別對不對」「參數怎麼傳」「呼叫後變數有沒有變」。"
    },
    {
     "t": "code",
     "cap": "有回傳值 vs 無回傳值",
     "lang": "csharp",
     "src": "// 有回傳值：宣告的型別不是 void，一定要 return\ndouble computeArea(double x, double y)\n{\n    double area = x * y;\n    return area;\n}\n\n// 無回傳值：void，不寫 return（或只寫 return;）\nvoid hello(string name)\n{\n    MessageBox.Show(\"Hello,\" + name);\n}\n\n// 呼叫\ndouble result = computeArea(3, 4);   // result = 12\nhello(\"Mary\");"
    },
    {
     "t": "table",
     "head": [
      "名詞",
      "意思",
      "例子"
     ],
     "rows": [
      [
       "參數 Parameter",
       "定義函式時宣告的變數",
       "<code>(double x, double y)</code> 裡的 x、y"
      ],
      [
       "引數 Argument",
       "呼叫時實際傳進去的值",
       "<code>computeArea(3, 4)</code> 的 3、4"
      ],
      [
       "回傳值",
       "return 送回來的結果",
       "<code>result = 12</code>"
      ],
      [
       "void",
       "不回傳任何值",
       "只能寫 <code>return;</code>"
      ]
     ]
    },
    {
     "t": "code",
     "cap": "考型：哪一行編譯錯誤？",
     "lang": "csharp",
     "src": "int add(int a, int b)\n{\n    int c = a + b;\n    // 少了 return c;   → 編譯錯誤 CS0161：「不是所有路徑都會傳回值」\n}\n\nvoid show(int n)\n{\n    return n;          // ✗ void 不能回傳值\n}"
    },
    {
     "t": "callout",
     "kind": "tip",
     "x": "<b>函式不能寫在另一個函式裡面</b>。所有自訂函式都要跟 <code>button1_Click</code> 同層（都在 class 內）。考題常故意把 <code>int isPrime(int n)</code> 縮排寫進按鈕事件裡，問「為什麼錯」。"
    },
    {
     "t": "key",
     "x": "有回傳就要 return；void 不能回傳值；函式不可巢狀定義。"
    }
   ]
  },
  {
   "id": "byvalue",
   "num": "19",
   "tag": "函式",
   "title": "傳值 vs 傳址（ref／out）— 最常考的一題",
   "blocks": [
    {
     "t": "p",
     "x": "這幾乎每次段考都會出一題：「呼叫這個函式後，a 印出來是多少？」記住一句話：<b>沒加 ref 就是複製一份，加 ref 就是共用同一個抽屜。</b>"
    },
    {
     "t": "code",
     "cap": "傳值：改的是副本",
     "lang": "csharp",
     "src": "int a = 10;\nincreaseByVal(a);\nMessageBox.Show(\"a=\" + a);        // 顯示 a=10（沒有變！）\n\nvoid increaseByVal(int x)\n{\n    x = x + 1;                    // 只改到副本\n}"
    },
    {
     "t": "code",
     "cap": "傳址 ref：宣告與呼叫都要寫 ref",
     "lang": "csharp",
     "src": "int a = 10;\nincreaseByRef(ref a);\nMessageBox.Show(\"a=\" + a);        // 顯示 a=11\n\nvoid increaseByRef(ref int x)\n{\n    x = x + 1;                    // 改的是原本那個變數\n}"
    },
    {
     "t": "code",
     "cap": "經典題：交換兩數",
     "lang": "csharp",
     "src": "int a = 10, b = 20;\nswapByVal(a, b);      // 失敗：a=10, b=20\nswapByRef(ref a, ref b);   // 成功：a=20, b=10\n\nvoid swapByVal(int x, int y)\n{\n    int t = x; x = y; y = t;   // 只交換副本\n}\nvoid swapByRef(ref int x, ref int y)\n{\n    int t = x; x = y; y = t;   // 交換本尊\n}"
    },
    {
     "t": "table",
     "head": [
      "",
      "傳值（預設）",
      "ref",
      "out"
     ],
     "rows": [
      [
       "加在哪裡",
       "不用加",
       "宣告＋呼叫都要 ref",
       "宣告＋呼叫都要 out"
      ],
      [
       "傳進去的是",
       "值的複本",
       "變數的位址",
       "變數的位址"
      ],
      [
       "函式內可先讀嗎",
       "可以",
       "可以（呼叫前必須先給值）",
       "<b>不行</b>（視為未指定）"
      ],
      [
       "會改變外部變數嗎",
       "不會",
       "會",
       "會"
      ],
      [
       "典型用途",
       "一般參數",
       "交換、遞增",
       "回傳多個結果（如 TryParse）"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>陣列是參考型別，不用 ref 也會被改！</b>  <code>void f(int[] a){ a[0] = 9; }</code> 呼叫後外面那個陣列的第 0 個元素真的變成 9，因為傳進去的是同一份資料的位址。「傳值/傳址」的差異只對<b>實值型別</b>（int、double、bool…）才看得出來。"
    },
    {
     "t": "widget",
     "kind": "refdemo"
    },
    {
     "t": "key",
     "x": "沒 ref＝副本（改不到外面）；ref 兩邊都要寫；陣列本來就是參考，不用 ref 也會變。"
    }
   ]
  },
  {
   "id": "class",
   "num": "20",
   "tag": "物件",
   "title": "類別、欄位、屬性與 static",
   "blocks": [
    {
     "t": "p",
     "x": "這一章考名詞的機率比考程式高：<b>欄位 vs 屬性、public vs private、static vs 實例</b>。看懂下面這個類別，題目都答得出來。"
    },
    {
     "t": "code",
     "cap": "一個標準的類別",
     "lang": "csharp",
     "src": "public class Student\n{\n    private string _name;        // 欄位（field）：真正存資料的地方\n    public int Score;            // public 欄位，外部可直接改\n\n    public string Name           // 屬性（property）：外面看起來像變數\n    {\n        get { return _name; }    // 讀取時執行\n        set { _name = value; }   // 指定時執行（value 是關鍵字）\n    }\n\n    public Student(string name)  // 建構子：名稱與類別相同、沒有回傳型別\n    {\n        _name = name;\n    }\n\n    public string Show()         // 方法\n    {\n        return \"姓名：\" + _name;\n    }\n}"
    },
    {
     "t": "code",
     "cap": "使用類別",
     "lang": "csharp",
     "src": "Student s = new Student(\"Mary\");   // new 會呼叫建構子\ns.Name = \"Fiona\";                  // 走 set\nMessageBox.Show(s.Name);           // 走 get → Fiona\nMessageBox.Show(s.Show());         // 呼叫方法"
    },
    {
     "t": "table",
     "head": [
      "比較",
      "static（靜態）",
      "實例（instance）"
     ],
     "rows": [
      [
       "怎麼存取",
       "用<b>類別名</b>：My.x",
       "要 new 物件：m.y"
      ],
      [
       "需要物件嗎",
       "不需要",
       "需要"
      ],
      [
       "共用嗎",
       "<b>所有物件共用一份</b>",
       "每個物件各有一份"
      ],
      [
       "例子",
       "public static int count;",
       "public int score;"
      ]
     ]
    },
    {
     "t": "table",
     "head": [
      "存取層級",
      "誰可以用",
      "預設值"
     ],
     "rows": [
      [
       "public",
       "任何地方",
       "—"
      ],
      [
       "protected",
       "自己與衍生類別",
       "—"
      ],
      [
       "private",
       "只有類別內部",
       "<b>類別成員預設 private</b>"
      ],
      [
       "（struct 成員）",
       "—",
       "<b>結構成員預設 public</b>"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>常考三題</b>：① 屬性的 <code>set</code> 裡用的關鍵字是 <code>value</code>（不是 name）；② 建構子<b>沒有回傳型別</b>，寫了 void 就不是建構子；③ 外部要讀 private 欄位，只能透過 public 屬性。"
    },
    {
     "t": "key",
     "x": "欄位存資料、屬性包 get/set、建構子同名無型別、static 用類別名存取。"
    }
   ]
  },
  {
   "id": "traps",
   "num": "21",
   "tag": "總複習",
   "title": "期末最容易被扣分的 12 個陷阱",
   "blocks": [
    {
     "t": "p",
     "x": "這些都是「看得懂但會寫錯」的地方，考前掃一遍。"
    },
    {
     "t": "list",
     "items": [
      "<b>索引從 0 開始</b>：5 個元素的陣列最大索引是 4。",
      "<b>越界是執行期錯誤</b>（Exception），不是編譯錯誤 —— 選項會拿這個混淆你。",
      "<b><code>A.Length</code> 是元素數</b>；二維要 <code>GetLength(0)</code>／<code>GetLength(1)</code>。",
      "<b><code>foreach</code> 的變數唯讀</b>，不能寫 <code>n = n * 2;</code>。",
      "<b>新陣列預設值</b>：int 是 0、bool 是 false、string／物件是 null。",
      "<b>陣列是參考型別</b>：<code>b = a</code> 之後改 b 等於改 a。",
      "<b>整數除法會截斷</b>：<code>sum / Length</code> 要得到小數得先 <code>(double)</code>。",
      "<b><code>Random.Next(a, b)</code> 取不到 b</b>；<code>new Random()</code> 不要放進迴圈。",
      "<b>矩陣乘法要三層迴圈</b>，<code>sum</code> 每算一格就歸零。",
      "<b>交換要暫存變數</b>，直接互相指定會兩個值都變一樣。",
      "<b>沒加 <code>ref</code> 改不到外部實值變數</b>；陣列則不用 ref 也會被改。",
      "<b><code>void</code> 不能 <code>return 值;</code></b>；非 void 的所有路徑都要 return。"
     ]
    },
    {
     "t": "callout",
     "kind": "tip",
     "x": "<b>考場 30 秒自檢</b>：看到迴圈先問「跑幾次、從幾到幾、有沒有 <=」；看到陣列先問「索引範圍、Length 還 GetLength」；看到函式先問「有沒有 ref、有沒有 return」。"
    },
    {
     "t": "p",
     "x": "讀完這裡，直接去「題庫」實戰。錯的題目會自動累積在「弱點」頁，考前只看那裡就好。"
    }
   ]
  },
  {
   "id": "sheet",
   "num": "22",
   "tag": "開書考",
   "title": "開書考速查（列印這一張帶進去）",
   "blocks": [
    {
     "t": "p",
     "x": "老師的規則是<b>開書考、只收紙本</b>。所以最有用的做法是：把下面這幾張表印出來，考前 10 分鐘再掃一遍，考試中卡住就翻。"
    },
    {
     "t": "callout",
     "kind": "tip",
     "x": "<b>怎麼印</b><br>這個資料夾裡有兩個檔案：<br>① <a href=\"考場速查_開書考用.pdf\" target=\"_blank\"><b>考場速查_開書考用.pdf</b></a> —— 4 頁 A4（雙面兩張），語法＋題型＋樣板程式碼＋錯誤表。<br>② <a href=\"考場速查_一頁A4.pdf\" target=\"_blank\"><b>考場速查_一頁A4.pdf</b></a> —— 只有 1 頁，最精簡版（真的只能帶一張時用）。<br>列印設定：A4、直式、邊界「最小」、關閉頁首頁尾、100%。"
    },
    {
     "t": "h3",
     "x": "① 語法速查"
    },
    {
     "t": "table",
     "head": [
      "要做什麼",
      "寫法",
      "備註"
     ],
     "rows": [
      [
       "宣告整數／小數",
       "<code>int n = 5;</code>　<code>double d = 1.5;</code>",
       "int 不能裝小數"
      ],
      [
       "讀輸入",
       "<code>Convert.ToInt32(textBox1.Text)</code>",
       "Text 是字串"
      ],
      [
       "顯示",
       "<code>textBox1.Text = x.ToString();</code>",
       "或 MessageBox.Show"
      ],
      [
       "字串插值",
       "<code>$\"{name} 得了 {score} 分\"</code>",
       "比 + 串接好讀"
      ],
      [
       "求平均",
       "<code>(double)sum / n</code>",
       "一定要轉型"
      ],
      [
       "取餘數",
       "<code>a % b</code>",
       "判斷整除用 == 0"
      ],
      [
       "隨機整數",
       "<code>r.Next(1, 50)</code>",
       "1~49，上限取不到"
      ],
      [
       "陣列長度",
       "<code>A.Length</code>",
       "最大索引是 Length-1"
      ],
      [
       "二維長度",
       "<code>A.GetLength(0)</code>／<code>(1)</code>",
       "列／行"
      ],
      [
       "建立二維",
       "<code>new int[3, 4]</code>",
       "3 列 4 行"
      ],
      [
       "不規則陣列",
       "<code>int[][] J = new int[3][];</code>",
       "再逐列 new"
      ],
      [
       "方法",
       "<code>static int Add(int a, int b) { return a+b; }</code>",
       ""
      ],
      [
       "傳參考",
       "<code>void F(ref int x)</code>　<code>void G(out int y)</code>",
       "呼叫也要寫 ref／out"
      ],
      [
       "類別屬性",
       "<code>public int Age { get; set; }</code>",
       "set 裡的新值叫 value"
      ],
      [
       "static 成員",
       "<code>Student.Count</code>",
       "用類別名，不用 new"
      ]
     ]
    },
    {
     "t": "h3",
     "x": "② 四個必背樣板"
    },
    {
     "t": "code",
     "cap": "考試時直接照抄、改變數名",
     "lang": "csharp",
     "src": "// 求平均\nint sum = 0;\nfor (int i = 0; i < A.Length; i++) sum += A[i];\ndouble avg = (double)sum / A.Length;\n\n// 找最大值\nint max = A[0];\nfor (int i = 1; i < A.Length; i++) if (A[i] > max) max = A[i];\n\n// 矩陣相乘（C = A × B）\nfor (int i = 0; i < n; i++)\n    for (int j = 0; j < p; j++) {\n        int s = 0;\n        for (int k = 0; k < m; k++) s += A[i, k] * B[k, j];\n        C[i, j] = s;\n    }\n\n// 不重複抽籤（重抽法）\nint[] pick = new int[6];\nfor (int i = 0; i < 6; i++) {\n    int v; bool dup;\n    do {\n        v = r.Next(1, 50); dup = false;\n        for (int j = 0; j < i; j++) if (pick[j] == v) dup = true;\n    } while (dup);\n    pick[i] = v;\n}"
    },
    {
     "t": "h3",
     "x": "③ 考場檢查清單"
    },
    {
     "t": "list",
     "items": [
      "index 從 0 開始；長度是 Length，最大索引是 Length-1。",
      "for 的條件是 <b>&lt;</b> 不是 <b>&lt;=</b>。",
      "求平均有沒有 (double)？",
      "sum／count 有沒有宣告在迴圈外面並歸零？",
      "if 的大括號有沒有包住該包的兩行？",
      "switch 每個 case 有沒有 break？",
      "有回傳值的方法每條路徑都有 return 嗎？",
      "Text 放進去的是不是 .ToString() 過的字串？"
     ]
    }
   ]
  }
 ],
 "quiz": [
  {
   "sec": "basic-1",
   "lvl": 1,
   "type": "choice",
   "q": "C# 的程式從哪裡開始執行？",
   "options": [
    "第一行",
    "<code>Main</code> 方法",
    "最後一行",
    "<code>class</code> 那一行"
   ],
   "answer": 1,
   "why": "程式進入點是 <code>static void Main()</code>，不管它寫在檔案的第幾行。",
   "code": null,
   "id": "q01"
  },
  {
   "sec": "basic-1",
   "lvl": 1,
   "type": "choice",
   "q": "在 Windows Forms 的按鈕事件裡，<code>textBox1.Text</code> 的型別是什麼？",
   "options": [
    "int",
    "double",
    "<code>string</code>",
    "bool"
   ],
   "answer": 2,
   "why": "Text 一律是字串。要算數必須先 <code>Convert.ToInt32()</code> 轉型，要把結果放回去要 <code>.ToString()</code>。",
   "code": null,
   "id": "q02"
  },
  {
   "sec": "basic-1",
   "lvl": 2,
   "type": "choice",
   "q": "下列哪一個<b>不是</b>編譯錯誤，而是執行時才會發生的錯誤？",
   "options": [
    "少寫分號",
    "大括號沒配對",
    "把字串放進 int 變數",
    "存取 <code>a[5]</code>（陣列只有 5 個元素）"
   ],
   "answer": 3,
   "why": "越界是<b>執行期</b>的 IndexOutOfRangeException，編譯器不會擋（因為它不知道執行時 i 是多少）。",
   "code": null,
   "id": "q03"
  },
  {
   "sec": "basic-2",
   "lvl": 1,
   "type": "choice",
   "q": "下列哪一行<b>無法編譯</b>？",
   "options": [
    "<code>int a = 5;</code>",
    "<code>double b = 5;</code>",
    "<code>int c = 3.5;</code>",
    "<code>double d = 3.5;</code>"
   ],
   "answer": 2,
   "why": "3.5 是 double，不能直接放進 int（會掉小數）。要寫 <code>(int)3.5</code>（得 3）或 <code>Convert.ToInt32(3.5)</code>（得 4）。",
   "code": null,
   "id": "q04"
  },
  {
   "sec": "basic-2",
   "lvl": 2,
   "type": "choice",
   "q": "<code>int x = (int)3.9;</code> 與 <code>int y = Convert.ToInt32(3.9);</code>，x 與 y 分別是多少？",
   "options": [
    "4 與 3",
    "3 與 4",
    "都 3",
    "都 4"
   ],
   "answer": 1,
   "why": "轉型 <code>(int)</code> 是<b>截掉</b>小數（3）；<code>Convert.ToInt32</code> 是<b>四捨五入</b>（4）。",
   "code": null,
   "id": "q05"
  },
  {
   "sec": "basic-2",
   "lvl": 1,
   "type": "choice",
   "q": "在方法裡宣告 <code>int total;</code> 卻沒給值就使用，會怎樣？",
   "options": [
    "total 自動是 0",
    "編譯錯誤（使用未指定的區域變數）",
    "執行時是 0",
    "執行時是 null"
   ],
   "answer": 1,
   "why": "區域變數沒有預設值，一定要先給值才能用（CS0165）。陣列元素與欄位才有預設值。",
   "code": null,
   "id": "q06"
  },
  {
   "sec": "basic-2",
   "lvl": 2,
   "type": "choice",
   "q": "<code>string s1 = \"abc\"; string s2 = s1; s2 = s2 + \"d\";</code> 之後 s1 是什麼？",
   "options": [
    "\"abcd\"",
    "\"abc\"",
    "\"d\"",
    "null"
   ],
   "answer": 1,
   "why": "字串是不可變的，<code>+</code> 會產生<b>新字串</b>再讓 s2 指過去，s1 不受影響。",
   "code": null,
   "id": "q07"
  },
  {
   "sec": "basic-3",
   "lvl": 1,
   "type": "choice",
   "q": "<code>int sum = 261; int avg = sum / 3;</code> 的 avg 是多少？",
   "options": [
    "87.0",
    "87",
    "88",
    "編譯錯誤"
   ],
   "answer": 1,
   "why": "兩個 int 相除是<b>整數除法</b>，小數被丟掉。要 <code>(double)sum / 3</code> 才是 87.0。",
   "code": null,
   "id": "q08"
  },
  {
   "sec": "basic-3",
   "lvl": 1,
   "type": "choice",
   "q": "<code>if (num = 10)</code> 會發生什麼事？",
   "options": [
    "條件永遠成立",
    "編譯錯誤：int 不能當 bool",
    "把 num 設成 10 並回傳 true",
    "執行時例外"
   ],
   "answer": 1,
   "why": "C# 的 if 只接受 bool。<code>num = 10</code> 的結果是 int，型別不合 → CS0029。要用 <code>==</code>。",
   "code": null,
   "id": "q09"
  },
  {
   "sec": "basic-3",
   "lvl": 2,
   "type": "choice",
   "q": "<code>int x = 5; Console.Write(x++);</code> 印出什麼？",
   "options": [
    "5",
    "6",
    "4",
    "編譯錯誤"
   ],
   "answer": 0,
   "why": "後置 ++ 是「先<b>用</b>再加」：先印 5，之後 x 才變 6。若是 <code>++x</code> 才會印 6。",
   "code": null,
   "id": "q10"
  },
  {
   "sec": "basic-3",
   "lvl": 2,
   "type": "choice",
   "q": "<code>10 / 0</code>（int）與 <code>10.0 / 0</code>（double）的差別？",
   "options": [
    "兩者都擲出例外",
    "前者擲出 DivideByZeroException，後者得到 Infinity",
    "前者得到 0，後者擲出例外",
    "兩者都得到 Infinity"
   ],
   "answer": 1,
   "why": "整數除以零會擲例外；浮點數除以零不會，會得到 Infinity（或 NaN）。這是「執行錯誤」的考點。",
   "code": null,
   "id": "q11"
  },
  {
   "sec": "basic-3",
   "lvl": 2,
   "type": "choice",
   "q": "<code>if (i &lt; n &amp;&amp; a[i] &gt; 0)</code> 為什麼這樣寫比較安全？",
   "options": [
    "&amp;&amp; 會自動排序",
    "因為短路求值：i &lt; n 不成立時，右邊不會執行",
    "因為 a[i] 會先算",
    "其實不安全"
   ],
   "answer": 1,
   "why": "A &amp;&amp; B 中 A 為 false 就<b>不執行 B</b>（短路），所以不會去存取越界的 a[i]。順序寫反就會越界。",
   "code": null,
   "id": "q12"
  },
  {
   "sec": "basic-3",
   "lvl": 1,
   "type": "choice",
   "q": "<code>Convert.ToInt32(\"abc\")</code> 會怎樣？",
   "options": [
    "回傳 0",
    "回傳 null",
    "擲出 FormatException",
    "編譯錯誤"
   ],
   "answer": 2,
   "why": "格式不對會在<b>執行時</b>擲出 FormatException。要安全轉換可用 <code>int.TryParse</code>。",
   "code": null,
   "id": "q13"
  },
  {
   "sec": "basic-4",
   "lvl": 2,
   "type": "choice",
   "q": "<pre class=\"mini\">int score = 85;\nif (score &gt;= 60) Console.Write(\"A\");\nif (score &gt;= 90) Console.Write(\"B\");\nelse              Console.Write(\"C\");</pre>輸出什麼？",
   "options": [
    "A",
    "AB",
    "AC",
    "ABC"
   ],
   "answer": 2,
   "why": "這是「if(60)」＋「if(90)…else」，兩個 if 各自判斷：85 ≥ 60 印 A；85 ≥ 90 不成立 → 印 C。",
   "code": null,
   "id": "q14"
  },
  {
   "sec": "basic-4",
   "lvl": 2,
   "type": "choice",
   "q": "<pre class=\"mini\">int cost = 6000;\nif (cost &gt;= 2000)      Console.Write(\"九折\");\nelse if (cost &gt;= 5000) Console.Write(\"八折\");</pre>輸出什麼？",
   "options": [
    "八折",
    "九折",
    "九折八折",
    "什麼都不印"
   ],
   "answer": 1,
   "why": "if…else if…else 只走<b>第一條成立</b>的路。6000 ≥ 2000 已成立，後面的 else if 永遠不會執行 —— 這是判斷順序寫反。",
   "code": null,
   "id": "q15"
  },
  {
   "sec": "basic-4",
   "lvl": 2,
   "type": "choice",
   "q": "<pre class=\"mini\">int money = 80;\nif (money &gt;= 100)\n    money = money - 100;\n    Console.Write(\"購買成功\");</pre>輸出什麼？",
   "options": [
    "什麼都不印",
    "購買成功",
    "編譯錯誤",
    "購買成功並且 money = -20"
   ],
   "answer": 1,
   "why": "少了 { }，if 只控制「扣款」那一行；<code>Console.Write</code> 不受控制，永遠執行。",
   "code": null,
   "id": "q16"
  },
  {
   "sec": "basic-4",
   "lvl": 2,
   "type": "choice",
   "q": "<pre class=\"mini\">switch (x)\n{\n    case 1: Console.Write(\"一\");\n    case 2: Console.Write(\"二\"); break;\n}</pre>若 x = 1，輸出什麼？",
   "options": [
    "一",
    "二",
    "一二",
    "編譯錯誤"
   ],
   "answer": 2,
   "why": "case 1 少了 break，會<b>貫穿</b>到 case 2 繼續執行，所以印「一二」。",
   "code": null,
   "id": "q17"
  },
  {
   "sec": "basic-4",
   "lvl": 1,
   "type": "choice",
   "q": "<code>if (age &lt; 12)</code> 在 age = 12 時成立嗎？",
   "options": [
    "成立",
    "不成立",
    "編譯錯誤",
    "要看身高"
   ],
   "answer": 1,
   "why": "<b>&lt;</b> 不含等於。12 歲不是「未滿 12 歲」；要包含 12 才寫 <code>&lt;= 12</code>。這是邊界條件的考點。",
   "code": null,
   "id": "q18"
  },
  {
   "sec": "basic-4",
   "lvl": 1,
   "type": "choice",
   "q": "<code>switch (x) { case BMI &lt; 18: ... }</code> 為什麼錯？",
   "options": [
    "case 後面必須是常數，不能是條件式",
    "因為 BMI 是小數",
    "因為少了 default",
    "因為 switch 不能用在 int"
   ],
   "answer": 0,
   "why": "case 只能接固定值。要寫條件判斷得用 <code>case true when BMI &lt; 18:</code>（搭配 bool 的 switch）。",
   "code": null,
   "id": "q19"
  },
  {
   "sec": "basic-5",
   "lvl": 1,
   "type": "choice",
   "q": "<code>for (int i = 1; i &lt;= 5; i++)</code> 的迴圈本體執行幾次？",
   "options": [
    "4",
    "5",
    "6",
    "無限次"
   ],
   "answer": 1,
   "why": "i = 1,2,3,4,5 都成立，共 5 次。若條件是 <code>i &lt; 5</code> 就只跑 4 次。",
   "code": null,
   "id": "q20"
  },
  {
   "sec": "basic-5",
   "lvl": 2,
   "type": "choice",
   "q": "<pre class=\"mini\">int sum = 0;\nfor (int i = 2; i &lt;= 8; i = i + 3)\n    sum = sum + i;</pre>sum 是多少？",
   "options": [
    "20",
    "15",
    "35",
    "14"
   ],
   "answer": 1,
   "why": "i 依序是 2、5、8（11 時條件不成立），所以 sum = 2+5+8 = 15。不是 2+3+…+8。",
   "code": null,
   "id": "q21"
  },
  {
   "sec": "basic-5",
   "lvl": 2,
   "type": "choice",
   "q": "<pre class=\"mini\">int n = 6;\nfor (int i = 0; i &lt;= n; i++)\n    if (n % i == 0) Console.Write(i + \" \");</pre>會發生什麼？",
   "options": [
    "印出 1 2 3 6",
    "印出 0 1 2 3 6",
    "執行時擲出 DivideByZeroException",
    "編譯錯誤"
   ],
   "answer": 2,
   "why": "i = 0 時計算 <code>6 % 0</code>，整數除以零 → 執行期例外。起始值要改成 1。",
   "code": null,
   "id": "q22"
  },
  {
   "sec": "basic-5",
   "lvl": 1,
   "type": "choice",
   "q": "<code>do { ... } while (false);</code> 的迴圈本體執行幾次？",
   "options": [
    "0 次",
    "1 次",
    "無限次",
    "編譯錯誤"
   ],
   "answer": 1,
   "why": "do-while 是<b>先做再檢查</b>，所以至少執行一次。",
   "code": null,
   "id": "q23"
  },
  {
   "sec": "basic-5",
   "lvl": 2,
   "type": "choice",
   "q": "巢狀迴圈 <code>for(i=1;i&lt;=3;i++) for(j=1;j&lt;=4;j++)</code> 的內圈本體總共執行幾次？",
   "options": [
    "7 次",
    "12 次",
    "3 次",
    "4 次"
   ],
   "answer": 1,
   "why": "外圈 3 次 × 內圈 4 次 = 12 次。外圈每動一次，內圈就從頭跑一整輪。",
   "code": null,
   "id": "q24"
  },
  {
   "sec": "basic-5",
   "lvl": 2,
   "type": "choice",
   "q": "在內層迴圈寫 <code>break</code>，會發生什麼？",
   "options": [
    "跳出兩層迴圈",
    "只跳出內層，外層繼續",
    "結束整個方法",
    "跳過這一輪"
   ],
   "answer": 1,
   "why": "break 只離開<b>最靠近的那一層</b>。要一次跳兩層得用旗標或 goto（少用）；<code>return</code> 才是離開方法。",
   "code": null,
   "id": "q25"
  },
  {
   "sec": "basic-5",
   "lvl": 2,
   "type": "choice",
   "q": "把 <code>int sum = 0;</code> 寫在 for 迴圈<b>裡面</b>，會有什麼問題？",
   "options": [
    "編譯錯誤",
    "每一輪都歸零，最後只剩最後一個值",
    "會越界",
    "沒有問題"
   ],
   "answer": 1,
   "why": "累加器必須宣告在迴圈<b>外面</b>並歸零一次，否則每圈都重新開始。",
   "code": null,
   "id": "q26"
  },
  {
   "sec": "basic-6",
   "lvl": 1,
   "type": "choice",
   "q": "<code>int[] A = new int[5];</code> 的合法索引範圍？",
   "options": [
    "1~5",
    "0~5",
    "0~4",
    "1~4"
   ],
   "answer": 2,
   "why": "索引從 0 開始，5 個元素是 0、1、2、3、4。最大索引 = Length - 1。",
   "code": null,
   "id": "q27"
  },
  {
   "sec": "basic-6",
   "lvl": 2,
   "type": "choice",
   "q": "<pre class=\"mini\">int[] A = { 3, 7, 1, 9 };\nint max = 0;\nfor (int i = 0; i &lt; A.Length; i++)\n    if (A[i] &gt; max) max = A[i];</pre>若把陣列改成 { -3, -7, -1 }，max 會是多少？",
   "options": [
    "-1",
    "0",
    "-7",
    "編譯錯誤"
   ],
   "answer": 1,
   "why": "max 初始化為 0，而所有元素都小於 0，所以沒有任何元素能取代它 → 得到 0（錯誤答案）。正確寫法是 <code>int max = A[0];</code>。",
   "code": null,
   "id": "q28"
  },
  {
   "sec": "basic-6",
   "lvl": 2,
   "type": "choice",
   "q": "<code>foreach (int v in A) { v = 0; }</code> 會怎樣？",
   "options": [
    "把陣列全部歸零",
    "編譯錯誤：迭代變數是唯讀",
    "只改第一個",
    "執行時例外"
   ],
   "answer": 1,
   "why": "foreach 的迭代變數不能指定新值。要修改元素只能用 <code>for</code> 配 <code>A[i]</code>。",
   "code": null,
   "id": "q29"
  },
  {
   "sec": "basic-6",
   "lvl": 2,
   "type": "choice",
   "q": "<code>string s = \"Hello\"; Console.Write(s[1]);</code> 印出什麼？",
   "options": [
    "H",
    "e",
    "He",
    "編譯錯誤"
   ],
   "answer": 1,
   "why": "字串可以用索引讀單一字元，<code>s[0]</code> 是 H、<code>s[1]</code> 是 e。注意字串索引也是從 0 開始。",
   "code": null,
   "id": "q30"
  },
  {
   "sec": "basic-6",
   "lvl": 1,
   "type": "choice",
   "q": "<code>s.ToUpper()</code> 之後原本的 s 會變大寫嗎？",
   "options": [
    "會",
    "不會，要寫 <code>s = s.ToUpper();</code>",
    "會，但只改第一個字",
    "編譯錯誤"
   ],
   "answer": 1,
   "why": "字串不可變，方法都<b>回傳新字串</b>。沒接回 s 就等於沒做。",
   "code": null,
   "id": "q31"
  },
  {
   "sec": "basic-7",
   "lvl": 2,
   "type": "choice",
   "q": "<pre class=\"mini\">static void Change(int x) { x = 999; }\nstatic void Main() { int n = 5; Change(n); Console.Write(n); }</pre>輸出什麼？",
   "options": [
    "999",
    "5",
    "0",
    "編譯錯誤"
   ],
   "answer": 1,
   "why": "沒加 ref 就是<b>傳值</b>，方法內改的是副本，外面的 n 仍是 5。",
   "code": null,
   "id": "q32"
  },
  {
   "sec": "basic-7",
   "lvl": 2,
   "type": "choice",
   "q": "<code>ref</code> 與 <code>out</code> 的差別，下列何者正確？",
   "options": [
    "ref 呼叫前必須先給值；out 由方法負責給值",
    "out 呼叫前必須先給值；ref 不用",
    "兩者完全一樣",
    "ref 只能用在陣列"
   ],
   "answer": 0,
   "why": "兩者呼叫時都要寫關鍵字，差別在「誰負責給初始值」：ref 是 caller、out 是 method。",
   "code": null,
   "id": "q33"
  },
  {
   "sec": "basic-7",
   "lvl": 2,
   "type": "choice",
   "q": "有回傳型別的方法，若某條路徑沒寫 return，會怎樣？",
   "options": [
    "回傳 0",
    "回傳 null",
    "編譯錯誤 CS0161",
    "執行時例外"
   ],
   "answer": 2,
   "why": "「不是所有程式碼路徑都會傳回值」是<b>編譯錯誤</b>，編譯器在編譯期就擋下來。",
   "code": null,
   "id": "q34"
  },
  {
   "sec": "basic-7",
   "lvl": 2,
   "type": "choice",
   "q": "把陣列傳進方法（沒加 ref），在方法裡改 <code>A[0] = 9</code>，外面看得到嗎？",
   "options": [
    "看得到，因為陣列是參考型別",
    "看不到，因為是傳值",
    "只有加 ref 才看得到",
    "編譯錯誤"
   ],
   "answer": 0,
   "why": "陣列變數存的是「同一份資料的位置」，所以改元素外面看得到。但若方法裡寫 <code>A = new int[5]</code> 讓它指向新陣列，外面就看不到（除非 ref）。",
   "code": null,
   "id": "q35"
  },
  {
   "sec": "exam-1",
   "lvl": 2,
   "type": "choice",
   "q": "<pre class=\"mini\">int score = 58;\nif (score &lt; 60) score = score + 5;\nif (score &gt;= 60) Console.Write(\"及格\");\nelse              Console.Write(\"不及格\");</pre>輸出什麼？",
   "options": [
    "不及格",
    "及格",
    "及格不及格",
    "58"
   ],
   "answer": 1,
   "why": "第 2 行把 score 改成 63，所以第二個 if 成立 → 印「及格」，else 不執行。",
   "code": null,
   "id": "q36"
  },
  {
   "sec": "exam-2",
   "lvl": 2,
   "type": "choice",
   "q": "「執行時擲出 IndexOutOfRangeException」最可能是下列哪一種錯？",
   "options": [
    "少寫分號",
    "<code>for (int i = 0; i &lt;= A.Length; i++)</code> 存取 A[i]",
    "把 string 放進 int",
    "漏寫 return"
   ],
   "answer": 1,
   "why": "迴圈多跑一圈摸到 A[Length] 就越界。這是<b>執行期</b>錯誤，不是編譯錯誤。",
   "code": null,
   "id": "q37"
  },
  {
   "sec": "array-basic",
   "lvl": 1,
   "type": "choice",
   "q": "執行 <code>int[] a = new int[5];</code> 之後，<code>a.Length</code> 是多少？",
   "options": [
    "4",
    "5",
    "6",
    "編譯錯誤"
   ],
   "answer": 1,
   "why": "Length 是<b>元素個數</b>，new int[5] 就是 5 個元素；索引才是 0~4。",
   "code": null,
   "id": "q38"
  },
  {
   "sec": "array-basic",
   "lvl": 1,
   "type": "choice",
   "q": "5 個元素的陣列，最後一個元素的索引是多少？",
   "options": [
    "0",
    "4",
    "5",
    "A.Length"
   ],
   "answer": 1,
   "why": "索引從 0 開始，5 個元素是 0、1、2、3、4，最後一個是 4（= Length - 1）。",
   "code": null,
   "id": "q39"
  },
  {
   "sec": "array-basic",
   "lvl": 2,
   "type": "choice",
   "q": "下面程式顯示什麼？",
   "options": [
    "1",
    "9",
    "執行錯誤",
    "編譯錯誤"
   ],
   "answer": 1,
   "why": "陣列是參考型別，<code>b = a</code> 讓兩者指向同一份資料，所以改 b[0] 等於改 a[0]。",
   "code": "int[] a = { 1, 2, 3 };\nint[] b = a;\nb[0] = 9;\nMessageBox.Show(a[0].ToString());",
   "id": "q40"
  },
  {
   "sec": "array-basic",
   "lvl": 2,
   "type": "choice",
   "q": "下列哪一行是<b>編譯錯誤</b>？",
   "options": [
    "int[] a = { 1, 2, 3 };",
    "int[] b = new int[3];",
    "int c[] = new int[3];",
    "int[] d = new int[] { 1, 2, 3 };"
   ],
   "answer": 2,
   "why": "C# 的 <code>[]</code> 要放在型別後面（int[] c），不能寫在變數名後面（那是 Java／C 的寫法）。",
   "code": null,
   "id": "q41"
  },
  {
   "sec": "array-basic",
   "lvl": 1,
   "type": "choice",
   "q": "<code>int[] a = new int[4];</code> 之後，<code>a[2]</code> 的值是多少？",
   "options": [
    "null",
    "0",
    "1",
    "未定義"
   ],
   "answer": 1,
   "why": "數值型別陣列的新元素一律預設 0；bool 是 false、string／物件是 null。",
   "code": null,
   "id": "q42"
  },
  {
   "sec": "array-basic",
   "lvl": 2,
   "type": "choice",
   "q": "陣列有 5 個元素，程式寫 <code>textBox1.Text = a[5].ToString();</code>，會發生什麼事？",
   "options": [
    "編譯錯誤",
    "執行時丟出 IndexOutOfRangeException",
    "顯示 0",
    "顯示第 5 個元素"
   ],
   "answer": 1,
   "why": "索引 5 超出 0~4 的範圍。編譯器不會檢查索引值，所以是<b>執行期</b>錯誤 —— 這是段考最愛的區分題。",
   "code": null,
   "id": "q43"
  },
  {
   "sec": "array-walk",
   "lvl": 2,
   "type": "choice",
   "q": "下面的迴圈哪裡有問題？",
   "options": [
    "foreach 不能用在陣列上",
    "i &lt;= A.Length 會讓 i 等於 Length 而越界",
    "sum 應該宣告成 double",
    "A[i] 要寫成 A(i)"
   ],
   "answer": 1,
   "why": "i 最大會跑到 A.Length（= 5），但合法索引只到 4。條件要寫 <code>i &lt; A.Length</code>。",
   "code": "int[] A = { 1, 2, 3, 4, 5 };\nint sum = 0;\nfor (int i = 0; i <= A.Length; i++)\n    sum += A[i];",
   "id": "q44"
  },
  {
   "sec": "array-walk",
   "lvl": 2,
   "type": "choice",
   "q": "下列 foreach 迴圈哪一行會造成<b>編譯錯誤</b>？",
   "options": [
    "foreach (int v in A)",
    "{",
    "    v = v * 2;",
    "}"
   ],
   "answer": 2,
   "why": "foreach 的迭代變數是<b>唯讀</b>，不能指定新值。要改元素只能用 for + A[i]。",
   "code": "int[] A = { 1, 2, 3 };\nforeach (int v in A)\n{\n    v = v * 2;\n}",
   "id": "q45"
  },
  {
   "sec": "array-walk",
   "lvl": 2,
   "type": "num",
   "q": "下面程式執行後，textBox1 顯示的數字是多少？",
   "answer": 10,
   "why": "奇數是 3、1、1、5，相加 = 10（4 是偶數不加）。",
   "code": "int[] A = { 3, 1, 4, 1, 5 };\nint sum = 0;\nforeach (int v in A)\n{\n    if (v % 2 == 1) sum += v;\n}\ntextBox1.Text = sum.ToString();",
   "id": "q46"
  },
  {
   "sec": "array-walk",
   "lvl": 1,
   "type": "tf",
   "q": "foreach 走訪陣列時，元素的處理順序是由索引 0 到最後一個。",
   "answer": true,
   "why": "foreach 是依存放順序（索引 0、1、2…）逐一取出。",
   "code": null,
   "id": "q47"
  },
  {
   "sec": "array-patterns",
   "lvl": 2,
   "type": "choice",
   "q": "求最大值的迴圈為什麼從 i = 1 開始？",
   "options": [
    "因為 A[0] 不存在",
    "因為 A[0] 已經放進 max 當初始候選",
    "從 0 開始會編譯錯誤",
    "只是習慣，沒有差別"
   ],
   "answer": 1,
   "why": "max 的起手式是 <code>int max = A[0];</code>，所以從 i=1 開始比即可。從 0 開始也不會錯，只是多做一次自己跟自己比。",
   "code": "int max = A[0];\nfor (int i = 1; i < A.Length; i++)\n    if (A[i] > max) max = A[i];",
   "id": "q48"
  },
  {
   "sec": "array-patterns",
   "lvl": 2,
   "type": "num",
   "q": "A = { 1, 2 }，執行 <code>double avg = sum / A.Length;</code>（sum 為 int，值為 3）後 avg 是多少？",
   "answer": 1,
   "why": "整數除以整數會<b>截斷小數</b>：3 / 2 = 1。要得到 1.5 必須寫 <code>(double)sum / A.Length</code>。",
   "code": "int[] A = { 1, 2 };\nint sum = 0;\nfor (int i = 0; i < A.Length; i++) sum += A[i];\ndouble avg = sum / A.Length;",
   "id": "q49"
  },
  {
   "sec": "array-patterns",
   "lvl": 3,
   "type": "choice",
   "q": "反轉陣列的迴圈為什麼只跑到 <code>A.Length / 2</code>？",
   "options": [
    "因為後半段是空的",
    "頭尾已交換過，跑到一半就全部換完了",
    "跑完整圈會編譯錯誤",
    "為了節省記憶體"
   ],
   "answer": 1,
   "why": "i=0 換最後一個、i=1 換倒數第二個…跑到中間時全部換完；跑完整圈會把剛換好的再換回去（等於沒換）。",
   "code": null,
   "id": "q50"
  },
  {
   "sec": "array-patterns",
   "lvl": 3,
   "type": "num",
   "q": "<code>int[] f = new int[6]; f[0]=0; f[1]=1;</code> 用 f[i]=f[i-1]+f[i-2] 填滿，f[5] 是多少？",
   "answer": 5,
   "why": "數列為 0, 1, 1, 2, 3, 5 → f[5] = 5。",
   "code": null,
   "id": "q51"
  },
  {
   "sec": "array-patterns",
   "lvl": 2,
   "type": "choice",
   "q": "「找出值在第幾個位置，找不到回傳 −1」的程式，<code>pos</code> 應該初始化成多少？",
   "options": [
    "0",
    "-1",
    "1",
    "A.Length"
   ],
   "answer": 1,
   "why": "0 是合法索引，用 0 當「找不到」會誤判。用 −1 才不會跟「在第 0 個位置」混淆。",
   "code": null,
   "id": "q52"
  },
  {
   "sec": "array-2d",
   "lvl": 1,
   "type": "num",
   "q": "<code>int[,] A = new int[3, 4];</code>，<code>A.Length</code> 是多少？",
   "answer": 12,
   "why": "Length 是<b>全部元素數</b> = 3 × 4 = 12（不是列數 3）。",
   "code": null,
   "id": "q53"
  },
  {
   "sec": "array-2d",
   "lvl": 1,
   "type": "num",
   "q": "同上，<code>A.GetLength(1)</code> 是多少？",
   "answer": 4,
   "why": "GetLength(0) 是列數（3），GetLength(1) 是行數（4）。",
   "code": null,
   "id": "q54"
  },
  {
   "sec": "array-2d",
   "lvl": 2,
   "type": "num",
   "q": "<code>int[,] B = { { 1, 2, 3 }, { 4, 5, 6 } };</code>，<code>B[1, 2]</code> 是多少？",
   "answer": 6,
   "why": "B[1, 2] 是第 1 列（第二列）、第 2 行（第三個）= 6。先列後行。",
   "code": null,
   "id": "q55"
  },
  {
   "sec": "array-2d",
   "lvl": 2,
   "type": "choice",
   "q": "走訪 3×4 的二維陣列，外層迴圈寫 <code>for (int i = 0; i &lt; A.Length; i++)</code> 會怎樣？",
   "options": [
    "正常跑 3 次",
    "正常跑 12 次",
    "執行到 i=3 時丟出 IndexOutOfRangeException",
    "編譯錯誤"
   ],
   "answer": 2,
   "why": "A.Length 是 12，但第一維只有 3 列；i 跑到 3 就超出列範圍。外層要用 <code>GetLength(0)</code>。",
   "code": null,
   "id": "q56"
  },
  {
   "sec": "array-2d",
   "lvl": 3,
   "type": "choice",
   "q": "關於 <code>int[,]</code> 與 <code>int[][]</code>，哪個敘述正確？",
   "options": [
    "兩者完全相同",
    "int[,] 是矩形二維陣列，int[][] 是陣列的陣列（每列可不同長）",
    "int[][] 的 Length 是總元素數",
    "int[,] 可以用 new int[3][4] 宣告"
   ],
   "answer": 1,
   "why": "<code>new int[3][4]</code> 是錯誤寫法；jagged 只能先給列數，再逐列 <code>new int[n]</code>。",
   "code": null,
   "id": "q57"
  },
  {
   "sec": "matrix",
   "lvl": 2,
   "type": "choice",
   "q": "A 是 2×3、B 是 3×4，A × B 的結果是幾乘幾？",
   "options": [
    "2×4",
    "3×3",
    "2×3",
    "不能相乘"
   ],
   "answer": 0,
   "why": "條件是 A 的行數（3）= B 的列數（3），結果大小 = A 的列數 × B 的行數 = 2×4。",
   "code": null,
   "id": "q58"
  },
  {
   "sec": "matrix",
   "lvl": 3,
   "type": "num",
   "q": "A = {{1,2,3},{4,5,6}}（2×3）、B = {{7,8},{9,10},{11,12}}（3×2），A×B 的 C[0,0] 是多少？",
   "answer": 58,
   "why": "C[0,0] = 1×7 + 2×9 + 3×11 = 7 + 18 + 33 = 58。規則是 A 第 0 列與 B 第 0 行對應相乘再加總。",
   "code": null,
   "id": "q59"
  },
  {
   "sec": "matrix",
   "lvl": 3,
   "type": "choice",
   "q": "矩陣乘法的程式把 <code>int sum = 0;</code> 寫在最外層迴圈外面，會造成什麼結果？",
   "options": [
    "完全沒有影響",
    "每一格都正確",
    "前面的結果會一直累加，答案愈來愈大",
    "編譯錯誤"
   ],
   "answer": 2,
   "why": "sum 是「每一格」的暫存值，必須在算每一格之前歸零；放在外層就變成跨格累計。",
   "code": "int sum = 0;                       // ✗ 位置錯\nfor (int i = 0; i < m; i++)\n    for (int j = 0; j < p; j++)\n    {\n        for (int k = 0; k < n; k++)\n            sum += A[i, k] * B[k, j];\n        C[i, j] = sum;\n    }",
   "id": "q60"
  },
  {
   "sec": "matrix",
   "lvl": 2,
   "type": "choice",
   "q": "要把 A（2×3）轉置成 T（3×2），正確的指定是哪一行？",
   "options": [
    "T[i, j] = A[i, j];",
    "T[j, i] = A[i, j];",
    "T[i, j] = A[j, i];",
    "T[j, i] = A[j, i];"
   ],
   "answer": 1,
   "why": "轉置就是行列互換：A 的 (i, j) 搬到 T 的 (j, i)。",
   "code": null,
   "id": "q61"
  },
  {
   "sec": "matrix",
   "lvl": 2,
   "type": "choice",
   "q": "A 是 2×3、B 是 2×3，能不能直接做 A × B？",
   "options": [
    "可以，結果 2×3",
    "可以，結果 3×3",
    "不行，A 的行數 3 ≠ B 的列數 2",
    "不行，因為兩者大小相同"
   ],
   "answer": 2,
   "why": "大小相同只代表可以相加；相乘要看 A 的行數是否等於 B 的列數。",
   "code": null,
   "id": "q62"
  },
  {
   "sec": "random",
   "lvl": 1,
   "type": "num",
   "q": "<code>Random rnd = new Random();</code> 之後，<code>rnd.Next(1, 50)</code> 可能產生的最大值是多少？",
   "answer": 49,
   "why": "Next(a, b) 的範圍是 a ≤ x &lt; b，<b>上限取不到</b>，所以最大是 49。",
   "code": null,
   "id": "q63"
  },
  {
   "sec": "random",
   "lvl": 3,
   "type": "choice",
   "q": "把 <code>new Random()</code> 寫在迴圈裡面，最可能的結果是什麼？",
   "options": [
    "每次抽到的數字都不同，正常",
    "常常抽到同一個數字（因為時間種子太接近）",
    "編譯錯誤",
    "每次都會丟出例外"
   ],
   "answer": 1,
   "why": "Random 以時間當種子，迴圈瞬間執行時種子幾乎相同 → 產生相同的序列。正確做法是在迴圈外宣告一次。",
   "code": null,
   "id": "q64"
  },
  {
   "sec": "random",
   "lvl": 3,
   "type": "choice",
   "q": "抽籤程式要檢查「新號碼是否已抽過」，內層迴圈為什麼是 <code>j &lt; i</code>？",
   "options": [
    "因為 j 不能等於 i",
    "只跟<b>已經抽過的前 i 個</b>比，後面的格子還是 0 不用比",
    "為了加快執行速度",
    "i &lt; j 才對，寫錯了"
   ],
   "answer": 1,
   "why": "目前只抽到第 i-1 個，所以只需比對 lotto[0] ~ lotto[i-1]；比到後面會跟尚未填值的 0 比較，造成誤判。",
   "code": "for (int i = 0; i < 6; i++)\n{\n    int n;\n    bool dup;\n    do\n    {\n        n = rnd.Next(1, 50);\n        dup = false;\n        for (int j = 0; j < i; j++)\n            if (lotto[j] == n) { dup = true; break; }\n    } while (dup);\n    lotto[i] = n;\n}",
   "id": "q65"
  },
  {
   "sec": "random",
   "lvl": 1,
   "type": "choice",
   "q": "<code>rnd.Next(6)</code> 可能產生的數字範圍是？",
   "options": [
    "1 ~ 6",
    "0 ~ 5",
    "0 ~ 6",
    "1 ~ 5"
   ],
   "answer": 1,
   "why": "只給一個參數代表 <code>Next(0, 6)</code>，範圍 0 ≤ x &lt; 6，即 0~5。要 1~6 得寫 <code>rnd.Next(1, 7)</code>。",
   "code": null,
   "id": "q66"
  },
  {
   "sec": "sort",
   "lvl": 3,
   "type": "choice",
   "q": "氣泡排序對 { 5, 3, 8, 1 } 做完<b>第一輪</b>（i = 0）後，陣列變成？",
   "options": [
    "{ 1, 3, 5, 8 }",
    "{ 3, 5, 1, 8 }",
    "{ 3, 5, 8, 1 }",
    "{ 5, 3, 1, 8 }"
   ],
   "answer": 1,
   "why": "j=0：5>3 交換 → 3,5,8,1；j=1：5>8 不換；j=2：8>1 交換 → 3,5,1,8。第一輪只保證最大值 8 到位。",
   "code": null,
   "id": "q67"
  },
  {
   "sec": "sort",
   "lvl": 3,
   "type": "choice",
   "q": "選擇排序對 { 5, 3, 8, 1 } 做完第一輪（i = 0）後，陣列變成？",
   "options": [
    "{ 3, 5, 8, 1 }",
    "{ 1, 3, 8, 5 }",
    "{ 1, 5, 3, 8 }",
    "{ 1, 8, 3, 5 }"
   ],
   "answer": 1,
   "why": "i=0 時先在 j=1~3 找最小值：3 &lt; 5 記住位置 1；1 &lt; 3 改成位置 3；最後把 a[0] 與 a[3] 交換 → 1,3,8,5。",
   "code": null,
   "id": "q68"
  },
  {
   "sec": "sort",
   "lvl": 2,
   "type": "choice",
   "q": "交換兩個變數時為什麼需要 <code>temp</code>？",
   "options": [
    "C# 規定要宣告三個變數",
    "因為第一個指定會蓋掉原本的值，另一個值就消失了",
    "為了讓程式比較快",
    "其實不需要，直接互相指定就好"
   ],
   "answer": 1,
   "why": "寫 <code>s[j] = s[j+1]; s[j+1] = s[j];</code> 時，第一步就把 s[j] 蓋掉，第二步再把同一個值寫回去，結果兩格都一樣。",
   "code": "temp = s[j];\ns[j] = s[j + 1];\ns[j + 1] = temp;",
   "id": "q69"
  },
  {
   "sec": "sort",
   "lvl": 3,
   "type": "choice",
   "q": "氣泡排序內層寫 <code>j &lt; len - 1 - i</code> 而不是 <code>j &lt; len - 1</code>，主要目的是？",
   "options": [
    "避免編譯錯誤",
    "每一輪後面已經排好的元素不用再比，減少比較次數",
    "讓最小值排到前面",
    "一定要這樣寫才能排序成功"
   ],
   "answer": 1,
   "why": "每做完一輪，最大的元素已經定位在尾端，內層因此少比一個。拿掉 <code>- i</code> 仍然排得出來，只是多做白工。",
   "code": null,
   "id": "q70"
  },
  {
   "sec": "sort",
   "lvl": 3,
   "type": "num",
   "q": "插入排序對<b>已經排序好</b>的 4 個元素陣列 { 1, 2, 3, 4 }，內層 while 總共會執行幾次？",
   "answer": 0,
   "why": "已排序時每個新元素都比自己左邊小嗎？不是 —— <code>a[j] &gt; key</code> 不成立，while 一次都不會進入，只做外層 3 次比較。",
   "code": null,
   "id": "q71"
  },
  {
   "sec": "func",
   "lvl": 2,
   "type": "choice",
   "q": "下面哪個敘述正確？",
   "options": [
    "int 型別的函式可以沒有 return",
    "void 的函式可以 return 一個值",
    "有回傳值的函式，每條執行路徑都要 return",
    "函式可以定義在另一個函式裡面"
   ],
   "answer": 2,
   "why": "非 void 函式漏了 return，編譯器會報 CS0161；void 只能寫 <code>return;</code>；C# 不允許函式巢狀定義。",
   "code": "int add(int a, int b)\n{\n    int c = a + b;\n}",
   "id": "q72"
  },
  {
   "sec": "func",
   "lvl": 1,
   "type": "choice",
   "q": "<code>computeArea(double x, double y)</code> 裡的 x、y 稱為什麼？",
   "options": [
    "引數（argument）",
    "參數（parameter）",
    "回傳值",
    "欄位"
   ],
   "answer": 1,
   "why": "定義時宣告的叫<b>參數</b>；呼叫 <code>computeArea(3, 4)</code> 時傳進去的 3、4 才叫<b>引數</b>。",
   "code": null,
   "id": "q73"
  },
  {
   "sec": "func",
   "lvl": 2,
   "type": "choice",
   "q": "<code>double area = computeArea(3, 4);</code> 其中 computeArea 宣告為 <code>int computeArea(int x, int y)</code>，會怎樣？",
   "options": [
    "正常執行，area = 12",
    "隱含轉換，仍然可以執行",
    "編譯錯誤：int 不能隱含轉換成 double 以外的情況",
    "改成 double area = (double)computeArea(3, 4); 也一樣錯"
   ],
   "answer": 1,
   "why": "int 可以<b>隱含</b>轉成 double（小→大），所以這行其實合法，area 會是 12.0。反過來（double 給 int）才需要強制轉型。",
   "code": null,
   "id": "q74"
  },
  {
   "sec": "func",
   "lvl": 3,
   "type": "choice",
   "q": "按鈕事件裡呼叫自訂函式，自訂函式應該寫在哪裡？",
   "options": [
    "button1_Click 的大括號裡面",
    "class 內、button1_Click 的大括號外面",
    "class 外面（namespace 底下）",
    "隨便，兩者都可以"
   ],
   "answer": 1,
   "why": "C# 不允許函式巢狀定義，所以自訂函式要和 button1_Click 同層（都在 class 內）。",
   "code": "private void button1_Click(object sender, EventArgs e)\n{\n    int r = isPrime(7);            // ✓ 這裡呼叫\n}\n\nint isPrime(int n)                 // ✓ 寫在外面、class 內\n{\n    // ...\n    return 1;\n}",
   "id": "q75"
  },
  {
   "sec": "byvalue",
   "lvl": 2,
   "type": "num",
   "q": "下面程式最後 MessageBox 顯示的 a 是多少？",
   "answer": 10,
   "why": "沒有加 ref 是傳值，函式改的是副本，外面的 a 不受影響。",
   "code": "int a = 10;\nincreaseByVal(a);\nMessageBox.Show(\"a=\" + a);\n\nvoid increaseByVal(int x) { x = x + 1; }",
   "id": "q76"
  },
  {
   "sec": "byvalue",
   "lvl": 2,
   "type": "num",
   "q": "下面程式最後 MessageBox 顯示的 a 是多少？",
   "answer": 11,
   "why": "有加 ref 是傳址，函式改的是原本那個變數，所以 a 從 10 變成 11。",
   "code": "int a = 10;\nincreaseByRef(ref a);\nMessageBox.Show(\"a=\" + a);\n\nvoid increaseByRef(ref int x) { x = x + 1; }",
   "id": "q77"
  },
  {
   "sec": "byvalue",
   "lvl": 2,
   "type": "choice",
   "q": "用<b>傳值</b>的 swapByVal(a, b) 交換兩數，呼叫後 a、b 會怎樣？",
   "options": [
    "成功交換",
    "維持原值不變",
    "a 變成 0",
    "編譯錯誤"
   ],
   "answer": 1,
   "why": "傳值交換的是副本，外面的 a、b 不會變。要用 <code>ref</code> 才能真的交換。",
   "code": null,
   "id": "q78"
  },
  {
   "sec": "byvalue",
   "lvl": 3,
   "type": "choice",
   "q": "下面程式顯示什麼？",
   "options": [
    "0",
    "9",
    "編譯錯誤",
    "執行錯誤"
   ],
   "answer": 1,
   "why": "陣列是<b>參考型別</b>，參數 a 和外面的 arr 指向同一份資料，所以不用 ref 也會改到外面的元素。",
   "code": "int[] arr = { 0, 0, 0 };\nsetFirst(arr);\nMessageBox.Show(arr[0].ToString());\n\nvoid setFirst(int[] a) { a[0] = 9; }",
   "id": "q79"
  },
  {
   "sec": "byvalue",
   "lvl": 3,
   "type": "choice",
   "q": "使用 <code>ref</code> 參數時，下列哪個敘述正確？",
   "options": [
    "呼叫時不必寫 ref，只要宣告時寫",
    "宣告與呼叫都必須寫 ref，且呼叫前變數要先有值",
    "ref 變數在函式內不能改變",
    "ref 可以用在常數 const 上"
   ],
   "answer": 1,
   "why": "兩邊都要寫 ref；呼叫前必須初始化。若不想先給值，要用 <code>out</code>（函式內必須先指定才能讀）。",
   "code": null,
   "id": "q80"
  },
  {
   "sec": "byvalue",
   "lvl": 2,
   "type": "tf",
   "q": "out 參數和 ref 參數的差別之一是：out 的變數在傳入前不需要先設定值。",
   "answer": true,
   "why": "out 由函式負責指定值，所以呼叫前可以不初始化；ref 則必須先有值。",
   "code": null,
   "id": "q81"
  },
  {
   "sec": "class",
   "lvl": 2,
   "type": "choice",
   "q": "屬性的 set 區塊裡，代表「被指定的新值」的關鍵字是？",
   "options": [
    "set",
    "value",
    "this",
    "return"
   ],
   "answer": 1,
   "why": "<code>set { _name = value; }</code> 中的 <code>value</code> 是隱含參數，代表外面指定進來的值。",
   "code": null,
   "id": "q82"
  },
  {
   "sec": "class",
   "lvl": 2,
   "type": "choice",
   "q": "關於建構子，哪個敘述正確？",
   "options": [
    "名稱可以和類別不同",
    "必須宣告回傳型別 void",
    "名稱與類別相同，且沒有回傳型別",
    "一個類別只能有一個建構子且不能有參數"
   ],
   "answer": 2,
   "why": "建構子名稱 = 類別名稱、<b>不寫回傳型別</b>（連 void 都不寫），可以有參數，也可以多載。",
   "code": "public Student(string name)\n{\n    _name = name;\n}",
   "id": "q83"
  },
  {
   "sec": "class",
   "lvl": 2,
   "type": "choice",
   "q": "<code>public static int count;</code> 要怎麼存取？",
   "options": [
    "先 new 物件再用 物件.count",
    "直接寫 count",
    "用類別名：類別.count",
    "只能透過屬性"
   ],
   "answer": 2,
   "why": "static 成員屬於類別本身，用類別名存取，不需要建立物件。",
   "code": null,
   "id": "q84"
  },
  {
   "sec": "class",
   "lvl": 1,
   "type": "choice",
   "q": "類別成員沒有寫存取修飾詞時，預設是什麼？",
   "options": [
    "public",
    "private",
    "protected",
    "internal"
   ],
   "answer": 1,
   "why": "類別成員預設 private；<b>結構（struct）成員</b>預設才是 public。",
   "code": null,
   "id": "q85"
  },
  {
   "sec": "traps",
   "lvl": 3,
   "type": "num",
   "q": "下面程式執行後 textBox1 顯示什麼？",
   "answer": 6,
   "why": "i 為 0、1、2 時 a[i] 依序是 1、2、3，加總 6；i = 3 時條件 i &lt; 3 不成立，迴圈結束（不會讀到 a[3]）。",
   "code": "int[] a = { 1, 2, 3, 4, 5 };\nint s = 0;\nfor (int i = 0; i < 3; i++) s += a[i];\ntextBox1.Text = s.ToString();",
   "id": "q86"
  },
  {
   "sec": "traps",
   "lvl": 3,
   "type": "choice",
   "q": "下面的程式何時會出錯？",
   "options": [
    "編譯時",
    "執行到 i = 4 時",
    "執行到 i = 5 時",
    "不會出錯"
   ],
   "answer": 2,
   "why": "a 只有 5 個元素（索引 0~4），i = 5 時 A[5] 越界 → 執行期例外。",
   "code": "int[] A = new int[5];\nfor (int i = 0; i <= 5; i++)\n    A[i] = i;",
   "id": "q87"
  },
  {
   "sec": "traps",
   "lvl": 2,
   "type": "choice",
   "q": "下列哪一行<b>不會</b>造成編譯錯誤？",
   "options": [
    "int[] a = new int[3] { 1, 2 };",
    "int[] a = new int[];",
    "int[] a = new int[3];",
    "int a[] = new int[3];"
   ],
   "answer": 2,
   "why": "① 大小 3 卻只給 2 個值；② 完全沒給大小和值；④ 中括號位置錯。只有 ③ 合法。",
   "code": null,
   "id": "q88"
  },
  {
   "sec": "traps",
   "lvl": 3,
   "type": "choice",
   "q": "下面程式哪裡錯了？",
   "options": [
    "foreach 不能用 int",
    "i 從 0 開始會漏掉最後一個",
    "A[i + 1] 在 i = 最後一圈時越界",
    "應該用 while"
   ],
   "answer": 2,
   "why": "i 跑到 A.Length-1 時 A[i+1] 就是 A[Length]，越界。要比較相鄰元素，迴圈條件必須是 <code>i &lt; A.Length - 1</code>。",
   "code": "int[] A = { 4, 7, 1 };\nfor (int i = 0; i < A.Length; i++)\n    if (A[i] > A[i + 1])\n        MessageBox.Show(\"下降\");",
   "id": "q89"
  },
  {
   "sec": "traps",
   "lvl": 2,
   "type": "tf",
   "q": "把 <code>sum / count</code> 用在兩個 int 上，結果會自動變成有小數的 double。",
   "answer": false,
   "why": "整數相除結果仍是整數（小數被截斷）；要小數必須至少一邊轉成 double。",
   "code": null,
   "id": "q90"
  },
  {
   "sec": "traps",
   "lvl": 3,
   "type": "num",
   "q": "下面程式執行後，textBox2 顯示什麼？",
   "answer": 9,
   "why": "迴圈只跑 i = 0、1、2（i &lt; 3），sum = A[0]+A[1]+A[2] = 1+2+3 = 6；接著 <code>sum + A[2]</code> = 6 + 3 = <b>9</b>。",
   "code": "int[] A = { 1, 2, 3, 4 };\nint sum = 0;\nfor (int i = 0; i < 3; i++) sum += A[i];\ntextBox2.Text = (sum + A[2]).ToString();",
   "id": "q91"
  }
 ],
 "cards": [
  {
   "front": "C# 的程式從哪裡開始跑？",
   "back": "<code>static void Main()</code>，與它寫在檔案第幾行無關。",
   "sec": "basic-1"
  },
  {
   "front": "<code>textBox1.Text</code> 是什麼型別？",
   "back": "string。要算數先 <code>Convert.ToInt32()</code>，要放回去要 <code>.ToString()</code>。",
   "sec": "basic-1"
  },
  {
   "front": "int 可以裝 3.5 嗎？",
   "back": "不行（編譯錯誤）。<code>(int)3.5</code> 得 3（截掉）；<code>Convert.ToInt32(3.5)</code> 得 4（四捨五入）。",
   "sec": "basic-2"
  },
  {
   "front": "區域變數沒給值就用會怎樣？",
   "back": "編譯錯誤 CS0165。欄位與陣列元素才有預設值（0／false／null）。",
   "sec": "basic-2"
  },
  {
   "front": "<code>int avg = sum / 3;</code> 錯在哪？",
   "back": "整數除法會丟小數。要 <code>(double)sum / 3</code>。",
   "sec": "basic-3"
  },
  {
   "front": "<code>if (num = 10)</code> 為什麼編譯不過？",
   "back": "if 只接受 bool，而 <code>num = 10</code> 的結果是 int（CS0029）。要用 <code>==</code>。",
   "sec": "basic-3"
  },
  {
   "front": "<code>x++</code> 與 <code>++x</code> 的差別？",
   "back": "後置先<b>用</b>再加，前置先<b>加</b>再用。單獨一行時結果相同。",
   "sec": "basic-3"
  },
  {
   "front": "<code>10/0</code> 與 <code>10.0/0</code>？",
   "back": "前者擲出 DivideByZeroException；後者得到 Infinity，不擲例外。",
   "sec": "basic-3"
  },
  {
   "front": "兩個獨立 if 與 if…else if…else 的差別？",
   "back": "前者每個都判斷（可能執行多段）；後者只走第一條成立的路。",
   "sec": "basic-4"
  },
  {
   "front": "else 配對到哪個 if？",
   "back": "配對<b>最近</b>的那個 if，不是所有 if 共用。",
   "sec": "basic-4"
  },
  {
   "front": "if 沒加大括號會怎樣？",
   "back": "if 只控制「緊接在後面的那一個敘述」，縮排不算數。",
   "sec": "basic-4"
  },
  {
   "front": "switch 少了 break 會怎樣？",
   "back": "會<b>貫穿</b>執行下一個 case，印出多行。",
   "sec": "basic-4"
  },
  {
   "front": "switch 的 case 可以是條件式嗎？",
   "back": "不行，case 只能接常數。要條件判斷寫 <code>case true when 條件:</code>。",
   "sec": "basic-4"
  },
  {
   "front": "for 的執行順序？",
   "back": "初始化（一次）→ 檢查條件 → 本體 → 更新 → 再檢查…",
   "sec": "basic-5"
  },
  {
   "front": "<code>i &lt;= A.Length</code> 為什麼錯？",
   "back": "多跑一圈，A[Length] 越界 → IndexOutOfRangeException。要 <code>i &lt; A.Length</code>。",
   "sec": "basic-5"
  },
  {
   "front": "do-while 最少執行幾次？",
   "back": "1 次（先做再檢查）。for 與 while 最少 0 次。",
   "sec": "basic-5"
  },
  {
   "front": "break 與 continue 的差別？",
   "back": "break 離開整個迴圈；continue 只跳過本輪剩下的程式。",
   "sec": "basic-5"
  },
  {
   "front": "sum 要宣告在哪裡？",
   "back": "迴圈<b>外面</b>並歸零一次，否則每圈都重新開始。",
   "sec": "basic-5"
  },
  {
   "front": "求最大值的起手式？",
   "back": "<code>int max = A[0];</code> 迴圈從 i = 1 開始。設 0 遇到全負數就錯。",
   "sec": "basic-6"
  },
  {
   "front": "foreach 的變數可以改嗎？",
   "back": "不行，唯讀。要改元素要用 for + A[i]。",
   "sec": "basic-6"
  },
  {
   "front": "字串方法會改變原本的字串嗎？",
   "back": "不會，字串不可變；方法都回傳新字串，要寫 <code>s = s.ToUpper();</code>。",
   "sec": "basic-6"
  },
  {
   "front": "沒加 ref 的參數改得到外面嗎？",
   "back": "改不到（那是副本）。ref 可以；out 由方法負責給值。",
   "sec": "basic-7"
  },
  {
   "front": "陣列傳進方法要加 ref 嗎？",
   "back": "不用。陣列是參考型別，改元素外面看得到。",
   "sec": "basic-7"
  },
  {
   "front": "判斷輸出題的第一步？",
   "back": "把所有變數的<b>初值</b>抄下來，再一行一行更新。",
   "sec": "exam-1"
  },
  {
   "front": "看到兩個 if 一個 else 要想到什麼？",
   "back": "else 只配對<b>最近</b>的 if，不是 if…else if…else。",
   "sec": "exam-1"
  },
  {
   "front": "<code>IndexOutOfRangeException</code> 是什麼錯？",
   "back": "執行期錯誤（不是編譯錯誤），通常是 <code>i &lt;= Length</code> 多跑一圈。",
   "sec": "exam-2"
  },
  {
   "front": "陣列索引從多少開始？",
   "back": "0。5 個元素的合法索引是 0~4，最後一個是 Length-1。",
   "sec": "array-basic"
  },
  {
   "front": "a.Length 是什麼？",
   "back": "元素<b>個數</b>（不是最大索引，也不是位元組數）。",
   "sec": "array-basic"
  },
  {
   "front": "new int[5] 的每個元素預設值？",
   "back": "0。bool 是 false、string 與物件是 null。",
   "sec": "array-basic"
  },
  {
   "front": "int[] b = a; 之後改 b[0] 會影響 a 嗎？",
   "back": "會。陣列是參考型別，兩個變數指向同一份資料。",
   "sec": "array-basic"
  },
  {
   "front": "a[5] 用在 5 個元素的陣列是什麼錯誤？",
   "back": "執行期的 IndexOutOfRangeException（編譯不會擋）。",
   "sec": "array-basic"
  },
  {
   "front": "foreach 的迭代變數可以指定新值嗎？",
   "back": "不行，唯讀；要改元素只能用 for + A[i]。",
   "sec": "array-walk"
  },
  {
   "front": "for 走訪陣列的正確條件？",
   "back": "i &lt; A.Length（用 &lt;= 會越界）。",
   "sec": "array-walk"
  },
  {
   "front": "求平均為什麼要 (double)sum / Length？",
   "back": "兩個 int 相除會截斷小數，先轉型才拿得到小數。",
   "sec": "array-patterns"
  },
  {
   "front": "求最大值的起手式？",
   "back": "int max = A[0]; 迴圈從 i = 1 開始比。",
   "sec": "array-patterns"
  },
  {
   "front": "反轉陣列的迴圈跑到哪裡停？",
   "back": "i &lt; A.Length / 2，頭尾交換到中間就完成。",
   "sec": "array-patterns"
  },
  {
   "front": "找不到元素時回傳什麼？",
   "back": "回傳 -1（不要用 0，0 是合法索引）。",
   "sec": "array-patterns"
  },
  {
   "front": "A.Length 與 GetLength 的差別？",
   "back": "Length 是總元素數；GetLength(0) 是列數、GetLength(1) 是行數。",
   "sec": "array-2d"
  },
  {
   "front": "二維陣列的存取順序？",
   "back": "A[列, 行]，先列後行，兩者都從 0 開始。",
   "sec": "array-2d"
  },
  {
   "front": "int[,] 和 int[][] 差在哪？",
   "back": "int[,] 是矩形二維；int[][] 是陣列的陣列，每列可不同長。",
   "sec": "array-2d"
  },
  {
   "front": "jagged 陣列怎麼宣告？",
   "back": "int[][] J = new int[3][]; 再逐列 J[0] = new int[2];",
   "sec": "array-2d"
  },
  {
   "front": "矩陣相乘的條件？",
   "back": "A 的行數 = B 的列數；結果大小 = A 列 × B 行。",
   "sec": "matrix"
  },
  {
   "front": "矩陣乘法的三層迴圈分別代表？",
   "back": "i：C 的列、j：C 的行、k：共同維度（乘再加）。",
   "sec": "matrix"
  },
  {
   "front": "矩陣乘法 sum 要宣告在哪裡？",
   "back": "最內層之前、每算一格都要重新歸零 0。",
   "sec": "matrix"
  },
  {
   "front": "轉置的指定寫法？",
   "back": "T[j, i] = A[i, j];（行列互換）",
   "sec": "matrix"
  },
  {
   "front": "Random.Next(1, 50) 的最大值？",
   "back": "49。上限取不到。",
   "sec": "random"
  },
  {
   "front": "new Random() 可以放在迴圈裡嗎？",
   "back": "不行，時間種子太接近會一直抽到同一個數。",
   "sec": "random"
  },
  {
   "front": "不重複抽籤的兩種常見寫法？",
   "back": "① 抽到重複就重抽（do-while + 檢查前面）② 洗牌法（Fisher–Yates）。",
   "sec": "random"
  },
  {
   "front": "氣泡排序第一輪保證什麼？",
   "back": "最大值被推到最後一個位置。",
   "sec": "sort"
  },
  {
   "front": "選擇排序每輪做什麼？",
   "back": "在未排序區找最小值，與未排序區的第一個交換（每輪最多換一次）。",
   "sec": "sort"
  },
  {
   "front": "交換兩數為什麼要 temp？",
   "back": "第一個指定會蓋掉原值，少了暫存就兩格相同。",
   "sec": "sort"
  },
  {
   "front": "有回傳值的函式漏寫 return 會怎樣？",
   "back": "編譯錯誤 CS0161：不是所有路徑都會傳回值。",
   "sec": "func"
  },
  {
   "front": "參數與引數的差別？",
   "back": "參數是定義時宣告的變數；引數是呼叫時傳進去的實際值。",
   "sec": "func"
  },
  {
   "front": "沒加 ref 的參數改得到外面的 int 嗎？",
   "back": "改不到，那是副本；要有 ref 才會改到本尊。",
   "sec": "byvalue"
  },
  {
   "front": "ref 與 out 的差別？",
   "back": "兩邊都要寫；ref 呼叫前必須先給值，out 由函式指定、傳入前可不初始化。",
   "sec": "byvalue"
  },
  {
   "front": "陣列當參數需要加 ref 嗎？",
   "back": "不用。陣列是參考型別，函式內改元素外面就看得到。",
   "sec": "byvalue"
  },
  {
   "front": "屬性的 set 用哪個關鍵字接新值？",
   "back": "value。",
   "sec": "class"
  },
  {
   "front": "建構子的名稱與回傳型別？",
   "back": "名稱與類別相同，沒有回傳型別（連 void 都不寫）。",
   "sec": "class"
  },
  {
   "front": "static 成員怎麼存取？",
   "back": "用類別名：Student.count；不需要 new 物件。",
   "sec": "class"
  },
  {
   "front": "類別成員沒寫修飾詞時的預設？",
   "back": "private（struct 成員預設才是 public）。",
   "sec": "class"
  },
  {
   "front": "段考看到 <= 就要想到什麼？",
   "back": "是否會多跑一圈造成越界（i &lt;= A.Length 是典型陷阱）。",
   "sec": "traps"
  }
 ]
};
