# -*- coding: utf-8 -*-
"""期末網站內容：章節區塊（block 結構供前端 renderer 使用）"""

# block 型別：h3 / p / list / code / table / callout / trace / widget / key
SECTIONS = [
{
 "id": "plan", "num": "0", "tag": "導覽",
 "title": "期末範圍與讀書路線",
 "blocks": [
  {"t": "p", "x": "期中考的是 <b>Ch3 選擇結構 × Ch4 迴圈</b>（20 題上機選擇題、全部是「看程式碼判斷輸出/找錯」）。期末考延續同一個出題方式，範圍往後推到 <b>陣列、函式（物件方法）、矩陣與亂數應用</b>。這個網站就是照這條線做的。"},
  {"t": "table", "head": ["期末會考的東西", "來源", "本站章節"],
   "rows": [["一維陣列宣告、初始化、走訪", "陣列.pdf 第 1–8 頁", "1、2"],
            ["二維陣列、Length／GetLength", "陣列.pdf 第 13–20 頁", "3、4"],
            ["矩陣相加、轉置、乘法", "作業 7 矩陣乘法", "5"],
            ["亂數、不重複抽籤（樂透）", "作業 6 樂透", "6"],
            ["排序：氣泡／選擇／插入", "物件函數.pdf 第 50–56 頁", "7"],
            ["函式定義、呼叫、回傳", "物件函數.pdf 第 1–5 頁", "8"],
            ["傳值 vs ref／out", "物件函數.pdf 第 6–38 頁", "9"],
            ["類別、欄位、屬性、static", "物件函數.pdf、數值與計算.pdf", "10"]]},
  {"t": "callout", "kind": "tip", "x": "<b>讀書路線（建議 3 輪）</b><br>第 1 輪：把章節 1→10 照順序讀完，每個互動區都玩過一次，建立「陣列長什麼樣子」的畫面感。<br>第 2 輪：只寫題庫，錯的題目點進去看詳解，錯題會自動進「弱點本」。<br>第 3 輪：考前 1–2 天看「弱點本 + 速查卡」，只複習還錯的。"},
  {"t": "callout", "kind": "warn", "x": "<b>考試形式（延續期中）</b><br>上機選擇題、開書考只收紙本、梅花座、13:30 後禁手機、桌面只能開考試網頁、不可提前離場。選擇題常見句型：「下列程式執行後 textBox1 顯示什麼？」「這段的錯誤在哪一行？」「要改成哪一行才會正確？」"},
  {"t": "p", "x": "本站每一章都有：<b>重點講解</b>（含程式碼與逐行解說）、<b>互動實驗</b>、<b>本章小測驗</b>。右上角會記錄你的進度，資料只存在你自己的瀏覽器（localStorage），換裝置不會同步。"}
 ]
},
{
 "id": "array-basic", "num": "1", "tag": "陣列",
 "title": "陣列基礎：宣告、初始化、索引",
 "blocks": [
  {"t": "p", "x": "陣列是「同一種型別、連續排列的一堆格子」。每個格子有自己的<b>索引</b>，<b>C# 的索引從 0 開始</b>，所以 5 個元素的陣列，索引是 0、1、2、3、4，<b>沒有 5</b>。"},
  {"t": "code", "cap": "四種宣告寫法（考試常考哪一種合法、哪一種會編譯錯誤）", "lang": "csharp",
   "src": """int[] a = { 1, 2, 3, 4, 5 };          // ① 宣告同時給值
int[] b = new int[5];                  // ② 只有大小，全部預設 0
int[] c = new int[5] { 1, 2, 3, 4, 5 }; // ③ 大小 + 值（數量要一致）
int[] d = new int[] { 1, 2, 3, 4, 5 };  // ④ 由值推算大小

// 錯誤示範（考試很愛考）
// int e[] = new int[5];        // ✗ C# 不寫在這裡
// int[] f = new int[];         // ✗ 沒有大小也沒有值"""},
  {"t": "table", "head": ["寫法", "元素個數", "內容"], "rows": [
    ["new int[5]", "5", "a[0]…a[4] 全部是 0"],
    ["{ 1, 2, 3 }", "3", "索引 0、1、2"],
    ["new string[3]", "3", "全部是 null"],
    ["new bool[2]", "2", "全部是 false"]]},
  {"t": "p", "x": "<b>陣列是參考型別</b>：變數裡存的是「指向那一排格子的位置」，所以 <code>int[] b = a;</code> 之後，a 和 b 是<b>同一份資料</b>，改 b 等於改 a。這點和期中的 int 變數（實值型別）完全不同，是必考陷阱。"},
  {"t": "code", "cap": "參考型別的證據", "lang": "csharp",
   "src": """int[] a = { 1, 2, 3 };
int[] b = a;        // b 和 a 指向同一份資料
b[0] = 99;
MessageBox.Show(a[0].ToString());   // 顯示 99，不是 1

int x = 5, y = x;   // 實值型別是複製一份
y = 7;              // x 仍然是 5"""},
  {"t": "table", "head": ["常數／屬性", "意思", "例子"], "rows": [
    ["a.Length", "元素<b>個數</b>（不是最大索引）", "長度 5 → 最大索引 4"],
    ["a[a.Length - 1]", "最後一個元素", "最常用的寫法"],
    ["Array.IndexOf(a, v)", "找 v 在第幾個位置，找不到回傳 -1", "找不到時<b>不是 0</b>"]]},
  {"t": "callout", "kind": "warn", "x": "<b>三個必考錯誤</b><br>① <code>a[5]</code> 用在 5 個元素的陣列 → <b>IndexOutOfRangeException（執行錯誤）</b>，不是編譯錯誤。<br>② <code>a.Length</code> 是 5，但迴圈寫 <code>i &lt;= a.Length</code> 就會越界，正確是 <code>i &lt; a.Length</code>。<br>③ 陣列一旦宣告大小就<b>不能改</b>，要動態長度得用 List。"},
  {"t": "widget", "kind": "array1d"},
  {"t": "key", "x": "索引 0 起、Length 是元素數、陣列是參考型別、越界是執行期錯誤。"}
 ]
},
{
 "id": "array-walk", "num": "2", "tag": "陣列",
 "title": "走訪陣列：for 與 foreach",
 "blocks": [
  {"t": "p", "x": "走訪＝把每個元素拿出來處理一次。有兩種寫法，考題最愛問「這兩個差在哪」。"},
  {"t": "code", "cap": "同一個陣列的兩種走訪", "lang": "csharp",
   "src": """int[] A = { 1, 2, 3, 4, 5 };

// ① for：拿得到索引，可以讀也可以改
for (int i = 0; i < A.Length; i++)
{
    textBox1.Text += A[i] + "\\r\\n";
    A[i] = A[i] * 2;              // 可以改元素
}

// ② foreach：只拿到值，拿不到索引，不能改元素
foreach (int n in A)
{
    textBox1.Text += n + "\\r\\n";
    // n = n * 2;   // ✗ 編譯錯誤：foreach 變數是唯讀
}"""},
  {"t": "table", "head": ["比較", "for", "foreach"], "rows": [
    ["拿得到索引嗎", "可以（i）", "不行"],
    ["能修改元素嗎", "可以 A[i] = …", "不行（唯讀）"],
    ["適合", "需要位置、要反轉、要跟別的元素比較", "單純把每個值讀出來"],
    ["起始條件", "自己寫 i = 0; i &lt; A.Length", "自動跑完所有元素"]]},
  {"t": "code", "cap": "考型：這段的輸出是什麼？", "lang": "csharp",
   "src": """int[] A = { 3, 1, 4, 1, 5 };
int sum = 0;
foreach (int v in A)
{
    if (v % 2 == 1) sum += v;
}
textBox1.Text = sum.ToString();    // 3+1+1+5 = 10"""},
  {"t": "callout", "kind": "tip", "x": "<b>判斷技巧</b>：看到 <code>foreach</code> 先問「有沒有用到索引」。如果有（例如 <code>A[i+1]</code>、<code>A[A.Length-1-i]</code>），就只能用 <code>for</code>。"},
  {"t": "widget", "kind": "loopwalk"},
  {"t": "key", "x": "foreach 唯讀、無索引；要改值或要位置就用 for。"}
 ]
},
{
 "id": "array-patterns", "num": "3", "tag": "陣列",
 "title": "一維陣列六大題型（考題最多從這裡出）",
 "blocks": [
  {"t": "p", "x": "選擇題幾乎都是這六種的變形。每一種都背「起手式」，考場上直接套。"},
  {"t": "h3", "x": "① 加總與平均"},
  {"t": "code", "lang": "csharp", "src": """int sum = 0;
for (int i = 0; i < A.Length; i++) sum += A[i];
double avg = (double)sum / A.Length;   // 注意：不轉型會整數除法"""},
  {"t": "h3", "x": "② 最大值／最小值（起手式是「先假設第一個最大」）"},
  {"t": "code", "lang": "csharp", "src": """int max = A[0];
for (int i = 1; i < A.Length; i++)     // 從 1 開始，因為 A[0] 已經是候選
{
    if (A[i] > max) max = A[i];
}"""},
  {"t": "h3", "x": "③ 計數（有幾個及格、幾個偶數）"},
  {"t": "code", "lang": "csharp", "src": """int count = 0;
foreach (int s in A)
{
    if (s >= 60) count++;
}"""},
  {"t": "h3", "x": "④ 找值（找到就 break，或記位置）"},
  {"t": "code", "lang": "csharp", "src": """int pos = -1;
for (int i = 0; i < A.Length; i++)
{
    if (A[i] == target) { pos = i; break; }
}
// pos == -1 代表找不到（不要用 0 當「找不到」）"""},
  {"t": "h3", "x": "⑤ 反轉（頭尾交換，跑到一半就停）"},
  {"t": "code", "lang": "csharp", "src": """for (int i = 0; i < A.Length / 2; i++)
{
    int t = A[i];
    A[i] = A[A.Length - 1 - i];
    A[A.Length - 1 - i] = t;
}"""},
  {"t": "h3", "x": "⑥ 費氏數列（前兩項相加）"},
  {"t": "code", "lang": "csharp", "src": """int[] f = new int[10];
f[0] = 0; f[1] = 1;
for (int i = 2; i < f.Length; i++)
    f[i] = f[i - 1] + f[i - 2];
// 0,1,1,2,3,5,8,13,21,34"""},
  {"t": "callout", "kind": "warn", "x": "<b>最高頻錯誤</b>：求平均忘了轉型。A 是 <code>int[]</code> 時，<code>sum / A.Length</code> 會做<b>整數除法</b>（17/5 = 3，不是 3.4）。寫成 <code>(double)sum / A.Length</code> 才會得到 3.4。"},
  {"t": "trace", "cap": "追蹤示範：A = {3, 1, 4, 1, 5}，求 max",
   "cols": ["i", "A[i]", "max（判斷後）"],
   "rows": [["起始", "—", "3（= A[0]）"], ["1", "1", "3（1 > 3？否）"], ["2", "4", "4（4 > 3？是）"],
            ["3", "1", "4（1 > 4？否）"], ["4", "5", "5（5 > 4？是）"]]},
  {"t": "widget", "kind": "minimax"},
  {"t": "key", "x": "六大題型的起手式背熟，題目再怎麼變都是這六個的組合。"}
 ]
},
{
 "id": "array-2d", "num": "4", "tag": "陣列",
 "title": "二維陣列：先列後行",
 "blocks": [
  {"t": "p", "x": "二維陣列像表格：有<b>列（row）</b>和<b>行（column）</b>。存取寫 <code>A[列, 行]</code>，而且一樣<b>從 0 開始</b>。考試最愛考的兩件事：<b>維度順序</b>和 <b>Length vs GetLength</b>。"},
  {"t": "code", "cap": "宣告與存取", "lang": "csharp",
   "src": """int[,] A = new int[3, 4];        // 3 列 4 行，共 12 個元素
int[,] B = { { 1, 2, 3 },
             { 4, 5, 6 } };      // 2 列 3 行
B[0, 2];    // 1
B[1, 0];    // 4
B[1, 2];    // 6

A.GetLength(0);   // 3 → 列數
A.GetLength(1);   // 4 → 行數
A.Length;         // 12 → 全部元素數（列×行）
A.Rank;           // 2 → 維度數"""},
  {"t": "code", "cap": "雙層迴圈走訪（外層列、內層行）", "lang": "csharp",
   "src": """for (int i = 0; i < B.GetLength(0); i++)      // 列
{
    for (int j = 0; j < B.GetLength(1); j++)  // 行
    {
        textBox1.Text += B[i, j] + " ";
    }
    textBox1.Text += "\\r\\n";                  // 每一列印完換行
}"""},
  {"t": "table", "head": ["寫法", "對 3×4 的二維陣列", "常見誤解"], "rows": [
    ["A.Length", "12", "常被誤認成列數"],
    ["A.GetLength(0)", "3", "列數"],
    ["A.GetLength(1)", "4", "行數"],
    ["A.GetLength(2)", "執行錯誤", "沒有第 3 個維度"],
    ["foreach (int v in A)", "跑 12 次", "順序是列優先（左到右、上到下）"]]},
  {"t": "callout", "kind": "warn", "x": "<b>最常見的錯</b>：把 <code>A.Length</code> 當成列數寫進外層迴圈 → 迴圈多跑 3 倍且越界。外層一律用 <code>GetLength(0)</code>，內層用 <code>GetLength(1)</code>。<b>另外 <code>int[,]</code> 和 <code>int[][]</code> 是不同東西</b>：前者是真二維，後者是「陣列的陣列」（不規則陣列）。"},
  {"t": "widget", "kind": "array2d"},
  {"t": "key", "x": "[列, 行] 先列後行；Length 是總數；列數 GetLength(0)、行數 GetLength(1)。"}
 ]
},
{
 "id": "array-jagged", "num": "5", "tag": "陣列",
 "title": "不規則陣列（jagged array）",
 "blocks": [
  {"t": "p", "x": "<code>int[][]</code> 是「每個元素本身又是一個陣列」，所以每一列長度可以不同。宣告要用 <b>兩個 new</b>。"},
  {"t": "code", "lang": "csharp", "src": """int[][] J = new int[3][];      // 3 列，但每列還沒配置
J[0] = new int[2];             // 第 0 列放 2 個
J[1] = new int[4];
J[2] = new int[3];
J[1][2] = 99;                  // 第 1 列的第 2 個

// 直接給值
int[][] K = { new int[] { 1, 2 },
              new int[] { 3, 4, 5 } };

// 走訪：外層用 Length、內層用該列的 Length
for (int i = 0; i < K.Length; i++)
    for (int j = 0; j < K[i].Length; j++)
        textBox1.Text += K[i][j] + " "; """},
  {"t": "table", "head": ["寫法", "意思", "能不能每列不同長"], "rows": [
    ["int[,] A", "真正的二維陣列（矩形）", "不行，固定 列×行"],
    ["int[][] A", "陣列的陣列（jagged）", "可以"],
    ["A[i, j]", "二維陣列的存取", "—"],
    ["A[i][j]", "jagged 的存取", "—"]]},
  {"t": "callout", "kind": "warn", "x": "<code>int[][] J = new int[3][4];</code> 是<b>錯的</b>（編譯錯誤）。jagged 只能先給列數，每列再用 <code>new int[n]</code> 配。"},
  {"t": "key", "x": "int[,] 是矩形；int[][] 是陣列的陣列，內層長度各自不同。"}
 ]
},
{
 "id": "matrix", "num": "6", "tag": "應用",
 "title": "矩陣運算：相加、轉置、乘法（作業 7）",
 "blocks": [
  {"t": "p", "x": "作業 7 考的是<b>矩陣乘法</b>。它比相加難，因為有三層迴圈和一個「乘再加」的累加規則。矩陣乘法能不能做，只看一件事：<b>前一個的行數 = 後一個的列數</b>。"},
  {"t": "table", "head": ["運算", "條件", "結果大小"], "rows": [
    ["相加 A + B", "兩矩陣大小完全相同", "同大小"],
    ["轉置 Aᵗ", "無條件", "行、列互換（m×n → n×m）"],
    ["相乘 A × B", "A 的行數 = B 的列數", "A 的列數 × B 的行數"]]},
  {"t": "code", "cap": "矩陣相加", "lang": "csharp", "src": """int[,] C = new int[2, 3];
for (int i = 0; i < 2; i++)
    for (int j = 0; j < 3; j++)
        C[i, j] = A[i, j] + B[i, j];"""},
  {"t": "code", "cap": "轉置", "lang": "csharp", "src": """int[,] T = new int[3, 2];        // 注意行列互換
for (int i = 0; i < 2; i++)
    for (int j = 0; j < 3; j++)
        T[j, i] = A[i, j];"""},
  {"t": "code", "cap": "矩陣乘法（三層迴圈，第三層是「乘再加」）", "lang": "csharp",
   "src": """// A 是 m×n，B 是 n×p，結果 C 是 m×p
int[,] C = new int[m, p];
for (int i = 0; i < m; i++)          // C 的列
{
    for (int j = 0; j < p; j++)      // C 的行
    {
        int sum = 0;                  // 每算一格都要歸零
        for (int k = 0; k < n; k++)   // 共同維度
        {
            sum += A[i, k] * B[k, j];
        }
        C[i, j] = sum;
    }
}"""},
  {"t": "trace", "cap": "手算示範：A(2×2) × B(2×3) 的第一格與第二格",
   "cols": ["要算的格子", "展開式", "結果"],
   "rows": [["C[0,0]", "A[0,0]*B[0,0] + A[0,1]*B[1,0] = 1*7 + 2*9", "25"],
            ["C[0,1]", "A[0,0]*B[0,1] + A[0,1]*B[1,1] = 1*8 + 2*10", "28"],
            ["C[0,2]", "A[0,0]*B[0,2] + A[0,1]*B[1,2] = 1*9 + 2*11", "31"],
            ["C[1,0]", "A[1,0]*B[0,0] + A[1,1]*B[1,0] = 3*7 + 4*9", "57"]]},
  {"t": "p", "x": "<b>口訣</b>：C 的第 (i, j) 格 = 「A 的第 i 列」和「B 的第 j 行」對應相乘後加總。所以 A 的第 i 列要橫著走（k 變動），B 的第 j 行要豎著走（k 變動）。"},
  {"t": "callout", "kind": "warn", "x": "<b>三個必錯點</b><br>① 迴圈順序寫成 <code>C[i,j] += A[i,j]*B[i,j]</code> → 那是「元素相乘」不是矩陣乘法。<br>② <code>sum</code> 宣告在最外層 → 上一格的結果會累加進來，答案愈來愈大。<br>③ 維度放錯：<code>new int[p, m]</code> 或內層跑 <code>p</code> 次 → 越界或答案錯位。"},
  {"t": "widget", "kind": "matrixmul"},
  {"t": "key", "x": "相乘條件 A行=B列；結果 m×p；第三層迴圈做「乘再加」，sum 要歸零。"}
 ]
},
{
 "id": "random", "num": "7", "tag": "應用",
 "title": "亂數與不重複抽籤（作業 6 樂透）",
 "blocks": [
  {"t": "p", "x": "樂透的重點不是 Random，而是<b>「怎麼確認沒重複」</b>。三種寫法都要會，考題會直接問「這段會不會抽到重複的號碼」。"},
  {"t": "code", "cap": "Random 基本用法", "lang": "csharp", "src": """Random rnd = new Random();       // 放在迴圈外，只建一次
int n = rnd.Next(1, 50);         // 1 ≤ n < 50 → 1~49
int m = rnd.Next(49) + 1;        // 0~48 加 1 → 1~49
// rnd.Next(1, 50) 的 50 取不到，這是必考點"""},
  {"t": "code", "cap": "寫法 A：抽到重複就重抽（while 檢查）", "lang": "csharp",
   "src": """int[] lotto = new int[6];
Random rnd = new Random();
for (int i = 0; i < 6; i++)
{
    int n;
    bool dup;
    do
    {
        n = rnd.Next(1, 50);
        dup = false;
        for (int j = 0; j < i; j++)        // 只跟已抽過的比
            if (lotto[j] == n) { dup = true; break; }
    } while (dup);
    lotto[i] = n;
}"""},
  {"t": "code", "cap": "寫法 B：洗牌法（1~49 洗牌後取前 6 個）", "lang": "csharp",
   "src": """int[] pool = new int[49];
for (int i = 0; i < pool.Length; i++) pool[i] = i + 1;

Random rnd = new Random();
for (int i = pool.Length - 1; i > 0; i--)   // Fisher–Yates 洗牌
{
    int k = rnd.Next(0, i + 1);
    int t = pool[i]; pool[i] = pool[k]; pool[k] = t;
}
// 取 pool[0] ~ pool[5]，保證不重複"""},
  {"t": "table", "head": ["寫法", "優點", "考題常見問法"], "rows": [
    ["A 重抽法", "直覺、程式短", "「最多會抽幾次？」「少了 dup 檢查會怎樣？」"],
    ["B 洗牌法", "效率穩定、保證不重複", "「為什麼要從陣列尾端往前做？」"],
    ["C 標記法（用 bool[50]）", "最快的檢查", "「用哪個陣列記錄號碼抽過沒？」"]]},
  {"t": "callout", "kind": "warn", "x": "<b>陷阱</b>：<code>Random rnd = new Random();</code> 寫在迴圈<b>裡面</b>，會因為時間種子相同而一直抽到同一個數字（看起來像「壞掉」）。此外 <code>rnd.Next(1, 50)</code> 的<b>上限取不到</b>，要抽到 49 就得寫 50。"},
  {"t": "widget", "kind": "lotto"},
  {"t": "key", "x": "Next 上限取不到；Random 建一次就好；不重複用「重抽檢查」或「洗牌」。"}
 ]
},
{
 "id": "sort", "num": "8", "tag": "演算法",
 "title": "排序三兄弟：氣泡、選擇、插入",
 "blocks": [
  {"t": "p", "x": "三種排序都是雙層迴圈，差別在<b>「每次拿誰跟誰比」</b>。選擇題考法：給一段程式問執行完的結果、問交換幾次、問迴圈跑幾次、問哪一行拿掉會壞掉。"},
  {"t": "code", "cap": "氣泡排序：相鄰兩兩比較，大的往後推", "lang": "csharp",
   "src": """void bubble_sort(int[] s, int len)
{
    int i, j, temp;
    for (i = 0; i < len - 1; i++)              // 跑 len-1 輪
        for (j = 0; j < len - 1 - i; j++)      // 每輪少比一個
            if (s[j] > s[j + 1])               // 左邊比右邊大就交換
            {
                temp = s[j]; s[j] = s[j + 1]; s[j + 1] = temp;
            }
}"""},
  {"t": "code", "cap": "選擇排序：每輪找最小值，換到前面", "lang": "csharp",
   "src": """void selection_sort(int[] a, int len)
{
    int i, j, temp;
    for (i = 0; i < len - 1; i++)
    {
        int min = i;                            // 先假設自己在最小
        for (j = i + 1; j < len; j++)
            if (a[j] < a[min]) min = j;         // 找到更小的就記位置
        if (min != i)                           // 真正需要才交換
        {
            temp = a[min]; a[min] = a[i]; a[i] = temp;
        }
    }
}"""},
  {"t": "code", "cap": "插入排序：像整理撲克牌", "lang": "csharp",
   "src": """void insertion_sort(int[] a, int len)
{
    for (int i = 1; i < len; i++)
    {
        int key = a[i];            // 抽出來的那張牌
        int j = i - 1;
        while (j >= 0 && a[j] > key)   // 比 key 大的往後搬
        {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;            // 插進空位
    }
}"""},
  {"t": "trace", "cap": "氣泡排序追蹤：{5, 3, 8, 1} 第一輪",
   "cols": ["j", "比較", "交換後陣列"],
   "rows": [["0", "5 > 3 → 是", "{3, 5, 8, 1}"], ["1", "5 > 8 → 否", "{3, 5, 8, 1}"],
            ["2", "8 > 1 → 是", "{3, 5, 1, 8}"]]},
  {"t": "table", "head": ["比較項目", "氣泡", "選擇", "插入"], "rows": [
    ["每輪在做什麼", "相鄰比較、大的往後", "找最小值換到前面", "抓一個往前插"],
    ["交換次數", "最多（可能每步都換）", "最少（每輪最多 1 次）", "靠搬移，不靠交換"],
    ["最快情況", "已排序仍跑滿", "已排序仍跑滿", "已排序只需 n-1 次比較"],
    ["內層起始", "j = 0", "j = i + 1", "j = i - 1（往前）"]]},
  {"t": "callout", "kind": "warn", "x": "<b>必考細節</b>：交換三個步驟一定要用暫存變數 <code>temp</code>；直接寫 <code>s[j] = s[j+1]; s[j+1] = s[j];</code> 會讓兩個值變成一樣。另外氣泡內層的 <code>len - 1 - i</code> 拿掉 <code>- i</code> 仍然排得出來，只是多做白工（考題常問「效率差在哪」）。"},
  {"t": "widget", "kind": "sort"},
  {"t": "key", "x": "交換要 temp；氣泡相鄰、選擇找最小、插入往前搬。"}
 ]
},
{
 "id": "func", "num": "9", "tag": "函式",
 "title": "函式：定義、呼叫、回傳",
 "blocks": [
  {"t": "p", "x": "函式（方法）＝把一段程式包起來取個名字，需要時呼叫。按鈕事件 <code>button1_Click</code> 本身就是一個函式。考試考「回傳值型別對不對」「參數怎麼傳」「呼叫後變數有沒有變」。"},
  {"t": "code", "cap": "有回傳值 vs 無回傳值", "lang": "csharp",
   "src": """// 有回傳值：宣告的型別不是 void，一定要 return
double computeArea(double x, double y)
{
    double area = x * y;
    return area;
}

// 無回傳值：void，不寫 return（或只寫 return;）
void hello(string name)
{
    MessageBox.Show("Hello," + name);
}

// 呼叫
double result = computeArea(3, 4);   // result = 12
hello("Mary");"""},
  {"t": "table", "head": ["名詞", "意思", "例子"], "rows": [
    ["參數 Parameter", "定義函式時宣告的變數", "<code>(double x, double y)</code> 裡的 x、y"],
    ["引數 Argument", "呼叫時實際傳進去的值", "<code>computeArea(3, 4)</code> 的 3、4"],
    ["回傳值", "return 送回來的結果", "<code>result = 12</code>"],
    ["void", "不回傳任何值", "只能寫 <code>return;</code>"]]},
  {"t": "code", "cap": "考型：哪一行編譯錯誤？", "lang": "csharp",
   "src": """int add(int a, int b)
{
    int c = a + b;
    // 少了 return c;   → 編譯錯誤 CS0161：「不是所有路徑都會傳回值」
}

void show(int n)
{
    return n;          // ✗ void 不能回傳值
}"""},
  {"t": "callout", "kind": "tip", "x": "<b>函式不能寫在另一個函式裡面</b>。所有自訂函式都要跟 <code>button1_Click</code> 同層（都在 class 內）。考題常故意把 <code>int isPrime(int n)</code> 縮排寫進按鈕事件裡，問「為什麼錯」。"},
  {"t": "key", "x": "有回傳就要 return；void 不能回傳值；函式不可巢狀定義。"}
 ]
},
{
 "id": "byvalue", "num": "10", "tag": "函式",
 "title": "傳值 vs 傳址（ref／out）— 最常考的一題",
 "blocks": [
  {"t": "p", "x": "這幾乎每次段考都會出一題：「呼叫這個函式後，a 印出來是多少？」記住一句話：<b>沒加 ref 就是複製一份，加 ref 就是共用同一個抽屜。</b>"},
  {"t": "code", "cap": "傳值：改的是副本", "lang": "csharp",
   "src": """int a = 10;
increaseByVal(a);
MessageBox.Show("a=" + a);        // 顯示 a=10（沒有變！）

void increaseByVal(int x)
{
    x = x + 1;                    // 只改到副本
}"""},
  {"t": "code", "cap": "傳址 ref：宣告與呼叫都要寫 ref", "lang": "csharp",
   "src": """int a = 10;
increaseByRef(ref a);
MessageBox.Show("a=" + a);        // 顯示 a=11

void increaseByRef(ref int x)
{
    x = x + 1;                    // 改的是原本那個變數
}"""},
  {"t": "code", "cap": "經典題：交換兩數", "lang": "csharp",
   "src": """int a = 10, b = 20;
swapByVal(a, b);      // 失敗：a=10, b=20
swapByRef(ref a, ref b);   // 成功：a=20, b=10

void swapByVal(int x, int y)
{
    int t = x; x = y; y = t;   // 只交換副本
}
void swapByRef(ref int x, ref int y)
{
    int t = x; x = y; y = t;   // 交換本尊
}"""},
  {"t": "table", "head": ["", "傳值（預設）", "ref", "out"], "rows": [
    ["加在哪裡", "不用加", "宣告＋呼叫都要 ref", "宣告＋呼叫都要 out"],
    ["傳進去的是", "值的複本", "變數的位址", "變數的位址"],
    ["函式內可先讀嗎", "可以", "可以（呼叫前必須先給值）", "<b>不行</b>（視為未指定）"],
    ["會改變外部變數嗎", "不會", "會", "會"],
    ["典型用途", "一般參數", "交換、遞增", "回傳多個結果（如 TryParse）"]]},
  {"t": "callout", "kind": "warn", "x": "<b>陣列是參考型別，不用 ref 也會被改！</b>  <code>void f(int[] a){ a[0] = 9; }</code> 呼叫後外面那個陣列的第 0 個元素真的變成 9，因為傳進去的是同一份資料的位址。「傳值/傳址」的差異只對<b>實值型別</b>（int、double、bool…）才看得出來。"},
  {"t": "widget", "kind": "refdemo"},
  {"t": "key", "x": "沒 ref＝副本（改不到外面）；ref 兩邊都要寫；陣列本來就是參考，不用 ref 也會變。"}
 ]
},
{
 "id": "class", "num": "11", "tag": "物件",
 "title": "類別、欄位、屬性與 static",
 "blocks": [
  {"t": "p", "x": "這一章考名詞的機率比考程式高：<b>欄位 vs 屬性、public vs private、static vs 實例</b>。看懂下面這個類別，題目都答得出來。"},
  {"t": "code", "cap": "一個標準的類別", "lang": "csharp",
   "src": """public class Student
{
    private string _name;        // 欄位（field）：真正存資料的地方
    public int Score;            // public 欄位，外部可直接改

    public string Name           // 屬性（property）：外面看起來像變數
    {
        get { return _name; }    // 讀取時執行
        set { _name = value; }   // 指定時執行（value 是關鍵字）
    }

    public Student(string name)  // 建構子：名稱與類別相同、沒有回傳型別
    {
        _name = name;
    }

    public string Show()         // 方法
    {
        return "姓名：" + _name;
    }
}"""},
  {"t": "code", "cap": "使用類別", "lang": "csharp",
   "src": """Student s = new Student("Mary");   // new 會呼叫建構子
s.Name = "Fiona";                  // 走 set
MessageBox.Show(s.Name);           // 走 get → Fiona
MessageBox.Show(s.Show());         // 呼叫方法"""},
  {"t": "table", "head": ["比較", "static（靜態）", "實例（instance）"], "rows": [
    ["怎麼存取", "用<b>類別名</b>：My.x", "要 new 物件：m.y"],
    ["需要物件嗎", "不需要", "需要"],
    ["共用嗎", "<b>所有物件共用一份</b>", "每個物件各有一份"],
    ["例子", "public static int count;", "public int score;"]]},
  {"t": "table", "head": ["存取層級", "誰可以用", "預設值"], "rows": [
    ["public", "任何地方", "—"],
    ["protected", "自己與衍生類別", "—"],
    ["private", "只有類別內部", "<b>類別成員預設 private</b>"],
    ["（struct 成員）", "—", "<b>結構成員預設 public</b>"]]},
  {"t": "callout", "kind": "warn", "x": "<b>常考三題</b>：① 屬性的 <code>set</code> 裡用的關鍵字是 <code>value</code>（不是 name）；② 建構子<b>沒有回傳型別</b>，寫了 void 就不是建構子；③ 外部要讀 private 欄位，只能透過 public 屬性。"},
  {"t": "key", "x": "欄位存資料、屬性包 get/set、建構子同名無型別、static 用類別名存取。"}
 ]
},
{
 "id": "traps", "num": "12", "tag": "總複習",
 "title": "期末最容易被扣分的 12 個陷阱",
 "blocks": [
  {"t": "p", "x": "這些都是「看得懂但會寫錯」的地方，考前掃一遍。"},
  {"t": "list", "items": [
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
    "<b><code>void</code> 不能 <code>return 值;</code></b>；非 void 的所有路徑都要 return。"]},
  {"t": "callout", "kind": "tip", "x": "<b>考場 30 秒自檢</b>：看到迴圈先問「跑幾次、從幾到幾、有沒有 <=」；看到陣列先問「索引範圍、Length 還 GetLength」；看到函式先問「有沒有 ref、有沒有 return」。"},
  {"t": "p", "x": "讀完這裡，直接去「題庫」實戰。錯的題目會自動累積在「弱點」頁，考前只看那裡就好。"}
 ]
}
]
