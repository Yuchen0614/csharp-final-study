// 由 build.py 自動產生，請勿手改
window.STUDY = {
 "meta": {
  "title": "C# 程式語言 · 期末衝刺",
  "subtitle": "1151 程式語言（光電二合）｜期末範圍：陣列 · 矩陣 · 亂數 · 排序 · 函式 · 類別",
  "updated": "2026-11-30",
  "notice": "期末考延續期中的出題方式：上機選擇題、開書考只收紙本。本網站內容依課程講義（陣列、物件函數）與作業 6、7 整理。"
 },
 "sections": [
  {
   "id": "plan",
   "num": "0",
   "tag": "導覽",
   "title": "期末範圍與讀書路線",
   "blocks": [
    {
     "t": "p",
     "x": "期中考的是 <b>Ch3 選擇結構 × Ch4 迴圈</b>（20 題上機選擇題、全部是「看程式碼判斷輸出/找錯」）。期末考延續同一個出題方式，範圍往後推到 <b>陣列、函式（物件方法）、矩陣與亂數應用</b>。這個網站就是照這條線做的。"
    },
    {
     "t": "table",
     "head": [
      "期末會考的東西",
      "來源",
      "本站章節"
     ],
     "rows": [
      [
       "一維陣列宣告、初始化、走訪",
       "陣列.pdf 第 1–8 頁",
       "1、2"
      ],
      [
       "二維陣列、Length／GetLength",
       "陣列.pdf 第 13–20 頁",
       "3、4"
      ],
      [
       "矩陣相加、轉置、乘法",
       "作業 7 矩陣乘法",
       "5"
      ],
      [
       "亂數、不重複抽籤（樂透）",
       "作業 6 樂透",
       "6"
      ],
      [
       "排序：氣泡／選擇／插入",
       "物件函數.pdf 第 50–56 頁",
       "7"
      ],
      [
       "函式定義、呼叫、回傳",
       "物件函數.pdf 第 1–5 頁",
       "8"
      ],
      [
       "傳值 vs ref／out",
       "物件函數.pdf 第 6–38 頁",
       "9"
      ],
      [
       "類別、欄位、屬性、static",
       "物件函數.pdf、數值與計算.pdf",
       "10"
      ]
     ]
    },
    {
     "t": "callout",
     "kind": "tip",
     "x": "<b>讀書路線（建議 3 輪）</b><br>第 1 輪：把章節 1→10 照順序讀完，每個互動區都玩過一次，建立「陣列長什麼樣子」的畫面感。<br>第 2 輪：只寫題庫，錯的題目點進去看詳解，錯題會自動進「弱點本」。<br>第 3 輪：考前 1–2 天看「弱點本 + 速查卡」，只複習還錯的。"
    },
    {
     "t": "callout",
     "kind": "warn",
     "x": "<b>考試形式（延續期中）</b><br>上機選擇題、開書考只收紙本、梅花座、13:30 後禁手機、桌面只能開考試網頁、不可提前離場。選擇題常見句型：「下列程式執行後 textBox1 顯示什麼？」「這段的錯誤在哪一行？」「要改成哪一行才會正確？」"
    },
    {
     "t": "p",
     "x": "本站每一章都有：<b>重點講解</b>（含程式碼與逐行解說）、<b>互動實驗</b>、<b>本章小測驗</b>。右上角會記錄你的進度，資料只存在你自己的瀏覽器（localStorage），換裝置不會同步。"
    }
   ]
  },
  {
   "id": "array-basic",
   "num": "1",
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
   "num": "2",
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
   "num": "3",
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
   "num": "4",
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
   "num": "5",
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
   "num": "6",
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
   "num": "7",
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
   "num": "8",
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
   "num": "9",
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
   "num": "10",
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
   "num": "11",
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
   "num": "12",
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
  }
 ],
 "quiz": [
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
   "id": "q01"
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
   "id": "q02"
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
   "id": "q03"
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
   "id": "q04"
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
   "id": "q05"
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
   "id": "q06"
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
   "id": "q07"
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
   "id": "q08"
  },
  {
   "sec": "array-walk",
   "lvl": 2,
   "type": "num",
   "q": "下面程式執行後，textBox1 顯示的數字是多少？",
   "answer": 10,
   "why": "奇數是 3、1、1、5，相加 = 10（4 是偶數不加）。",
   "code": "int[] A = { 3, 1, 4, 1, 5 };\nint sum = 0;\nforeach (int v in A)\n{\n    if (v % 2 == 1) sum += v;\n}\ntextBox1.Text = sum.ToString();",
   "id": "q09"
  },
  {
   "sec": "array-walk",
   "lvl": 1,
   "type": "tf",
   "q": "foreach 走訪陣列時，元素的處理順序是由索引 0 到最後一個。",
   "answer": true,
   "why": "foreach 是依存放順序（索引 0、1、2…）逐一取出。",
   "code": null,
   "id": "q10"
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
   "id": "q11"
  },
  {
   "sec": "array-patterns",
   "lvl": 2,
   "type": "num",
   "q": "A = { 1, 2 }，執行 <code>double avg = sum / A.Length;</code>（sum 為 int，值為 3）後 avg 是多少？",
   "answer": 1,
   "why": "整數除以整數會<b>截斷小數</b>：3 / 2 = 1。要得到 1.5 必須寫 <code>(double)sum / A.Length</code>。",
   "code": "int[] A = { 1, 2 };\nint sum = 0;\nfor (int i = 0; i < A.Length; i++) sum += A[i];\ndouble avg = sum / A.Length;",
   "id": "q12"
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
   "id": "q13"
  },
  {
   "sec": "array-patterns",
   "lvl": 3,
   "type": "num",
   "q": "<code>int[] f = new int[6]; f[0]=0; f[1]=1;</code> 用 f[i]=f[i-1]+f[i-2] 填滿，f[5] 是多少？",
   "answer": 5,
   "why": "數列為 0, 1, 1, 2, 3, 5 → f[5] = 5。",
   "code": null,
   "id": "q14"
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
   "id": "q15"
  },
  {
   "sec": "array-2d",
   "lvl": 1,
   "type": "num",
   "q": "<code>int[,] A = new int[3, 4];</code>，<code>A.Length</code> 是多少？",
   "answer": 12,
   "why": "Length 是<b>全部元素數</b> = 3 × 4 = 12（不是列數 3）。",
   "code": null,
   "id": "q16"
  },
  {
   "sec": "array-2d",
   "lvl": 1,
   "type": "num",
   "q": "同上，<code>A.GetLength(1)</code> 是多少？",
   "answer": 4,
   "why": "GetLength(0) 是列數（3），GetLength(1) 是行數（4）。",
   "code": null,
   "id": "q17"
  },
  {
   "sec": "array-2d",
   "lvl": 2,
   "type": "num",
   "q": "<code>int[,] B = { { 1, 2, 3 }, { 4, 5, 6 } };</code>，<code>B[1, 2]</code> 是多少？",
   "answer": 6,
   "why": "B[1, 2] 是第 1 列（第二列）、第 2 行（第三個）= 6。先列後行。",
   "code": null,
   "id": "q18"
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
   "id": "q19"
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
   "id": "q20"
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
   "id": "q21"
  },
  {
   "sec": "matrix",
   "lvl": 3,
   "type": "num",
   "q": "A = {{1,2,3},{4,5,6}}（2×3）、B = {{7,8},{9,10},{11,12}}（3×2），A×B 的 C[0,0] 是多少？",
   "answer": 58,
   "why": "C[0,0] = 1×7 + 2×9 + 3×11 = 7 + 18 + 33 = 58。規則是 A 第 0 列與 B 第 0 行對應相乘再加總。",
   "code": null,
   "id": "q22"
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
   "id": "q23"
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
   "id": "q24"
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
   "id": "q25"
  },
  {
   "sec": "random",
   "lvl": 1,
   "type": "num",
   "q": "<code>Random rnd = new Random();</code> 之後，<code>rnd.Next(1, 50)</code> 可能產生的最大值是多少？",
   "answer": 49,
   "why": "Next(a, b) 的範圍是 a ≤ x &lt; b，<b>上限取不到</b>，所以最大是 49。",
   "code": null,
   "id": "q26"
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
   "id": "q27"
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
   "id": "q28"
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
   "id": "q29"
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
   "id": "q30"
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
   "id": "q31"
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
   "id": "q32"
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
   "id": "q33"
  },
  {
   "sec": "sort",
   "lvl": 3,
   "type": "num",
   "q": "插入排序對<b>已經排序好</b>的 4 個元素陣列 { 1, 2, 3, 4 }，內層 while 總共會執行幾次？",
   "answer": 0,
   "why": "已排序時每個新元素都比自己左邊小嗎？不是 —— <code>a[j] &gt; key</code> 不成立，while 一次都不會進入，只做外層 3 次比較。",
   "code": null,
   "id": "q34"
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
   "id": "q35"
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
   "id": "q36"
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
   "id": "q37"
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
   "id": "q38"
  },
  {
   "sec": "byvalue",
   "lvl": 2,
   "type": "num",
   "q": "下面程式最後 MessageBox 顯示的 a 是多少？",
   "answer": 10,
   "why": "沒有加 ref 是傳值，函式改的是副本，外面的 a 不受影響。",
   "code": "int a = 10;\nincreaseByVal(a);\nMessageBox.Show(\"a=\" + a);\n\nvoid increaseByVal(int x) { x = x + 1; }",
   "id": "q39"
  },
  {
   "sec": "byvalue",
   "lvl": 2,
   "type": "num",
   "q": "下面程式最後 MessageBox 顯示的 a 是多少？",
   "answer": 11,
   "why": "有加 ref 是傳址，函式改的是原本那個變數，所以 a 從 10 變成 11。",
   "code": "int a = 10;\nincreaseByRef(ref a);\nMessageBox.Show(\"a=\" + a);\n\nvoid increaseByRef(ref int x) { x = x + 1; }",
   "id": "q40"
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
   "id": "q41"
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
   "id": "q42"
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
   "id": "q43"
  },
  {
   "sec": "byvalue",
   "lvl": 2,
   "type": "tf",
   "q": "out 參數和 ref 參數的差別之一是：out 的變數在傳入前不需要先設定值。",
   "answer": true,
   "why": "out 由函式負責指定值，所以呼叫前可以不初始化；ref 則必須先有值。",
   "code": null,
   "id": "q44"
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
   "id": "q45"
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
   "id": "q46"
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
   "id": "q47"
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
   "id": "q48"
  },
  {
   "sec": "traps",
   "lvl": 3,
   "type": "num",
   "q": "下面程式執行後 textBox1 顯示什麼？",
   "answer": 6,
   "why": "i 為 0、1、2 時 a[i] 依序是 1、2、3，加總 6；i = 3 時條件 i &lt; 3 不成立，迴圈結束（不會讀到 a[3]）。",
   "code": "int[] a = { 1, 2, 3, 4, 5 };\nint s = 0;\nfor (int i = 0; i < 3; i++) s += a[i];\ntextBox1.Text = s.ToString();",
   "id": "q49"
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
   "id": "q50"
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
   "id": "q51"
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
   "id": "q52"
  },
  {
   "sec": "traps",
   "lvl": 2,
   "type": "tf",
   "q": "把 <code>sum / count</code> 用在兩個 int 上，結果會自動變成有小數的 double。",
   "answer": false,
   "why": "整數相除結果仍是整數（小數被截斷）；要小數必須至少一邊轉成 double。",
   "code": null,
   "id": "q53"
  },
  {
   "sec": "traps",
   "lvl": 3,
   "type": "num",
   "q": "下面程式執行後，textBox2 顯示什麼？",
   "answer": 9,
   "why": "迴圈只跑 i = 0、1、2（i &lt; 3），sum = A[0]+A[1]+A[2] = 1+2+3 = 6；接著 <code>sum + A[2]</code> = 6 + 3 = <b>9</b>。",
   "code": "int[] A = { 1, 2, 3, 4 };\nint sum = 0;\nfor (int i = 0; i < 3; i++) sum += A[i];\ntextBox2.Text = (sum + A[2]).ToString();",
   "id": "q54"
  }
 ],
 "cards": [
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
