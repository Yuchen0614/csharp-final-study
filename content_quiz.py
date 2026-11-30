# -*- coding: utf-8 -*-
"""期末網站內容：題庫（type: choice / tf / num）"""

Q = []
def c(sec, lvl, q, opts, ans, why, code=None):
    Q.append({"sec": sec, "lvl": lvl, "type": "choice", "q": q, "options": opts,
              "answer": ans, "why": why, "code": code})

def t(sec, lvl, q, ans, why, code=None):
    Q.append({"sec": sec, "lvl": lvl, "type": "tf", "q": q, "answer": ans,
              "why": why, "code": code})

def n(sec, lvl, q, ans, why, code=None):
    Q.append({"sec": sec, "lvl": lvl, "type": "num", "q": q, "answer": ans,
              "why": why, "code": code})

# ---------------- 陣列基礎 ----------------
c("array-basic", 1, "執行 <code>int[] a = new int[5];</code> 之後，<code>a.Length</code> 是多少？",
  ["4", "5", "6", "編譯錯誤"], 1,
  "Length 是<b>元素個數</b>，new int[5] 就是 5 個元素；索引才是 0~4。")

c("array-basic", 1, "5 個元素的陣列，最後一個元素的索引是多少？",
  ["0", "4", "5", "A.Length"], 1,
  "索引從 0 開始，5 個元素是 0、1、2、3、4，最後一個是 4（= Length - 1）。")

c("array-basic", 2, "下面程式顯示什麼？",
  ["1", "9", "執行錯誤", "編譯錯誤"], 1,
  "陣列是參考型別，<code>b = a</code> 讓兩者指向同一份資料，所以改 b[0] 等於改 a[0]。",
  """int[] a = { 1, 2, 3 };
int[] b = a;
b[0] = 9;
MessageBox.Show(a[0].ToString());""")

c("array-basic", 2, "下列哪一行是<b>編譯錯誤</b>？",
  ["int[] a = { 1, 2, 3 };", "int[] b = new int[3];", "int c[] = new int[3];",
   "int[] d = new int[] { 1, 2, 3 };"], 2,
  "C# 的 <code>[]</code> 要放在型別後面（int[] c），不能寫在變數名後面（那是 Java／C 的寫法）。")

c("array-basic", 1, "<code>int[] a = new int[4];</code> 之後，<code>a[2]</code> 的值是多少？",
  ["null", "0", "1", "未定義"], 1,
  "數值型別陣列的新元素一律預設 0；bool 是 false、string／物件是 null。")

c("array-basic", 2, "陣列有 5 個元素，程式寫 <code>textBox1.Text = a[5].ToString();</code>，會發生什麼事？",
  ["編譯錯誤", "執行時丟出 IndexOutOfRangeException", "顯示 0", "顯示第 5 個元素"], 1,
  "索引 5 超出 0~4 的範圍。編譯器不會檢查索引值，所以是<b>執行期</b>錯誤 —— 這是段考最愛的區分題。")

# ---------------- 走訪 ----------------
c("array-walk", 2, "下面的迴圈哪裡有問題？",
  ["foreach 不能用在陣列上", "i &lt;= A.Length 會讓 i 等於 Length 而越界",
   "sum 應該宣告成 double", "A[i] 要寫成 A(i)"], 1,
  "i 最大會跑到 A.Length（= 5），但合法索引只到 4。條件要寫 <code>i &lt; A.Length</code>。",
  """int[] A = { 1, 2, 3, 4, 5 };
int sum = 0;
for (int i = 0; i <= A.Length; i++)
    sum += A[i];""")

c("array-walk", 2, "下列 foreach 迴圈哪一行會造成<b>編譯錯誤</b>？",
  ["foreach (int v in A)", "{", "    v = v * 2;", "}"], 2,
  "foreach 的迭代變數是<b>唯讀</b>，不能指定新值。要改元素只能用 for + A[i]。",
  """int[] A = { 1, 2, 3 };
foreach (int v in A)
{
    v = v * 2;
}""")

n("array-walk", 2, "下面程式執行後，textBox1 顯示的數字是多少？",
  10, "奇數是 3、1、1、5，相加 = 10（4 是偶數不加）。",
  """int[] A = { 3, 1, 4, 1, 5 };
int sum = 0;
foreach (int v in A)
{
    if (v % 2 == 1) sum += v;
}
textBox1.Text = sum.ToString();""")

t("array-walk", 1, "foreach 走訪陣列時，元素的處理順序是由索引 0 到最後一個。", True,
  "foreach 是依存放順序（索引 0、1、2…）逐一取出。")

# ---------------- 一維題型 ----------------
c("array-patterns", 2, "求最大值的迴圈為什麼從 i = 1 開始？",
  ["因為 A[0] 不存在", "因為 A[0] 已經放進 max 當初始候選", "從 0 開始會編譯錯誤", "只是習慣，沒有差別"], 1,
  "max 的起手式是 <code>int max = A[0];</code>，所以從 i=1 開始比即可。從 0 開始也不會錯，只是多做一次自己跟自己比。",
  """int max = A[0];
for (int i = 1; i < A.Length; i++)
    if (A[i] > max) max = A[i];""")

n("array-patterns", 2, "A = { 1, 2 }，執行 <code>double avg = sum / A.Length;</code>（sum 為 int，值為 3）後 avg 是多少？",
  1, "整數除以整數會<b>截斷小數</b>：3 / 2 = 1。要得到 1.5 必須寫 <code>(double)sum / A.Length</code>。",
  """int[] A = { 1, 2 };
int sum = 0;
for (int i = 0; i < A.Length; i++) sum += A[i];
double avg = sum / A.Length;""")

c("array-patterns", 3, "反轉陣列的迴圈為什麼只跑到 <code>A.Length / 2</code>？",
  ["因為後半段是空的", "頭尾已交換過，跑到一半就全部換完了",
   "跑完整圈會編譯錯誤", "為了節省記憶體"], 1,
  "i=0 換最後一個、i=1 換倒數第二個…跑到中間時全部換完；跑完整圈會把剛換好的再換回去（等於沒換）。")

n("array-patterns", 3, "<code>int[] f = new int[6]; f[0]=0; f[1]=1;</code> 用 f[i]=f[i-1]+f[i-2] 填滿，f[5] 是多少？",
  5, "數列為 0, 1, 1, 2, 3, 5 → f[5] = 5。")

c("array-patterns", 2, "「找出值在第幾個位置，找不到回傳 −1」的程式，<code>pos</code> 應該初始化成多少？",
  ["0", "-1", "1", "A.Length"], 1,
  "0 是合法索引，用 0 當「找不到」會誤判。用 −1 才不會跟「在第 0 個位置」混淆。")

# ---------------- 二維 ----------------
n("array-2d", 1, "<code>int[,] A = new int[3, 4];</code>，<code>A.Length</code> 是多少？",
  12, "Length 是<b>全部元素數</b> = 3 × 4 = 12（不是列數 3）。")

n("array-2d", 1, "同上，<code>A.GetLength(1)</code> 是多少？",
  4, "GetLength(0) 是列數（3），GetLength(1) 是行數（4）。")

n("array-2d", 2, "<code>int[,] B = { { 1, 2, 3 }, { 4, 5, 6 } };</code>，<code>B[1, 2]</code> 是多少？",
  6, "B[1, 2] 是第 1 列（第二列）、第 2 行（第三個）= 6。先列後行。")

c("array-2d", 2, "走訪 3×4 的二維陣列，外層迴圈寫 <code>for (int i = 0; i &lt; A.Length; i++)</code> 會怎樣？",
  ["正常跑 3 次", "正常跑 12 次", "執行到 i=3 時丟出 IndexOutOfRangeException", "編譯錯誤"], 2,
  "A.Length 是 12，但第一維只有 3 列；i 跑到 3 就超出列範圍。外層要用 <code>GetLength(0)</code>。")

c("array-2d", 3, "關於 <code>int[,]</code> 與 <code>int[][]</code>，哪個敘述正確？",
  ["兩者完全相同", "int[,] 是矩形二維陣列，int[][] 是陣列的陣列（每列可不同長）",
   "int[][] 的 Length 是總元素數", "int[,] 可以用 new int[3][4] 宣告"], 1,
  "<code>new int[3][4]</code> 是錯誤寫法；jagged 只能先給列數，再逐列 <code>new int[n]</code>。")

# ---------------- 矩陣 ----------------
c("matrix", 2, "A 是 2×3、B 是 3×4，A × B 的結果是幾乘幾？",
  ["2×4", "3×3", "2×3", "不能相乘"], 0,
  "條件是 A 的行數（3）= B 的列數（3），結果大小 = A 的列數 × B 的行數 = 2×4。")

n("matrix", 3, "A = {{1,2,3},{4,5,6}}（2×3）、B = {{7,8},{9,10},{11,12}}（3×2），A×B 的 C[0,0] 是多少？",
  58, "C[0,0] = 1×7 + 2×9 + 3×11 = 7 + 18 + 33 = 58。規則是 A 第 0 列與 B 第 0 行對應相乘再加總。")

c("matrix", 3, "矩陣乘法的程式把 <code>int sum = 0;</code> 寫在最外層迴圈外面，會造成什麼結果？",
  ["完全沒有影響", "每一格都正確", "前面的結果會一直累加，答案愈來愈大",
   "編譯錯誤"], 2,
  "sum 是「每一格」的暫存值，必須在算每一格之前歸零；放在外層就變成跨格累計。",
  """int sum = 0;                       // ✗ 位置錯
for (int i = 0; i < m; i++)
    for (int j = 0; j < p; j++)
    {
        for (int k = 0; k < n; k++)
            sum += A[i, k] * B[k, j];
        C[i, j] = sum;
    }""")

c("matrix", 2, "要把 A（2×3）轉置成 T（3×2），正確的指定是哪一行？",
  ["T[i, j] = A[i, j];", "T[j, i] = A[i, j];", "T[i, j] = A[j, i];", "T[j, i] = A[j, i];"], 1,
  "轉置就是行列互換：A 的 (i, j) 搬到 T 的 (j, i)。")

c("matrix", 2, "A 是 2×3、B 是 2×3，能不能直接做 A × B？",
  ["可以，結果 2×3", "可以，結果 3×3", "不行，A 的行數 3 ≠ B 的列數 2",
   "不行，因為兩者大小相同"], 2,
  "大小相同只代表可以相加；相乘要看 A 的行數是否等於 B 的列數。")

# ---------------- 亂數 ----------------
n("random", 1, "<code>Random rnd = new Random();</code> 之後，<code>rnd.Next(1, 50)</code> 可能產生的最大值是多少？",
  49, "Next(a, b) 的範圍是 a ≤ x &lt; b，<b>上限取不到</b>，所以最大是 49。")

c("random", 3, "把 <code>new Random()</code> 寫在迴圈裡面，最可能的結果是什麼？",
  ["每次抽到的數字都不同，正常", "常常抽到同一個數字（因為時間種子太接近）",
   "編譯錯誤", "每次都會丟出例外"], 1,
  "Random 以時間當種子，迴圈瞬間執行時種子幾乎相同 → 產生相同的序列。正確做法是在迴圈外宣告一次。")

c("random", 3, "抽籤程式要檢查「新號碼是否已抽過」，內層迴圈為什麼是 <code>j &lt; i</code>？",
  ["因為 j 不能等於 i", "只跟<b>已經抽過的前 i 個</b>比，後面的格子還是 0 不用比",
   "為了加快執行速度", "i &lt; j 才對，寫錯了"], 1,
  "目前只抽到第 i-1 個，所以只需比對 lotto[0] ~ lotto[i-1]；比到後面會跟尚未填值的 0 比較，造成誤判。",
  """for (int i = 0; i < 6; i++)
{
    int n;
    bool dup;
    do
    {
        n = rnd.Next(1, 50);
        dup = false;
        for (int j = 0; j < i; j++)
            if (lotto[j] == n) { dup = true; break; }
    } while (dup);
    lotto[i] = n;
}""")

c("random", 1, "<code>rnd.Next(6)</code> 可能產生的數字範圍是？",
  ["1 ~ 6", "0 ~ 5", "0 ~ 6", "1 ~ 5"], 1,
  "只給一個參數代表 <code>Next(0, 6)</code>，範圍 0 ≤ x &lt; 6，即 0~5。要 1~6 得寫 <code>rnd.Next(1, 7)</code>。")

# ---------------- 排序 ----------------
c("sort", 3, "氣泡排序對 { 5, 3, 8, 1 } 做完<b>第一輪</b>（i = 0）後，陣列變成？",
  ["{ 1, 3, 5, 8 }", "{ 3, 5, 1, 8 }", "{ 3, 5, 8, 1 }", "{ 5, 3, 1, 8 }"], 1,
  "j=0：5>3 交換 → 3,5,8,1；j=1：5>8 不換；j=2：8>1 交換 → 3,5,1,8。第一輪只保證最大值 8 到位。")

c("sort", 3, "選擇排序對 { 5, 3, 8, 1 } 做完第一輪（i = 0）後，陣列變成？",
  ["{ 3, 5, 8, 1 }", "{ 1, 3, 8, 5 }", "{ 1, 5, 3, 8 }", "{ 1, 8, 3, 5 }"], 1,
  "i=0 時先在 j=1~3 找最小值：3 &lt; 5 記住位置 1；1 &lt; 3 改成位置 3；最後把 a[0] 與 a[3] 交換 → 1,3,8,5。")

c("sort", 2, "交換兩個變數時為什麼需要 <code>temp</code>？",
  ["C# 規定要宣告三個變數", "因為第一個指定會蓋掉原本的值，另一個值就消失了",
   "為了讓程式比較快", "其實不需要，直接互相指定就好"], 1,
  "寫 <code>s[j] = s[j+1]; s[j+1] = s[j];</code> 時，第一步就把 s[j] 蓋掉，第二步再把同一個值寫回去，結果兩格都一樣。",
  """temp = s[j];
s[j] = s[j + 1];
s[j + 1] = temp;""")

c("sort", 3, "氣泡排序內層寫 <code>j &lt; len - 1 - i</code> 而不是 <code>j &lt; len - 1</code>，主要目的是？",
  ["避免編譯錯誤", "每一輪後面已經排好的元素不用再比，減少比較次數",
   "讓最小值排到前面", "一定要這樣寫才能排序成功"], 1,
  "每做完一輪，最大的元素已經定位在尾端，內層因此少比一個。拿掉 <code>- i</code> 仍然排得出來，只是多做白工。")

n("sort", 3, "插入排序對<b>已經排序好</b>的 4 個元素陣列 { 1, 2, 3, 4 }，內層 while 總共會執行幾次？",
  0, "已排序時每個新元素都比自己左邊小嗎？不是 —— <code>a[j] &gt; key</code> 不成立，while 一次都不會進入，只做外層 3 次比較。")

# ---------------- 函式 ----------------
c("func", 2, "下面哪個敘述正確？",
  ["int 型別的函式可以沒有 return", "void 的函式可以 return 一個值",
   "有回傳值的函式，每條執行路徑都要 return", "函式可以定義在另一個函式裡面"], 2,
  "非 void 函式漏了 return，編譯器會報 CS0161；void 只能寫 <code>return;</code>；C# 不允許函式巢狀定義。",
  """int add(int a, int b)
{
    int c = a + b;
}""")

c("func", 1, "<code>computeArea(double x, double y)</code> 裡的 x、y 稱為什麼？",
  ["引數（argument）", "參數（parameter）", "回傳值", "欄位"], 1,
  "定義時宣告的叫<b>參數</b>；呼叫 <code>computeArea(3, 4)</code> 時傳進去的 3、4 才叫<b>引數</b>。")

c("func", 2, "<code>double area = computeArea(3, 4);</code> 其中 computeArea 宣告為 <code>int computeArea(int x, int y)</code>，會怎樣？",
  ["正常執行，area = 12", "隱含轉換，仍然可以執行", "編譯錯誤：int 不能隱含轉換成 double 以外的情況",
   "改成 double area = (double)computeArea(3, 4); 也一樣錯"], 1,
  "int 可以<b>隱含</b>轉成 double（小→大），所以這行其實合法，area 會是 12.0。反過來（double 給 int）才需要強制轉型。")

c("func", 3, "按鈕事件裡呼叫自訂函式，自訂函式應該寫在哪裡？",
  ["button1_Click 的大括號裡面", "class 內、button1_Click 的大括號外面",
   "class 外面（namespace 底下）", "隨便，兩者都可以"], 1,
  "C# 不允許函式巢狀定義，所以自訂函式要和 button1_Click 同層（都在 class 內）。",
  """private void button1_Click(object sender, EventArgs e)
{
    int r = isPrime(7);            // ✓ 這裡呼叫
}

int isPrime(int n)                 // ✓ 寫在外面、class 內
{
    // ...
    return 1;
}""")

# ---------------- 傳值／傳址 ----------------
n("byvalue", 2, "下面程式最後 MessageBox 顯示的 a 是多少？", 10,
  "沒有加 ref 是傳值，函式改的是副本，外面的 a 不受影響。",
  """int a = 10;
increaseByVal(a);
MessageBox.Show("a=" + a);

void increaseByVal(int x) { x = x + 1; }""")

n("byvalue", 2, "下面程式最後 MessageBox 顯示的 a 是多少？", 11,
  "有加 ref 是傳址，函式改的是原本那個變數，所以 a 從 10 變成 11。",
  """int a = 10;
increaseByRef(ref a);
MessageBox.Show("a=" + a);

void increaseByRef(ref int x) { x = x + 1; }""")

c("byvalue", 2, "用<b>傳值</b>的 swapByVal(a, b) 交換兩數，呼叫後 a、b 會怎樣？",
  ["成功交換", "維持原值不變", "a 變成 0", "編譯錯誤"], 1,
  "傳值交換的是副本，外面的 a、b 不會變。要用 <code>ref</code> 才能真的交換。")

c("byvalue", 3, "下面程式顯示什麼？",
  ["0", "9", "編譯錯誤", "執行錯誤"], 1,
  "陣列是<b>參考型別</b>，參數 a 和外面的 arr 指向同一份資料，所以不用 ref 也會改到外面的元素。",
  """int[] arr = { 0, 0, 0 };
setFirst(arr);
MessageBox.Show(arr[0].ToString());

void setFirst(int[] a) { a[0] = 9; }""")

c("byvalue", 3, "使用 <code>ref</code> 參數時，下列哪個敘述正確？",
  ["呼叫時不必寫 ref，只要宣告時寫", "宣告與呼叫都必須寫 ref，且呼叫前變數要先有值",
   "ref 變數在函式內不能改變", "ref 可以用在常數 const 上"], 1,
  "兩邊都要寫 ref；呼叫前必須初始化。若不想先給值，要用 <code>out</code>（函式內必須先指定才能讀）。")

t("byvalue", 2, "out 參數和 ref 參數的差別之一是：out 的變數在傳入前不需要先設定值。", True,
  "out 由函式負責指定值，所以呼叫前可以不初始化；ref 則必須先有值。")

# ---------------- 類別 ----------------
c("class", 2, "屬性的 set 區塊裡，代表「被指定的新值」的關鍵字是？",
  ["set", "value", "this", "return"], 1,
  "<code>set { _name = value; }</code> 中的 <code>value</code> 是隱含參數，代表外面指定進來的值。")

c("class", 2, "關於建構子，哪個敘述正確？",
  ["名稱可以和類別不同", "必須宣告回傳型別 void", "名稱與類別相同，且沒有回傳型別",
   "一個類別只能有一個建構子且不能有參數"], 2,
  "建構子名稱 = 類別名稱、<b>不寫回傳型別</b>（連 void 都不寫），可以有參數，也可以多載。",
  """public Student(string name)
{
    _name = name;
}""")

c("class", 2, "<code>public static int count;</code> 要怎麼存取？",
  ["先 new 物件再用 物件.count", "直接寫 count", "用類別名：類別.count", "只能透過屬性"], 2,
  "static 成員屬於類別本身，用類別名存取，不需要建立物件。")

c("class", 1, "類別成員沒有寫存取修飾詞時，預設是什麼？",
  ["public", "private", "protected", "internal"], 1,
  "類別成員預設 private；<b>結構（struct）成員</b>預設才是 public。")

# ---------------- 陷阱綜合 ----------------
n("traps", 3, "下面程式執行後 textBox1 顯示什麼？", 6,
  "i 為 0、1、2 時 a[i] 依序是 1、2、3，加總 6；i = 3 時條件 i &lt; 3 不成立，迴圈結束（不會讀到 a[3]）。",
  """int[] a = { 1, 2, 3, 4, 5 };
int s = 0;
for (int i = 0; i < 3; i++) s += a[i];
textBox1.Text = s.ToString();""")

c("traps", 3, "下面的程式何時會出錯？",
  ["編譯時", "執行到 i = 4 時", "執行到 i = 5 時", "不會出錯"], 2,
  "a 只有 5 個元素（索引 0~4），i = 5 時 A[5] 越界 → 執行期例外。",
  """int[] A = new int[5];
for (int i = 0; i <= 5; i++)
    A[i] = i;""")

c("traps", 2, "下列哪一行<b>不會</b>造成編譯錯誤？",
  ["int[] a = new int[3] { 1, 2 };", "int[] a = new int[];", "int[] a = new int[3];",
   "int a[] = new int[3];"], 2,
  "① 大小 3 卻只給 2 個值；② 完全沒給大小和值；④ 中括號位置錯。只有 ③ 合法。")

c("traps", 3, "下面程式哪裡錯了？",
  ["foreach 不能用 int", "i 從 0 開始會漏掉最後一個", "A[i + 1] 在 i = 最後一圈時越界",
   "應該用 while"], 2,
  "i 跑到 A.Length-1 時 A[i+1] 就是 A[Length]，越界。要比較相鄰元素，迴圈條件必須是 <code>i &lt; A.Length - 1</code>。",
  """int[] A = { 4, 7, 1 };
for (int i = 0; i < A.Length; i++)
    if (A[i] > A[i + 1])
        MessageBox.Show("下降");""")

t("traps", 2, "把 <code>sum / count</code> 用在兩個 int 上，結果會自動變成有小數的 double。", False,
  "整數相除結果仍是整數（小數被截斷）；要小數必須至少一邊轉成 double。")

# 兩題綜合追蹤（數值作答）
n("traps", 3, "下面程式執行後，textBox2 顯示什麼？", 9,
  "迴圈只跑 i = 0、1、2（i &lt; 3），sum = A[0]+A[1]+A[2] = 1+2+3 = 6；接著 <code>sum + A[2]</code> = 6 + 3 = <b>9</b>。",
  """int[] A = { 1, 2, 3, 4 };
int sum = 0;
for (int i = 0; i < 3; i++) sum += A[i];
textBox2.Text = (sum + A[2]).ToString();""")
