(function () {
  "use strict";

  // 知識王答題遊戲題庫：共 40 題，4 個類別各 10 題
  // answer 是正確選項在 options 中的位置，從 0 開始計算
  // 使用方式：把這個檔案的內容貼給 Antigravity，請它把 QUESTIONS 陣列整合進遊戲程式

  const QUESTIONS = [
    // ===== 生活常識 =====
    { category: "生活常識", difficulty: "簡單", question: "一打是幾個？", options: ["10 個", "12 個", "14 個", "20 個"], answer: 1, explanation: "一打（dozen）是 12 個，買雞蛋時常聽到。" },
    { category: "生活常識", difficulty: "簡單", question: "一年之中，哪一個月份的天數最少？", options: ["1 月", "2 月", "4 月", "6 月"], answer: 1, explanation: "2 月平年 28 天、閏年 29 天，是天數最少的月份。" },
    { category: "生活常識", difficulty: "普通", question: "冰箱冷藏室的建議溫度大約是幾度？", options: ["-18°C", "4°C", "15°C", "25°C"], answer: 1, explanation: "冷藏室建議維持在 4°C 左右，-18°C 是冷凍室的溫度。" },
    { category: "生活常識", difficulty: "簡單", question: "人體的正常體溫大約是幾度？", options: ["32°C", "34°C", "36.5°C", "39°C"], answer: 2, explanation: "人體正常體溫約在 36 到 37°C 之間。" },
    { category: "生活常識", difficulty: "簡單", question: "下列哪一項屬於資源回收？", options: ["用過的衛生紙", "寶特瓶", "果皮", "菸蒂"], answer: 1, explanation: "寶特瓶是塑膠類資源回收，衛生紙和果皮不能回收。" },
    { category: "生活常識", difficulty: "簡單", question: "在台灣，火災或需要救護車時要打哪個電話？", options: ["104", "110", "119", "165"], answer: 2, explanation: "119 是消防和救護電話，110 是報警電話，165 是反詐騙專線。" },
    { category: "生活常識", difficulty: "簡單", question: "一公斤等於幾公克？", options: ["100 公克", "500 公克", "1000 公克", "10000 公克"], answer: 2, explanation: "1 公斤 = 1000 公克。" },
    { category: "生活常識", difficulty: "普通", question: "牙醫建議每次刷牙至少要刷幾分鐘？", options: ["30 秒", "1 分鐘", "2 分鐘", "5 分鐘"], answer: 2, explanation: "建議每次刷牙至少 2 分鐘，才能把牙齒各面刷乾淨。" },
    { category: "生活常識", difficulty: "簡單", question: "台灣的國慶日是幾月幾日？", options: ["1 月 1 日", "4 月 4 日", "8 月 8 日", "10 月 10 日"], answer: 3, explanation: "10 月 10 日是國慶日，也稱為雙十節。" },
    { category: "生活常識", difficulty: "普通", question: "用肥皂洗手時，建議至少搓洗幾秒？", options: ["5 秒", "10 秒", "20 秒", "60 秒"], answer: 2, explanation: "建議搓洗至少 20 秒，約唱兩次生日快樂歌的時間。" },

    // ===== 歷史地理 =====
    { category: "歷史地理", difficulty: "簡單", question: "台灣最高的山是哪一座？", options: ["雪山", "玉山", "合歡山", "阿里山"], answer: 1, explanation: "玉山海拔約 3952 公尺，是台灣最高峰。" },
    { category: "歷史地理", difficulty: "簡單", question: "日本的首都是哪裡？", options: ["大阪", "京都", "東京", "名古屋"], answer: 2, explanation: "東京是日本的首都，也是人口最多的城市。" },
    { category: "歷史地理", difficulty: "簡單", question: "世界上最大的海洋是哪一個？", options: ["大西洋", "印度洋", "北冰洋", "太平洋"], answer: 3, explanation: "太平洋面積最大，約占地球表面三分之一。" },
    { category: "歷史地理", difficulty: "普通", question: "埃及金字塔位於哪一條河流附近？", options: ["亞馬遜河", "尼羅河", "黃河", "多瑙河"], answer: 1, explanation: "古埃及文明沿著尼羅河發展，金字塔就建在河岸附近。" },
    { category: "歷史地理", difficulty: "普通", question: "第一次世界大戰是從哪一年開始的？", options: ["1905 年", "1914 年", "1929 年", "1939 年"], answer: 1, explanation: "第一次世界大戰於 1914 年爆發，1939 年開始的是第二次世界大戰。" },
    { category: "歷史地理", difficulty: "普通", question: "台灣最長的河流是哪一條？", options: ["淡水河", "高屏溪", "濁水溪", "大甲溪"], answer: 2, explanation: "濁水溪全長約 187 公里，是台灣最長的河流。" },
    { category: "歷史地理", difficulty: "困難", question: "目前世界上人口最多的國家是哪一個？", options: ["中國", "印度", "美國", "印尼"], answer: 1, explanation: "印度在 2023 年超越中國，成為人口最多的國家。" },
    { category: "歷史地理", difficulty: "簡單", question: "艾菲爾鐵塔位於哪一座城市？", options: ["倫敦", "羅馬", "巴黎", "柏林"], answer: 2, explanation: "艾菲爾鐵塔是法國巴黎的地標，建於 1889 年。" },
    { category: "歷史地理", difficulty: "普通", question: "中國古代修建長城的主要目的是什麼？", options: ["觀光旅遊", "防禦外敵入侵", "運送貨物", "灌溉農田"], answer: 1, explanation: "長城是古代的軍事防禦工程，用來抵禦北方外族入侵。" },
    { category: "歷史地理", difficulty: "簡單", question: "地球上面積最大的洲是哪一個？", options: ["非洲", "歐洲", "亞洲", "北美洲"], answer: 2, explanation: "亞洲面積最大，台灣就位於亞洲東部。" },

    // ===== 科學 =====
    { category: "科學", difficulty: "簡單", question: "水的化學式是什麼？", options: ["CO2", "O2", "H2O", "NaCl"], answer: 2, explanation: "一個水分子由 2 個氫原子和 1 個氧原子組成，所以是 H2O。" },
    { category: "科學", difficulty: "簡單", question: "地球的天然衛星是什麼？", options: ["太陽", "火星", "月球", "金星"], answer: 2, explanation: "月球繞著地球運行，是地球唯一的天然衛星。" },
    { category: "科學", difficulty: "普通", question: "植物行光合作用時，主要需要下列哪一項？", options: ["月光", "陽光", "風", "土壤中的鹽"], answer: 1, explanation: "光合作用需要陽光、二氧化碳和水，並產生氧氣。" },
    { category: "科學", difficulty: "普通", question: "人體最大的器官是什麼？", options: ["肝臟", "心臟", "皮膚", "大腦"], answer: 2, explanation: "皮膚覆蓋全身，是人體面積最大的器官。" },
    { category: "科學", difficulty: "簡單", question: "哪個器官負責把血液打到全身？", options: ["肝臟", "肺", "心臟", "腎臟"], answer: 2, explanation: "心臟像幫浦一樣，把血液輸送到全身各處。" },
    { category: "科學", difficulty: "困難", question: "光在真空中的速度大約是每秒幾公里？", options: ["3 萬公里", "30 萬公里", "300 萬公里", "3000 萬公里"], answer: 1, explanation: "光速約每秒 30 萬公里，是宇宙中最快的速度。" },
    { category: "科學", difficulty: "困難", question: "DNA 的中文全名是什麼？", options: ["核糖核酸", "去氧核糖核酸", "胺基酸", "脂肪酸"], answer: 1, explanation: "DNA 是去氧核糖核酸，儲存生物的遺傳資訊；RNA 才是核糖核酸。" },
    { category: "科學", difficulty: "普通", question: "下列哪一種動物是哺乳類？", options: ["鯊魚", "海豚", "企鵝", "章魚"], answer: 1, explanation: "海豚用肺呼吸、會哺乳，雖然住在海裡，但不是魚類。" },
    { category: "科學", difficulty: "困難", question: "地球大氣中含量最多的氣體是什麼？", options: ["氧氣", "二氧化碳", "氮氣", "氫氣"], answer: 2, explanation: "空氣中約 78% 是氮氣，氧氣約占 21%。" },
    { category: "科學", difficulty: "普通", question: "電腦的 CPU 主要負責什麼工作？", options: ["儲存檔案", "運算和處理指令", "顯示畫面", "連接網路"], answer: 1, explanation: "CPU 是電腦的大腦，負責運算和執行程式指令。" },

    // ===== 娛樂 =====
    { category: "娛樂", difficulty: "簡單", question: "奧運會每幾年舉辦一次？", options: ["2 年", "3 年", "4 年", "5 年"], answer: 2, explanation: "夏季奧運和冬季奧運都是每 4 年舉辦一次。" },
    { category: "娛樂", difficulty: "簡單", question: "足球比賽中，一隊同時上場的球員有幾人？", options: ["9 人", "10 人", "11 人", "12 人"], answer: 2, explanation: "足球一隊上場 11 人，包含 1 名守門員。" },
    { category: "娛樂", difficulty: "困難", question: "標準鋼琴共有幾個琴鍵？", options: ["76 個", "88 個", "96 個", "108 個"], answer: 1, explanation: "標準鋼琴有 88 個琴鍵，包含 52 個白鍵和 36 個黑鍵。" },
    { category: "娛樂", difficulty: "普通", question: "《哈利波特》系列小說的作者是誰？", options: ["J.K. 羅琳", "托爾金", "魯易斯", "史蒂芬·金"], answer: 0, explanation: "《哈利波特》是英國作家 J.K. 羅琳的作品。" },
    { category: "娛樂", difficulty: "簡單", question: "哆啦A夢最喜歡吃的食物是什麼？", options: ["蛋糕", "銅鑼燒", "布丁", "冰淇淋"], answer: 1, explanation: "哆啦A夢最愛銅鑼燒，常常因為銅鑼燒被收買。" },
    { category: "娛樂", difficulty: "簡單", question: "籃球比賽中，在三分線外投進一球得幾分？", options: ["1 分", "2 分", "3 分", "4 分"], answer: 2, explanation: "三分線外投進得 3 分，線內投進得 2 分，罰球得 1 分。" },
    { category: "娛樂", difficulty: "普通", question: "下列哪一種樂器通常有六條弦？", options: ["小提琴", "吉他", "烏克麗麗", "大提琴"], answer: 1, explanation: "標準吉他有六條弦，烏克麗麗是四條弦，小提琴也是四條弦。" },
    { category: "娛樂", difficulty: "普通", question: "台灣的金曲獎主要是表彰哪個領域的成就？", options: ["電影", "電視", "音樂", "文學"], answer: 2, explanation: "金曲獎是音樂獎項；電影是金馬獎，電視是金鐘獎。" },
    { category: "娛樂", difficulty: "簡單", question: "漫畫《航海王》的主角是誰？", options: ["漩渦鳴人", "蒙其·D·魯夫", "孫悟空", "黑崎一護"], answer: 1, explanation: "魯夫是草帽海賊團船長，目標是成為海賊王。" },
    { category: "娛樂", difficulty: "困難", question: "標準圍棋棋盤是由幾條線交叉組成的？", options: ["9 × 9", "13 × 13", "19 × 19", "21 × 21"], answer: 2, explanation: "標準圍棋盤是 19 × 19 條線，初學者也常用 9 × 9 的小棋盤。" },

    // ===== 擴充題庫（生活常識 +5） =====
    { category: "生活常識", difficulty: "簡單", question: "台灣高鐵的最高營運時速大約是多少公里？", options: ["120 公里", "200 公里", "300 公里", "450 公里"], answer: 2, explanation: "台灣高鐵最高營運速度為每小時 300 公里，大幅縮短南北交通時間。" },
    { category: "生活常識", difficulty: "簡單", question: "中國傳統曆法中，一年總共有幾個節氣？", options: ["12 個", "18 個", "24 個", "36 個"], answer: 2, explanation: "傳統曆法將一年劃分為二十四個節氣，用來反映季節與氣候變化。" },
    { category: "生活常識", difficulty: "普通", question: "台灣統一發票通常在每年的什麼時候開獎？", options: ["每個月 1 日", "單數月 25 日", "雙數月 25 日", "每季最後一天"], answer: 1, explanation: "統一發票在單數月（1、3、5、7、9、11 月）的 25 日開獎。" },
    { category: "生活常識", difficulty: "普通", question: "烹調時若遇到油鍋起火，最安全的應急滅火方式是什麼？", options: ["立刻潑冷水", "蓋上鍋蓋隔絕空氣並關火", "用電風扇吹涼", "加入更多冷油"], answer: 1, explanation: "油比水輕，潑水會讓熱油飛濺擴大火勢；蓋上鍋蓋能阻斷氧氣並滅火。" },
    { category: "生活常識", difficulty: "困難", question: "台灣一般家庭牆壁插座的交流電頻率標準是多少？", options: ["50 Hz", "60 Hz", "110 Hz", "220 Hz"], answer: 1, explanation: "台灣家庭供電標準為電壓 110V、頻率 60 Hz。" },

    // ===== 擴充題庫（歷史地理 +5） =====
    { category: "歷史地理", difficulty: "簡單", question: "英國的首都是哪一座城市？", options: ["曼徹斯特", "利物浦", "倫敦", "愛丁堡"], answer: 2, explanation: "倫敦是英國的首都與最大城市，泰晤士河流經市區。" },
    { category: "歷史地理", difficulty: "簡單", question: "世界上面積最小的國家是哪一個？", options: ["摩納哥", "梵蒂岡", "新加坡", "馬爾他"], answer: 1, explanation: "梵蒂岡位於義大利羅馬市區內，國土面積約 0.44 平方公里，是世界最小國。" },
    { category: "歷史地理", difficulty: "普通", question: "中美洲哪一條重要的人工運河連接了大西洋與太平洋？", options: ["蘇伊士運河", "巴拿馬運河", "京杭大運河", "基爾運河"], answer: 1, explanation: "巴拿馬運河連接大西洋與太平洋，讓船隻不必繞行南美洲南端。" },
    { category: "歷史地理", difficulty: "普通", question: "歐洲歷史上的「文藝復興」最早起源於哪一個國家？", options: ["英國", "法國", "義大利", "西班牙"], answer: 2, explanation: "14 世紀文藝復興從義大利佛羅倫斯等地興起，推動藝術與科學發展。" },
    { category: "歷史地理", difficulty: "困難", question: "世界上陸地長度最長的山脈是哪一座？", options: ["喜馬拉雅山脈", "阿爾卑斯山脈", "洛磯山脈", "安地斯山脈"], answer: 3, explanation: "南美洲的安地斯山脈全長超過 7,000 公里，是世界陸地最長山脈。" },

    // ===== 擴充題庫（科學 +5） =====
    { category: "科學", difficulty: "簡單", question: "太陽系中體積最大的行星是哪一顆？", options: ["地球", "火星", "木星", "土星"], answer: 2, explanation: "木星是太陽系最大的氣態巨行星，著名的「大紅斑」就是巨大風暴。" },
    { category: "科學", difficulty: "簡單", question: "在標準一大氣壓下，純水結冰的溫度是攝氏幾度？", options: ["-10°C", "0°C", "4°C", "100°C"], answer: 1, explanation: "標準一大氣壓下，純水的凝固點（冰點）為 0°C，沸點為 100°C。" },
    { category: "科學", difficulty: "普通", question: "聲音無法在下列哪一種環境中傳播？", options: ["空氣中", "水中", "木頭中", "真空中"], answer: 3, explanation: "聲音需要介質來傳遞振動，因此在外太空等真空環境無法傳聲。" },
    { category: "科學", difficulty: "普通", question: "人體血液中主要負責運送氧氣的細胞是什麼？", options: ["白血球", "紅血球", "血小板", "神經細胞"], answer: 1, explanation: "紅血球內含血紅素，能與氧氣結合並將氧氣送到全身組織。" },
    { category: "科學", difficulty: "困難", question: "元素週期表中，化學符號「Fe」代表哪一種金屬？", options: ["銅", "銀", "鐵", "鋁"], answer: 2, explanation: "Fe 源自鐵的拉丁文 Ferrum，是血紅素與鋼鐵的重要成分。" },

    // ===== 擴充題庫（娛樂 +5） =====
    { category: "娛樂", difficulty: "簡單", question: "日本經典動畫《神隱少女》是由哪一位導演執導的？", options: ["新海誠", "宮崎駿", "細田守", "今敏"], answer: 1, explanation: "《神隱少女》由吉卜力工作室宮崎駿執導，曾獲得奧斯卡最佳動畫長片。" },
    { category: "娛樂", difficulty: "簡單", question: "《寶可夢》系列中，主角小智的初代招牌夥伴是哪一隻寶可夢？", options: ["小火龍", "傑尼龜", "皮卡丘", "伊布"], answer: 2, explanation: "電屬性的皮卡丘是小智最經典的夥伴，招牌招式是十萬伏特。" },
    { category: "娛樂", difficulty: "普通", question: "在電玩遊戲中，常見的縮寫「NPC」是什麼意思？", options: ["新手玩家", "非玩家角色", "最高分數", "線上對戰模式"], answer: 1, explanation: "NPC 是 Non-Player Character 的縮寫，指遊戲中由電腦控制的角色。" },
    { category: "娛樂", difficulty: "普通", question: "標準的西洋棋棋盤共有多少個方格？", options: ["36 格", "49 格", "64 格", "81 格"], answer: 2, explanation: "西洋棋盤是 8 × 8 的黑白方格，總共有 64 格。" },
    { category: "娛樂", difficulty: "困難", question: "在籃球比賽（NBA 與 FIBA 現行規則）中，進攻方每次進攻的計時限制通常是幾秒？", options: ["14 秒", "20 秒", "24 秒", "30 秒"], answer: 2, explanation: "籃球比賽設有 24 秒進攻時限（進攻籃板後重設為 14 秒），鼓勵快節奏進攻。" },

    // ===== 生活常識擴充 (+35，總計 50 題) =====
    { category: "生活常識", difficulty: "簡單", question: "在台灣，發現疑似詐騙電話或簡訊時，可撥打哪支反詐騙諮詢專線查證？", options: ["110", "113", "119", "165"], answer: 3, explanation: "165 是警政署反詐騙諮詢專線，113 為婦幼保護專線。" },
    { category: "生活常識", difficulty: "簡單", question: "交通號誌紅綠燈中，黃燈亮起時代表什麼意思？", options: ["加速衝過路口", "警示燈號即將轉紅，應減速準備停止", "可以隨意迴轉", "只給行人通行"], answer: 1, explanation: "黃燈表示警告，提醒駕駛人注意號誌即將變紅，尚未越線者應減速停車。" },
    { category: "生活常識", difficulty: "簡單", question: "一年有幾天（平年）？", options: ["360 天", "365 天", "366 天", "368 天"], answer: 1, explanation: "平年一年為 365 天，閏年則因為 2 月多一天而為 366 天。" },
    { category: "生活常識", difficulty: "簡單", question: "一公尺（1 公尺）等於多少公分？", options: ["10 公分", "50 公分", "100 公分", "1000 公分"], answer: 2, explanation: "國際標準長度單位中，1 公尺等於 100 公分。" },
    { category: "生活常識", difficulty: "簡單", question: "在台灣騎乘機車時，騎士依法必須配戴什麼裝備？", options: ["太陽眼鏡", "安全帽", "手套", "圍巾"], answer: 1, explanation: "依台灣道路交通規定，騎乘機車時駕駛人與乘客皆須配戴合格安全帽。" },
    { category: "生活常識", difficulty: "簡單", question: "下列哪一種飲食習慣最符合均衡飲食原則？", options: ["每餐只吃炸雞", "每天喝三杯含糖飲料", "多攝取蔬菜水果並均衡搭配六大類食物", "完全不吃任何澱粉"], answer: 2, explanation: "衛福部建議均衡攝取全穀雜糧、豆魚蛋肉、乳品、蔬菜、水果與油脂堅果。" },
    { category: "生活常識", difficulty: "簡單", question: "在台灣，家庭垃圾中吃剩的果皮與菜葉通常應投入哪一類？", options: ["一般垃圾", "塑膠回收", "廚餘", "廢紙類"], answer: 2, explanation: "果皮與菜葉屬於廚餘（養豬或堆肥），分類回收可減少焚化負擔。" },
    { category: "生活常識", difficulty: "簡單", question: "使用自動體外心臟電擊去顫器（AED）主要是為了搶救哪一種緊急狀況？", options: ["輕微擦傷", "突發性心臟驟停", "食物中毒", "中暑頭暈"], answer: 1, explanation: "AED 俗稱傻瓜電擊器，能在心臟驟停時分析心律並施予電擊搶救。" },
    { category: "生活常識", difficulty: "簡單", question: "在台灣，報警請求警察協助時應撥打哪個電話號碼？", options: ["110", "112", "117", "119"], answer: 0, explanation: "110 是台灣警察報案專線，119 則是消防與救護專線。" },
    { category: "生活常識", difficulty: "簡單", question: "郵寄信件時，信封上的「郵遞區號」主要功用是什麼？", options: ["代表寄件人年齡", "加快郵件分揀與投遞速度", "決定郵票顏色", "用來加密信件內容"], answer: 1, explanation: "郵遞區號標示收件地區，方便郵政系統自動化分揀並提升寄送效率。" },
    { category: "生活常識", difficulty: "簡單", question: "一天當中共有多少個小時？", options: ["12 小時", "18 小時", "24 小時", "48 小時"], answer: 2, explanation: "地球自轉一圈約為一天，分為 24 小時，每小時 60 分鐘。" },
    { category: "生活常識", difficulty: "簡單", question: "台灣便利商店與餐廳常見的「有效期（EXP）」標示代表什麼？", options: ["商品製造日期", "商品保存期限截止日", "商品建議售價", "商品出貨編號"], answer: 1, explanation: "EXP（Expiration Date）代表食品或藥品的最佳食用或使用期限截止日。" },
    { category: "生活常識", difficulty: "普通", question: "在台灣，婦幼保護專線（家暴、兒少保護諮詢）是哪一個號碼？", options: ["113", "117", "165", "1999"], answer: 0, explanation: "113 是 24 小時免付費保護專線，提供家暴、性侵害及兒少保護諮詢。" },
    { category: "生活常識", difficulty: "普通", question: "夏天開冷氣時，將溫度設定在哪個範圍並搭配電風扇最兼顧舒適與省電？", options: ["16 至 18 度", "20 至 22 度", "26 至 28 度", "32 至 34 度"], answer: 2, explanation: "台電建議冷氣設定 26 至 28 度搭配電風扇循環，溫度每調高 1 度可省約 6% 電力。" },
    { category: "生活常識", difficulty: "普通", question: "營養標示中，每 1 公克蛋白質大約可提供多少大卡（kcal）熱量？", options: ["2 大卡", "4 大卡", "7 大卡", "9 大卡"], answer: 1, explanation: "蛋白質與碳水化合物每公克約提供 4 大卡，脂肪則是每公克 9 大卡。" },
    { category: "生活常識", difficulty: "普通", question: "在手機沒有任何電信網路訊號（只收得到別家基地台）時，仍可撥打哪個國際通用緊急電話？", options: ["104", "112", "117", "123"], answer: 1, explanation: "112 為全球行動電話緊急求救號碼，即使無 SIM 卡或無本網訊號仍可轉接當地急難中心。" },
    { category: "生活常識", difficulty: "普通", question: "下列哪一種物品不可以放進一般家用微波爐加熱？", options: ["玻璃碗", "陶瓷盤", "鋁箔紙或金屬容器", "耐熱矽膠盒"], answer: 2, explanation: "金屬與鋁箔紙會反射微波並產生電弧火花，極易損壞微波爐甚至引起火災。" },
    { category: "生活常識", difficulty: "普通", question: "台灣每年報稅（綜合所得稅申報）通常在哪一個月份進行？", options: ["1 月", "3 月", "5 月", "9 月"], answer: 2, explanation: "台灣綜合所得稅法定申報期間通常為每年 5 月 1 日至 5 月 31 日。" },
    { category: "生活常識", difficulty: "普通", question: "選購洗髮精或食品包裝上的「成分表」，其排列順序通常依循什麼原則？", options: ["依筆畫多寡排列", "依含量重量由高到低排列", "依價格高低排列", "隨機排列"], answer: 1, explanation: "依食品標示規範，內容物成分須依實際重量由多到少依序標示。" },
    { category: "生活常識", difficulty: "普通", question: "台灣汽車駕駛座在車內的哪一側，道路採靠哪邊行駛？", options: ["右駕、靠左行駛", "左駕、靠右行駛", "左駕、靠左行駛", "右駕、靠右行駛"], answer: 1, explanation: "台灣採左駕靠右行駛制度；日本與英國則是右駕靠左行駛。" },
    { category: "生活常識", difficulty: "普通", question: "發生輕微燙傷時，正確的急救五字口訣依序為何？", options: ["沖脫泡蓋送", "叫叫壓電送", "拉瞄壓掃", "推拉搖轉"], answer: 0, explanation: "燒燙傷急救口訣為「沖、脫、泡、蓋、送」，應先以流動冷水沖洗降溫。" },
    { category: "生活常識", difficulty: "普通", question: "室內滅火器操作口訣「拉、瞄、壓、掃」中的「瞄」是指瞄準哪裡？", options: ["火焰最頂端", "火源的根部", "天花板", "門窗位置"], answer: 1, explanation: "滅火時應將噴嘴瞄準火源根部左右掃射，才能有效撲滅燃燒點。" },
    { category: "生活常識", difficulty: "普通", question: "電腦鍵盤中，快速鍵「Ctrl + C」與「Ctrl + V」在 Windows 上分別代表什麼功能？", options: ["存檔與列印", "複製與貼上", "全選與刪除", "復原與剪下"], answer: 1, explanation: "Ctrl + C 是複製（Copy），Ctrl + V 則是貼上（Paste）。" },
    { category: "生活常識", difficulty: "普通", question: "「一坪」大約相當於多少平方公尺？", options: ["1.5 平方公尺", "3.3 平方公尺", "6.6 平方公尺", "10 平方公尺"], answer: 1, explanation: "台灣常見房屋面積單位「1 坪」約等於 3.3058 平方公尺。" },
    { category: "生活常識", difficulty: "普通", question: "下列哪一種維生素可以幫助人體促進鈣質吸收、維持骨骼健康，且曬太陽有助於身體合成？", options: ["維生素 B1", "維生素 C", "維生素 D", "維生素 K"], answer: 2, explanation: "適度日曬能幫助皮膚合成維生素 D，進而促進小腸吸收鈣質。" },
    { category: "生活常識", difficulty: "困難", question: "日常生活中常見的「PM2.5」懸浮微粒，是指直徑小於或等於多少的微粒？", options: ["2.5 公分", "2.5 毫米", "2.5 微米", "2.5 奈米"], answer: 2, explanation: "PM2.5 指空氣動力學直徑小於或等於 2.5 微米（μm）的細懸浮微粒。" },
    { category: "生活常識", difficulty: "困難", question: "塑膠容器底部的三角形回收標誌中，數字「1」通常代表哪一種塑膠材質？", options: ["PP（聚丙烯）", "PET（聚對苯二甲酸乙二酯，常見於寶特瓶）", "PVC（聚氯乙烯）", "PS（聚苯乙烯）"], answer: 1, explanation: "1 號代表 PET（常見礦泉水瓶），耐熱較低不宜裝滾燙熱水或重複盛裝熱飲。" },
    { category: "生活常識", difficulty: "困難", question: "台灣地震發生時，室內保命三步驟「DCH」正確順序為何？", options: ["拔插頭、衝出門、打電話", "趴下、掩護、穩住", "開大門、關瓦斯、搭電梯", "拿證件、跳窗戶、喊救命"], answer: 1, explanation: "地震來襲應先「趴下（Drop）、掩護（Cover）、穩住（Hold on）」，保護頭頸部。" },
    { category: "生活常識", difficulty: "困難", question: "台灣法定「成年年齡」自民國 112 年（2023 年）起調整為幾歲？", options: ["16 歲", "18 歲", "20 歲", "22 歲"], answer: 1, explanation: "民法修正後自 2023 年 1 月 1 日起，台灣法定成年年齡由 20 歲下修為 18 歲。" },
    { category: "生活常識", difficulty: "困難", question: "茶葉依發酵程度區分，台灣著名的「文山包種茶」與「凍頂烏龍茶」屬於哪一類？", options: ["完全不發酵茶", "部分發酵茶（青茶）", "全發酵茶（紅茶）", "後發酵茶（黑茶）"], answer: 1, explanation: "烏龍茶與包種茶屬於部分發酵的青茶類；綠茶不發酵，紅茶為全發酵。" },
    { category: "生活常識", difficulty: "困難", question: "使用電子郵件時，「BCC（密件副本）」與「CC（副本）」的主要差別是什麼？", options: ["BCC 的附件會自動壓縮", "BCC 收件人的信箱地址不會被其他收件人看到", "BCC 只能寄給自己", "BCC 不支援傳送圖片"], answer: 1, explanation: "填入 BCC 的收件人不會顯示在信件標頭中，能保護名單隱私。" },
    { category: "生活常識", difficulty: "困難", question: "國際標準的 A4 紙張尺寸大約是多少毫米？", options: ["148 × 210 mm", "210 × 297 mm", "257 × 364 mm", "297 × 420 mm"], answer: 1, explanation: "A4 標準尺寸為 210 × 297 毫米；A3 則是兩張 A4 併排的 297 × 420 毫米。" },
    { category: "生活常識", difficulty: "困難", question: "食品保存中，「冷凍庫」建議溫度通常需維持在攝氏幾度以下，才能有效抑制微生物繁殖？", options: ["4°C 以下", "0°C 以下", "-18°C 以下", "-50°C 以下"], answer: 2, explanation: "家用與商用冷凍標準通常要求在 -18°C 以下，才能長期維持食材品質。" },
    { category: "生活常識", difficulty: "困難", question: "在台灣計算電費時，我們常說的「1 度電」相當於多少電能？", options: ["1 瓦特使用 1 小時", "100 瓦特使用 1 小時", "1000 瓦特（1 千瓦）使用 1 小時", "10000 瓦特使用 1 小時"], answer: 2, explanation: "1 度電等於 1 千瓦·小時（1 kWh），即功率 1000 瓦電器連續運轉 1 小時的耗電量。" },
    { category: "生活常識", difficulty: "困難", question: "銀行轉帳或網路購物時常見的「OTP」一次性驗證碼，英文全稱是什麼？", options: ["Online Transfer Protocol", "One-Time Password", "Open Token Process", "Official Tax Permit"], answer: 1, explanation: "OTP 即 One-Time Password（動態一次性密碼），僅供單次交易於短時間內使用。" },

    // ===== 歷史地理擴充 (+35，總計 50 題) =====
    { category: "歷史地理", difficulty: "簡單", question: "美國的首都是哪一座城市？", options: ["紐約", "洛杉磯", "華盛頓特區", "芝加哥"], answer: 2, explanation: "華盛頓特區（Washington, D.C.）才是美國首都，紐約則是最大城市。" },
    { category: "歷史地理", difficulty: "簡單", question: "世界上面積最大的國家是哪一個？", options: ["加拿大", "中國", "美國", "俄羅斯"], answer: 3, explanation: "俄羅斯國土面積約 1,700 萬平方公里，橫跨歐亞兩洲，居世界第一。" },
    { category: "歷史地理", difficulty: "簡單", question: "台灣「四極點」中，最南端的燈塔是哪一座？", options: ["富貴角燈塔", "三貂角燈塔", "鵝鑾鼻燈塔", "國聖港燈塔"], answer: 2, explanation: "屏東墾丁的鵝鑾鼻燈塔位於台灣本島最南端。" },
    { category: "歷史地理", difficulty: "簡單", question: "著名的「自由女神像」是由哪一個國家贈送給美國的禮物？", options: ["英國", "法國", "德國", "義大利"], answer: 1, explanation: "自由女神像由法國雕塑家設計，於 1886 年贈予美國並豎立在紐約港。" },
    { category: "歷史地理", difficulty: "簡單", question: "以無尾熊、袋鼠和大堡礁聞名的是哪一個國家？", options: ["紐西蘭", "澳洲", "南非", "巴西"], answer: 1, explanation: "澳洲擁有獨特的有袋類動物生態與世界最大珊瑚礁群「大堡礁」。" },
    { category: "歷史地理", difficulty: "簡單", question: "中國古代開創「絲綢之路」並打通西域交通主要是從哪一個朝代開始？", options: ["商朝", "秦朝", "漢朝", "宋朝"], answer: 2, explanation: "西漢漢武帝派遣張騫出使西域，奠定了陸上絲綢之路的基礎。" },
    { category: "歷史地理", difficulty: "簡單", question: "地球上幾乎終年被冰雪覆蓋、沒有永久居民的洲是哪一個？", options: ["大洋洲", "南極洲", "歐洲", "南美洲"], answer: 1, explanation: "南極洲氣候極度寒冷，僅有各國科學研究站人員短期駐紮。" },
    { category: "歷史地理", difficulty: "簡單", question: "台灣哪一座城市因為曾是清代台灣省城與重要交通樞紐，常被稱為中台灣核心都會？", options: ["新竹市", "台中市", "嘉義市", "花蓮市"], answer: 1, explanation: "台中市位於台灣中部，為中台灣政治、經濟與交通中心。" },
    { category: "歷史地理", difficulty: "簡單", question: "著名的「羅馬競技場」位於哪一個國家？", options: ["希臘", "西班牙", "義大利", "土耳其"], answer: 2, explanation: "羅馬競技場建於古羅馬帝國時期，位於今日義大利首都羅馬市中心。" },
    { category: "歷史地理", difficulty: "簡單", question: "韓國的首都是哪一座城市？", options: ["釜山", "仁川", "首爾", "大邱"], answer: 2, explanation: "首爾（舊稱漢城）是大韓民國的首都與最大都市。" },
    { category: "歷史地理", difficulty: "簡單", question: "世界最高峰「聖母峰（珠穆朗瑪峰）」位於哪一座山脈？", options: ["阿爾卑斯山脈", "喜馬拉雅山脈", "落磯山脈", "高加索山脈"], answer: 1, explanation: "聖母峰海拔 8,848.86 公尺，位於尼泊爾與中國邊境的喜馬拉雅山脈。" },
    { category: "歷史地理", difficulty: "簡單", question: "日本最高的火山、同時也是日本精神象徵的山是哪一座？", options: ["阿蘇山", "富士山", "立山", "藏王山"], answer: 1, explanation: "富士山海拔 3,776 公尺，是日本第一高峰並被列為世界文化遺產。" },
    { category: "歷史地理", difficulty: "普通", question: "人類歷史上第一位完成「環球航行」船隊的航海家是誰（船隊最終回到西班牙）？", options: ["哥倫布", "麥哲倫", "達伽馬", "鄭和"], answer: 1, explanation: "麥哲倫於 1519 年率領船隊出發，雖於途中身亡，但船隊完成了人類首次環球航行。" },
    { category: "歷史地理", difficulty: "普通", question: "連結地中海與紅海、大幅縮短歐洲到亞洲海運距離的人工運河是哪一條？", options: ["巴拿馬運河", "蘇伊士運河", "基爾運河", "萊茵河運河"], answer: 1, explanation: "位於埃及的蘇伊士運河連接地中海與紅海，讓船隻免於繞道非洲好望角。" },
    { category: "歷史地理", difficulty: "普通", question: "台灣「澎湖群島」位在台灣本島的哪一個方向？", options: ["東邊太平洋", "西邊台灣海峽中", "北邊東海", "南邊巴士海峽"], answer: 1, explanation: "澎湖群島位於台灣本島西方、台灣海峽中央地帶。" },
    { category: "歷史地理", difficulty: "普通", question: "1969 年美國「阿波羅 11 號」任務中，第一位踏上月球表面的太空人是誰？", options: ["尤里·加加林", "尼爾·阿姆斯壯", "巴茲·奧爾德林", "約翰·格倫"], answer: 1, explanation: "1969 年 7 月阿姆斯壯踏上月球，說出名言「這是我個人的一小步，卻是人類的一大步」。" },
    { category: "歷史地理", difficulty: "普通", question: "中國古代四大發明之中，「造紙術」通常認為由東漢哪一位人物改進推廣？", options: ["張衡", "蔡倫", "畢昇", "祖沖之"], answer: 1, explanation: "東漢蔡倫改良造紙原料與製程，使紙張得以大量生產並廣泛流傳。" },
    { category: "歷史地理", difficulty: "普通", question: "台灣本島面積最大、且唯一不靠海的縣市是哪一個？", options: ["苗栗縣", "南投縣", "嘉義縣", "屏東縣"], answer: 1, explanation: "南投縣位於台灣本島中央，是台灣唯一四周都不臨海的內陸縣份。" },
    { category: "歷史地理", difficulty: "普通", question: "世界三大宗教中，源自古印度、由釋迦牟尼創立的是哪一個宗教？", options: ["基督教", "伊斯蘭教", "佛教", "印度教"], answer: 2, explanation: "佛教由公元前 6 至 5 世紀古印度迦毗羅衛國的喬達摩·悉達多（釋迦牟尼）創立。" },
    { category: "歷史地理", difficulty: "普通", question: "加拿大的國旗中央圖案是什麼植物的葉子？", options: ["橡樹葉", "銀杏葉", "楓葉", "棕櫚葉"], answer: 2, explanation: "加拿大以楓樹聞名，國旗正中央為一片十一角的紅色楓葉。" },
    { category: "歷史地理", difficulty: "普通", question: "台灣早期在十七世紀曾短暫建立「熱蘭遮城」（今安平古堡）的是哪一國勢力？", options: ["葡萄牙", "荷蘭", "英國", "法國"], answer: 1, explanation: "荷蘭東印度公司於 1624 年在台南安平興建熱蘭遮城作為統治據點。" },
    { category: "歷史地理", difficulty: "普通", question: "橫跨歐亞兩洲的城市「伊斯坦堡」，是哪一個國家的第一大城？", options: ["希臘", "土耳其", "保加利亞", "伊朗"], answer: 1, explanation: "伊斯坦堡橫跨博斯普魯斯海峽，是土耳其最大城市（首都則是安卡拉）。" },
    { category: "歷史地理", difficulty: "普通", question: "中國歷史上第一位統一六國、自稱「始皇帝」的君主是誰？", options: ["漢武帝", "秦始皇（嬴政）", "唐太宗", "宋太祖"], answer: 1, explanation: "秦王嬴政於西元前 221 年滅六國完成統一，並統一度量衡與文字。" },
    { category: "歷史地理", difficulty: "普通", question: "世界上徑流量最大、流域面積最廣的河流（位於南美洲）是哪一條？", options: ["尼羅河", "密西西比河", "亞馬遜河", "剛果河"], answer: 2, explanation: "亞馬遜河流域面積與流量均為世界第一，滋養了地球上最大的熱帶雨林。" },
    { category: "歷史地理", difficulty: "普通", question: "在世界地圖上，代表緯度 0 度的線叫什麼？", options: ["本初子午線", "赤道", "北回歸線", "國際換日線"], answer: 1, explanation: "赤道是緯度 0 度線，將地球分為北半球與南半球。" },
    { category: "歷史地理", difficulty: "困難", question: "北回歸線通過台灣哪幾個縣市附近（依嘉義縣水上鄉等地標聞名）？", options: ["台北、宜蘭", "嘉義、花蓮", "桃園、新竹", "基隆、屏東"], answer: 1, explanation: "北回歸線（約北緯 23.5 度）橫越台灣中南部，在嘉義水上與花蓮瑞穗、豐濱設有標誌塔。" },
    { category: "歷史地理", difficulty: "困難", question: "歷史上的「工業革命」最早從十八世紀的哪一個國家開始？", options: ["美國", "德國", "英國", "法國"], answer: 2, explanation: "18 世紀中葉英國因煤炭資源、資本累積與蒸汽機改良，率先展開第一次工業革命。" },
    { category: "歷史地理", difficulty: "困難", question: "下列哪一個海峽隔開了亞洲與北美洲，也是俄羅斯與美國阿拉斯加最接近的地方？", options: ["麻六甲海峽", "白令海峽", "直布羅陀海峽", "荷姆茲海峽"], answer: 1, explanation: "白令海峽最窄處僅約 80 多公里，隔開俄羅斯與美國阿拉斯加。" },
    { category: "歷史地理", difficulty: "困難", question: "「馬丘比丘」是南美洲哪一個古代文明留下的著名高山遺址？", options: ["馬雅文明", "阿茲特克文明", "印加文明", "蘇美文明"], answer: 2, explanation: "位於秘魯安地斯山脈的馬丘比丘是 15 世紀印加帝國留下的著名古城遺址。" },
    { category: "歷史地理", difficulty: "困難", question: "第二次世界大戰期間，1944 年 6 月盟軍在法國諾曼第發動的著名登陸作戰代號為何？", options: ["巴巴羅薩行動", "大君主作戰（諾曼第登陸）", "市場花園行動", "火炬行動"], answer: 1, explanation: "1944 年 6 月 6 日（D-Day）的諾曼第登陸屬於大君主作戰（Operation Overlord），開闢了歐洲西線戰場。" },
    { category: "歷史地理", difficulty: "困難", question: "地球的地理「經度 0 度」本初子午線通過英國倫敦哪一個天文台？", options: ["劍橋天文台", "牛津天文台", "格林威治天文台", "愛丁堡天文台"], answer: 2, explanation: "1884 年國際會議決定以通過英國格林威治皇家天文台的經線作為經度 0 度。" },
    { category: "歷史地理", difficulty: "困難", question: "台灣清代著名的「一府二鹿三艋舺」中，「二鹿」與「三艋舺」分別指今天的哪裡？", options: ["台中大甲與高雄左營", "彰化鹿港與台北萬華", "台南鹽水與新北淡水", "雲林北港與基隆暖暖"], answer: 1, explanation: "「一府」為台南府城，「二鹿」指彰化鹿港，「三艋舺」即今日台北市萬華區。" },
    { category: "歷史地理", difficulty: "困難", question: "世界上共有多少個「時區」理論劃分（每 15 度經線為一個時區）？", options: ["12 個", "24 個", "36 個", "48 個"], answer: 1, explanation: "地球自轉 360 度除以 24 小時，每小時對應經度 15 度，理論上分為 24 個標準時區。" },
    { category: "歷史地理", difficulty: "困難", question: "非洲面積最大的高原沙漠「撒哈拉沙漠」主要位於非洲的哪一區？", options: ["南部非洲", "北部非洲", "東部非洲", "中部剛果盆地"], answer: 1, explanation: "撒哈拉沙漠橫跨北非多個國家，是世界上最大的熱帶荒漠。" },
    { category: "歷史地理", difficulty: "困難", question: "西元 79 年因維蘇威火山噴發而被火山灰掩埋、完整保存至今的古羅馬城市是哪一座？", options: ["龐貝城", "雅典城", "迦太基城", "亞歷山大城"], answer: 0, explanation: "義大利南部的龐貝城在西元 79 年遭維蘇威火山噴發掩埋，成為重要的考古遺址。" },

    // ===== 科學擴充 (+35，總計 50 題) =====
    { category: "科學", difficulty: "簡單", question: "人類呼吸時主要吸入空氣中的哪一種氣體以維持生命？", options: ["氮氣", "二氧化碳", "氧氣", "氬氣"], answer: 2, explanation: "人體細胞進行有氧呼吸需要氧氣，並將代謝產生的二氧化碳呼出。" },
    { category: "科學", difficulty: "簡單", question: "太陽光穿過三稜鏡或水滴時，會分解出幾種主要彩虹顏色光帶？", options: ["3 種", "5 種", "7 種", "12 種"], answer: 2, explanation: "白光經過色散後通常分為紅、橙、黃、綠、藍、靛、紫七色。" },
    { category: "科學", difficulty: "簡單", question: "地球繞著太陽公轉一圈大約需要多久？", options: ["1 天", "1 個月", "1 年（約 365 天）", "10 年"], answer: 2, explanation: "地球公轉太陽一週為一恆星年／回歸年（約 365.24 天），因此形成四季交替。" },
    { category: "科學", difficulty: "簡單", question: "下列哪一種金屬在常溫常壓下是「液態」？", options: ["鐵", "銅", "水銀（汞）", "鋁"], answer: 2, explanation: "汞（俗稱水銀）的熔點約 -38.8°C，是唯一在常溫下呈液態的金屬。" },
    { category: "科學", difficulty: "簡單", question: "磁鐵有兩個磁極，同極相斥，異極會如何？", options: ["相斥", "相吸", "消失", "發熱燃燒"], answer: 1, explanation: "磁極具有「同性相斥、異性相吸」的基本物理性質（N 極與 S 極互相吸引）。" },
    { category: "科學", difficulty: "簡單", question: "昆蟲的身體通常分為頭、胸、腹三部分，而且成蟲有幾隻腳？", options: ["4 隻", "6 隻", "8 隻", "10 隻"], answer: 1, explanation: "昆蟲綱動物的特徵是成蟲具有 3 對（共 6 隻）足；蜘蛛是 8 隻腳，屬於蛛形綱。" },
    { category: "科學", difficulty: "簡單", question: "我們看到的閃電與聽到的雷聲幾乎同時發生，為什麼總是先看到閃電才聽到雷聲？", options: ["閃電發生在比較低的地方", "光速比聲速快非常多", "眼睛比耳朵靈敏", "雲朵擋住了聲音"], answer: 1, explanation: "光速約每秒 30 萬公里，而空氣中聲速只有每秒約 340 公尺，因此光先到達。" },
    { category: "科學", difficulty: "簡單", question: "標準一大氣壓下，純水沸騰變成水蒸氣的溫度是攝氏幾度？", options: ["50°C", "80°C", "100°C", "150°C"], answer: 2, explanation: "在 1 大氣壓海平面環境中，純水的沸點為 100°C。" },
    { category: "科學", difficulty: "簡單", question: "電腦儲存資料的最小基本單位「bit」中文稱為位元，一個位元組（1 Byte）等於幾個 bit？", options: ["2 個", "4 個", "8 個", "16 個"], answer: 2, explanation: "電腦系統標準規定 1 Byte = 8 bits，可以表示 256 種不同數值。" },
    { category: "科學", difficulty: "簡單", question: "植物吸收水分與礦物質的主要器官是什麼？", options: ["葉片", "花朵", "根部", "果實"], answer: 2, explanation: "植物的根深入土壤中吸收水分與溶解的無機鹽類，並負責固定植株。" },
    { category: "科學", difficulty: "簡單", question: "下列哪一種資源屬於「再生能源」？", options: ["煤炭", "石油", "太陽能", "天然氣"], answer: 2, explanation: "太陽能、風力與水力可自然循環補充，屬於再生能源；煤、石油為化石燃料。" },
    { category: "科學", difficulty: "簡單", question: "成年人正常情況下一共有多少顆恆齒（含智齒）？", options: ["20 顆", "24 顆", "28 顆", "32 顆"], answer: 3, explanation: "人類乳齒為 20 顆，恆齒完整長齊包含四顆智齒共 32 顆。" },
    { category: "科學", difficulty: "普通", question: "提出「萬有引力定律」與三大運動定律的英國物理學家是誰？", options: ["愛因斯坦", "牛頓", "伽利略", "法拉第"], answer: 1, explanation: "艾薩克·牛頓在《自然哲學的數學原理》中闡述了運動三大定律與萬有引力。" },
    { category: "科學", difficulty: "普通", question: "食鹽的主要化學成分是「氯化鈉」，其化學式為何？", options: ["H2SO4", "NaCl", "CaCO3", "NH3"], answer: 1, explanation: "氯化鈉由鈉離子（Na+）與氯離子（Cl-）組成，化學式為 NaCl。" },
    { category: "科學", difficulty: "普通", question: "人體哪一個器官負責過濾血液中的廢物並製造尿液？", options: ["脾臟", "腎臟", "胃", "胰臟"], answer: 1, explanation: "腎臟是主要排泄器官，透過腎元過濾血液並排出尿素等代謝廢物。" },
    { category: "科學", difficulty: "普通", question: "下列哪一顆行星因為表面富含氧化鐵而呈現紅色，被稱為「紅色星球」？", options: ["水星", "金星", "火星", "天王星"], answer: 2, explanation: "火星地表覆蓋大量氧化鐵（鐵鏽）沙塵，從太空看起來呈現橘紅色。" },
    { category: "科學", difficulty: "普通", question: "酸鹼值（pH 值）用來表示溶液酸鹼性，純水在室溫下的 pH 值大約是多少（中性）？", options: ["1", "5", "7", "14"], answer: 2, explanation: "pH 小於 7 為酸性，大於 7 為鹼性，等於 7 為中性。" },
    { category: "科學", difficulty: "普通", question: "白血球在人體免疫系統中主要扮演什麼角色？", options: ["運送二氧化碳", "幫助血液凝固", "對抗入侵的細菌與病毒", "儲存脂肪"], answer: 2, explanation: "白血球是免疫防線核心，能吞噬病原體或產生抗體保護身體。" },
    { category: "科學", difficulty: "普通", question: "太陽之所以能持續發光發熱，是因為核心正在進行什麼核反應？", options: ["化學燃燒", "核分裂（重原子裂解）", "核融合（氫聚變成氦）", "靜電放電"], answer: 2, explanation: "太陽內部高溫高壓使氫原子核融合成氦原子核，釋放出巨大能量。" },
    { category: "科學", difficulty: "普通", question: "下列哪一種現象是「光的折射」造成的？", options: ["鏡子照出人影", "筷子插入水中看起來像折斷了", "樹下出現樹葉的影子", "物體在陽光下發熱"], answer: 1, explanation: "光從水進入空氣時速度改變而偏折，使水中的筷子看起來產生彎折錯覺。" },
    { category: "科學", difficulty: "普通", question: "地震儀記錄地震大小時，「地震規模（如芮氏規模）」主要衡量什麼？", options: ["地震釋放的總能量", "各地建築物倒塌數量", "震央的深度公里數", "搖晃持續的總分鐘數"], answer: 0, explanation: "地震規模代表震源釋放能量的大小；各地震度則代表當地感受到的搖晃程度。" },
    { category: "科學", difficulty: "普通", question: "在植物細胞中，哪一個構造能讓動物細胞與植物細胞明顯區分（動物細胞沒有）？", options: ["細胞核", "粒線體", "細胞壁與葉綠體", "細胞膜"], answer: 2, explanation: "植物細胞外圍有纖維素組成的細胞壁，行光合作用的細胞還具有葉綠體。" },
    { category: "科學", difficulty: "普通", question: "地球上潮汐（漲潮與退潮）現象最主要的引力來源是什麼天體？", options: ["火星", "月球", "木星", "北極星"], answer: 1, explanation: "月球（以及次要的太陽）對地球海洋產生的引潮力造成了每日規律的漲退潮。" },
    { category: "科學", difficulty: "普通", question: "溫度計中常見的酒精或水銀是利用物質的哪一種特性來測量溫度？", options: ["毛細現象", "熱脹冷縮", "表面張力", "電磁感應"], answer: 1, explanation: "液體受熱體積膨脹上升、遇冷收縮下降，藉此讀出對應溫度。" },
    { category: "科學", difficulty: "普通", question: "電學單位中，「伏特（V）」是用來衡量什麼物理量？", options: ["電流大小", "電阻大小", "電壓（電位差）", "電功率"], answer: 2, explanation: "電壓單位為伏特（V）、電流為安培（A）、電阻為歐姆（Ω）、功率為瓦特（W）。" },
    { category: "科學", difficulty: "困難", question: "提出「相對論」並寫出著名質能等價公式 E = mc² 的科學家是誰？", options: ["尼爾斯·波耳", "阿爾伯特·愛因斯坦", "居禮夫人", "理查·費曼"], answer: 1, explanation: "愛因斯坦於 1905 年提出狹義相對論，揭示質量與能量之間的轉換關係。" },
    { category: "科學", difficulty: "困難", question: "人體內胰臟分泌的哪一種荷爾蒙負責降低血糖濃度？", options: ["腎上腺素", "胰島素", "甲狀腺素", "生長激素"], answer: 1, explanation: "胰島素促進細胞吸收血液中的葡萄糖，若分泌不足或作用異常會引發糖尿病。" },
    { category: "科學", difficulty: "困難", question: "天然鑽石（金剛石）與鉛筆芯中的石墨，主要都是由哪一種化學元素構成？", options: ["矽（Si）", "碳（C）", "硼（B）", "硫（S）"], answer: 1, explanation: "鑽石和石墨都是碳的同素異形體，只因為碳原子排列結構不同而性質迥異。" },
    { category: "科學", difficulty: "困難", question: "在太陽系八大行星中，哪一顆行星的自轉方向與多數行星相反（由東向西自轉，太陽從西邊升起）？", options: ["水星", "金星", "火星", "木星"], answer: 1, explanation: "金星是順時針逆向自轉（天王星則是躺著自轉），因此金星上看到的太陽是西升東落。" },
    { category: "科學", difficulty: "困難", question: "「都卜勒效應」常用來解釋救護車靠近與遠離時，警笛的什麼會產生變化？", options: ["聲音的音調（頻率）", "車子的顏色", "空氣的濕度", "輪胎的摩擦力"], answer: 0, explanation: "波源靠近觀察者時波前被壓縮、頻率變高（音調變尖），遠離時頻率降低。" },
    { category: "科學", difficulty: "困難", question: "化學元素週期表中，原子序為 1、宇宙中含量最豐富的元素是哪一個？", options: ["氦（He）", "氫（H）", "氧（O）", "碳（C）"], answer: 1, explanation: "氫原子核只有一個質子，原子序為 1，是恆星與宇宙中最豐富的元素。" },
    { category: "科學", difficulty: "困難", question: "電腦網路通訊中，俗稱「網頁安全加密協定」讓網址變成 https:// 的主要加密層名稱是什麼？", options: ["FTP", "TLS / SSL", "DNS", "DHCP"], answer: 1, explanation: "HTTPS 是在 HTTP 上加上 TLS（前身為 SSL）加密傳輸協定，保護資料不被竊聽。" },
    { category: "科學", difficulty: "困難", question: "生物細胞內負責將養分轉化為能量（ATP）、被稱為「細胞發電廠」的胞器是什麼？", options: ["高基氏體", "溶小體", "粒線體", "核糖體"], answer: 2, explanation: "粒線體透過有氧呼吸產生大量 ATP 能量，供應細胞各項生理活動。" },
    { category: "科學", difficulty: "困難", question: "世界上第一位獲得兩次諾貝爾獎（物理獎與化學獎）、並發現放射性元素「鐳」的科學家是誰？", options: ["羅莎琳·富蘭克林", "瑪麗·居禮（居禮夫人）", "艾達·洛芙萊斯", "珍·古德"], answer: 1, explanation: "瑪麗·居禮於 1903 年獲諾貝爾物理學獎、1911 年獲化學獎，是首位兩度獲獎的學者。" },
    { category: "科學", difficulty: "困難", question: "氣象學上，北半球的颱風（熱帶氣旋）氣流旋轉方向通常是哪一種？", options: ["順時針向內旋轉", "逆時針向內旋轉", "完全靜止不動", "垂直上下旋轉"], answer: 1, explanation: "受地球科氏力影響，北半球低氣壓（颱風）氣流呈逆時針方向向中心旋入。" },

    // ===== 娛樂擴充 (+35，總計 50 題) =====
    { category: "娛樂", difficulty: "簡單", question: "著名電玩角色「瑪利歐（Mario）」原本在遊戲中的職業設定是什麼？", options: ["太空人", "水管工", "飛行員", "廚師"], answer: 1, explanation: "任天堂角色瑪利歐戴著紅帽子與藍色吊帶褲，經典設定是水管工人。" },
    { category: "娛樂", difficulty: "簡單", question: "台灣電影界的最高榮譽獎項名稱是什麼？", options: ["金曲獎", "金馬獎", "金鐘獎", "金鼎獎"], answer: 1, explanation: "台灣三大娛樂獎項分別為：金馬獎（電影）、金曲獎（音樂）、金鐘獎（電視與廣播）。" },
    { category: "娛樂", difficulty: "簡單", question: "在棒球比賽中，守備方一局最多需要讓進攻方幾個人出局才會換邊攻守？", options: ["1 人", "2 人", "3 人", "4 人"], answer: 2, explanation: "棒球規則規定每半局取得 3 個出局數後即攻守交換。" },
    { category: "娛樂", difficulty: "簡單", question: "迪士尼動畫《冰雪奇緣》中，會施展冰雪魔法的姊姊叫什麼名字？", options: ["安娜", "艾莎（Elsa）", "貝兒", "樂佩"], answer: 1, explanation: "艾莎是艾倫戴爾王國的冰雪女王，妹妹則叫安娜。" },
    { category: "娛樂", difficulty: "簡單", question: "麻將牌一局當中，如果沒有吃碰槓，每位玩家手牌最後「胡牌」時共有幾張（台灣 16 張麻將）？", options: ["14 張", "16 張", "17 張", "19 張"], answer: 2, explanation: "台灣麻將平時手牌 16 張，加上摸進或胡的那 1 張共有 17 張（俗稱 5 搭＋1 對將）。" },
    { category: "娛樂", difficulty: "簡單", question: "撲克牌除去鬼牌（Joker）外，標準一副共有幾張牌（4 種花色各 13 張）？", options: ["48 張", "50 張", "52 張", "54 張"], answer: 2, explanation: "標準撲克牌含黑桃、紅心、方塊、梅花四花色，每花色 A 到 K 共 13 張，合計 52 張。" },
    { category: "娛樂", difficulty: "簡單", question: "籃球比賽中，進攻球員被犯規站上罰球線，每罰進一球得幾分？", options: ["1 分", "2 分", "3 分", "4 分"], answer: 0, explanation: "罰球每投進 1 球得 1 分，禁區或兩分線內進球得 2 分。" },
    { category: "娛樂", difficulty: "簡單", question: "日本動漫《鬼滅之刃》中，主角竈門炭治郎帶著變成鬼的妹妹叫做什麼名字？", options: ["蝴蝶忍", "竈門禰豆子", "甘露寺蜜璃", "栗花落香奈乎"], answer: 1, explanation: "炭治郎為了讓妹妹禰豆子變回人類而加入鬼殺隊。" },
    { category: "娛樂", difficulty: "簡單", question: "桌球（乒乓球）正規單打比賽目前採用幾分制（先拿到幾分且領先 2 分獲勝）？", options: ["11 分", "15 分", "21 分", "25 分"], answer: 0, explanation: "國際桌總自 2001 年起將單局由 21 分改為 11 分制，節奏更緊湊。" },
    { category: "娛樂", difficulty: "簡單", question: "知名電影系列《玩具總動員》中，身穿牛仔裝、戴牛仔帽的主角玩具叫什麼？", options: ["巴斯光年", "胡迪（Woody）", "抱抱龍", "彈簧狗"], answer: 1, explanation: "胡迪是安弟最喜歡的牛仔玩偶，也是玩具們的領袖。" },
    { category: "娛樂", difficulty: "簡單", question: "音樂簡譜中，「1、2、3、4、5、6、7」依序對應哪一組唱名？", options: ["Do Re Mi Fa Sol La Si", "La Si Do Re Mi Fa Sol", "Do Mi Sol Si Re Fa La", "Fa Sol La Si Do Re Mi"], answer: 0, explanation: "簡譜數字 1 至 7 分別唱作 Do、Re、Mi、Fa、Sol、La、Si。" },
    { category: "娛樂", difficulty: "簡單", question: "沙盒建造遊戲《Minecraft（當個創世神）》的遊戲世界物件主要是由什麼形狀構成？", options: ["圓球體", "三角錐", "方塊（立方體）", "六角柱"], answer: 2, explanation: "Minecraft 以高度自由的方塊挖掘、合成與建築玩法風靡全球。" },
    { category: "娛樂", difficulty: "普通", question: "台灣棒球隊奪下 2024 年世界棒球 12 強賽（WBSC Premier12）的最終成績是什麼？", options: ["亞軍", "季軍", "冠軍", "第四名"], answer: 2, explanation: "中華隊於 2024 年 11 月東京巨蛋決賽以 4 比 0 擊敗日本隊，奪得隊史首座世界一級賽事冠軍。" },
    { category: "娛樂", difficulty: "普通", question: "在電子競技與 MOBA 遊戲（如《英雄聯盟》）中，「GG」這個詞最初的意思是什麼？", options: ["Go Goal（衝向目標）", "Good Game（打得好／精彩的比賽）", "Get Gold（獲得金幣）", "Great Guard（超強防禦）"], answer: 1, explanation: "GG 為 Good Game 的縮寫，常用於對戰結束時向對手表示禮貌與肯定。" },
    { category: "娛樂", difficulty: "普通", question: "美國電影界的最高榮譽獎項「奧斯卡金像獎」由哪一個單位主辦？", options: ["好萊塢外國記者協會", "美國電影藝術與科學學院", "坎城電影節委員會", "MTV 頻道"], answer: 1, explanation: "奧斯卡全名為學院獎（Academy Awards），由美國電影藝術與科學學院頒發。" },
    { category: "娛樂", difficulty: "普通", question: "經典小說《三國演義》中，「桃園三結義」的三位英雄人物分別是誰？", options: ["曹操、孫權、劉備", "劉備、關羽、張飛", "諸葛亮、周瑜、司馬懿", "趙雲、馬超、黃忠"], answer: 1, explanation: "劉備、關羽、張飛在桃園結拜為異性兄弟，共同討伐黃巾賊。" },
    { category: "娛樂", difficulty: "普通", question: "羽球正規比賽目前採用的單局計分方式為何（先拿幾分者勝一局）？", options: ["11 分", "15 分", "21 分落地得分制", "25 分"], answer: 2, explanation: "現代羽球採用 21 分落地得分制，三局兩勝（20 平後須領先 2 分，上限 30 分）。" },
    { category: "娛樂", difficulty: "普通", question: "經典日本動漫《名偵探柯南》中，高中生偵探工藤新一被灌下毒藥身體縮小後化名為何？", options: ["服部平次", "江戶川柯南", "怪盜基德", "灰原哀"], answer: 1, explanation: "新一受「江戶川亂步」與「亞瑟·柯南·道爾」啟發，臨時想出「江戶川柯南」作為化名。" },
    { category: "娛樂", difficulty: "普通", question: "在西洋樂器中，哪一種樂器沒有琴鍵也沒有琴弦，屬於「木管樂器」？", options: ["小提琴", "長笛", "小號", "豎琴"], answer: 1, explanation: "長笛（Flute）雖常以金屬製成，但在管弦樂分類中屬於無簧木管樂器；小號屬於銅管樂器。" },
    { category: "娛樂", difficulty: "普通", question: "棒球比賽中，擊球員單場比賽依序擊出「一壘安打、二壘安打、三壘安打與全壘打」各至少一次，稱為什麼紀錄？", options: ["三振出局", "完全打擊（Cycle）", "再見安打", "雙殺打"], answer: 1, explanation: "單場集滿四種不同壘打數的安打稱為「完全打擊」（Hit for the Cycle），十分罕見。" },
    { category: "娛樂", difficulty: "普通", question: "英國經典偵探小說人物「夏洛克·福爾摩斯」在倫敦的著名住址是哪一條街？", options: ["牛津街 10 號", "貝克街 221B 號", "唐寧街 10 號", "艦隊街 99 號"], answer: 1, explanation: "貝克街 221B 號是柯南·道爾筆下福爾摩斯與華生醫生的合租公寓地址。" },
    { category: "娛樂", difficulty: "普通", question: "排球比賽中，正規六人制球隊每隊最多可以連續擊球幾次就必須將球擊過網（不含攔網）？", options: ["2 次", "3 次", "4 次", "5 次"], answer: 1, explanation: "排球規則規定每隊最多三次觸球（常為接發、舉球、扣球），且同一球員不可連擊兩次。" },
    { category: "娛樂", difficulty: "普通", question: "經典街機遊戲《小精靈（Pac-Man）》是由哪一家日本遊戲公司於 1980 年推出的？", options: ["任天堂（Nintendo）", "南夢宮（Namco）", "世嘉（SEGA）", "卡普空（Capcom）"], answer: 1, explanation: "吃豆人 Pac-Man 由日本南夢宮（現萬代南夢宮）開發，是遊戲史代表作。" },
    { category: "娛樂", difficulty: "普通", question: "流行音樂中常聽到的「K-POP」是指哪一個國家的流行音樂文化？", options: ["日本（J-POP）", "韓國", "泰國", "英國"], answer: 1, explanation: "K-POP 為 Korean Pop 的縮寫，指韓國流行音樂。" },
    { category: "娛樂", difficulty: "普通", question: "電影《阿凡達》系列以及《鐵達尼號》是由哪一位知名好萊塢導演執導？", options: ["史蒂芬·史匹柏", "克里斯多福·諾蘭", "詹姆斯·卡麥隆", "雷利·史考特"], answer: 2, explanation: "詹姆斯·卡麥隆以高難度特效與破紀錄票房聞名，執導過《鐵達尼號》與《阿凡達》。" },
    { category: "娛樂", difficulty: "困難", question: "世界三大影展通常指坎城、威尼斯與柏林影展，其中「柏林影展」的最高榮譽獎座是什麼動物？", options: ["金獅獎", "金熊獎", "金棕櫚獎", "金鷹獎"], answer: 1, explanation: "柏林市徽為熊，因此柏林影展最高獎項為「金熊獎」；威尼斯為「金獅獎」，坎城為「金棕櫚獎」。" },
    { category: "娛樂", difficulty: "困難", question: "在古典音樂史上，交響曲共有九首且第九號《合唱》成為經典的德國作曲家是誰？", options: ["莫札特", "貝多芬", "巴哈", "蕭邦"], answer: 1, explanation: "貝多芬第九號交響曲《合唱》包含著名的《歡樂頌》，完成於晚年全聾時期。" },
    { category: "娛樂", difficulty: "困難", question: "網球比賽的「四大滿貫」賽事分別在澳洲、法國、英國以及哪一個國家舉辦？", options: ["德國", "日本", "美國", "西班牙"], answer: 2, explanation: "四大滿貫為澳網、法網、溫布頓（英國）與美網（美國公開賽）。" },
    { category: "娛樂", difficulty: "困難", question: "台灣著名作家金庸共有幾部武俠小說作品（「飛雪連天射白鹿，笑書神俠倚碧鴛」加上《越女劍》）？", options: ["12 部", "14 部", "15 部", "18 部"], answer: 2, explanation: "對聯涵蓋 14 部長中篇，加上短篇《越女劍》，金庸武俠作品共計 15 部。" },
    { category: "娛樂", difficulty: "困難", question: "被譽為現代西洋棋前身、起源於公元六世紀左右的古代棋戲最早源自哪一個地區？", options: ["古羅馬", "古印度", "古埃及", "中美洲"], answer: 1, explanation: "西洋棋的祖先「恰圖蘭卡（Chaturanga）」約在公元 6 世紀發源於古印度，後經波斯傳入歐洲。" },
    { category: "娛樂", difficulty: "困難", question: "世界盃足球賽（FIFA World Cup）歷史上奪得冠軍次數最多的國家隊是哪一隊？", options: ["德國", "義大利", "巴西", "阿根廷"], answer: 2, explanation: "巴西隊史共奪得 5 次世界盃冠軍（1958、1962、1970、1994、2002），目前高居第一。" },
    { category: "娛樂", difficulty: "困難", question: "知名 RPG 遊戲《薩爾達傳說》系列中，玩家操作的主角其實叫什麼名字（不是薩爾達）？", options: ["薩爾達", "林克（Link）", "加農多夫", "克勞德"], answer: 1, explanation: "穿綠衣的主角叫「林克（Link）」，而「薩爾達」是海拉魯王國的公主。" },
    { category: "娛樂", difficulty: "困難", question: "在電影後製與動畫領域中，用來代表「電腦生成圖像」的縮寫是什麼？", options: ["FPS", "CGI", "RGB", "OST"], answer: 1, explanation: "CGI 是 Computer-Generated Imagery 的縮寫；OST 則是電影原聲帶（Original Soundtrack）。" },
    { category: "娛樂", difficulty: "困難", question: "西洋交響樂團演奏前通常會由哪一種樂器吹奏標準音（A = 440Hz）供全團調音？", options: ["長笛", "雙簧管（Oboe）", "法國號", "定音鼓"], answer: 1, explanation: "雙簧管音色穿透力強且音準極為穩定，因此傳統上由雙簧管首席吹出標準 A 音調音。" },
    { category: "娛樂", difficulty: "困難", question: "在韓國流行團體常見詞彙中，「忙內（Maknae）」指的是團體裡的哪一位成員？", options: ["隊長", "主唱", "年紀最小的成員", "領舞"], answer: 2, explanation: "「忙內」源自韓語 막내 的音譯，專門用來稱呼團體中年紀最小的成員。" }
  ];

  const QUESTIONS_PER_ROUND = 10;
  const DIFFICULTY_SECONDS = {
    "簡單": 20,
    "普通": 15,
    "困難": 10
  };
  const BASE_POINTS = 100;
  const SPEED_MULTIPLIER = 10;
  const STREAK_THRESHOLD = 3;
  const STREAK_BONUS = 50;
  const LEADERBOARD_KEY = "quiz_king_leaderboard_v1";
  const GUEST_SEQ_KEY = "quiz_king_guest_seq_v1";
  const MAX_LEADERBOARD = 10;
  const OPTION_LABELS = ["A", "B", "C", "D"];

  const els = {
    homeScreen: document.getElementById("home-screen"),
    quizScreen: document.getElementById("quiz-screen"),
    resultScreen: document.getElementById("result-screen"),
    startForm: document.getElementById("start-form"),
    playerName: document.getElementById("player-name"),
    guestPreview: document.getElementById("guest-preview"),
    categorySelect: document.getElementById("category-select"),
    difficultySelect: document.getElementById("difficulty-select"),
    clearLeaderboardBtn: document.getElementById("clear-leaderboard-btn"),
    homeLeaderboardList: document.getElementById("home-leaderboard-list"),
    homeLeaderboardEmpty: document.getElementById("home-leaderboard-empty"),
    questionProgress: document.getElementById("question-progress"),
    currentScore: document.getElementById("current-score"),
    currentStreak: document.getElementById("current-streak"),
    timerBox: document.querySelector(".timer-box"),
    timerText: document.getElementById("timer-text"),
    progressBar: document.getElementById("progress-bar"),
    timerBar: document.getElementById("timer-bar"),
    quizPlayerBadge: document.getElementById("quiz-player-badge"),
    questionCategory: document.getElementById("question-category"),
    questionDifficulty: document.getElementById("question-difficulty"),
    questionText: document.getElementById("question-text"),
    optionsContainer: document.getElementById("options-container"),
    feedbackBox: document.getElementById("feedback-box"),
    feedbackTitle: document.getElementById("feedback-title"),
    feedbackExplanation: document.getElementById("feedback-explanation"),
    nextBtn: document.getElementById("next-btn"),
    resultPlayer: document.getElementById("result-player"),
    resultTitleBadge: document.getElementById("result-title-badge"),
    resultScore: document.getElementById("result-score"),
    resultCorrect: document.getElementById("result-correct"),
    resultAccuracy: document.getElementById("result-accuracy"),
    resultMaxStreak: document.getElementById("result-max-streak"),
    resultLeaderboardList: document.getElementById("result-leaderboard-list"),
    playAgainBtn: document.getElementById("play-again-btn")
  };

  let state = createInitialState();
  let guestSeqFallback = 0;

  // 計算下一個可用的預設玩家編號（不寫入儲存）
  function peekNextGuestNumber() {
    const entries = readLeaderboard();
    const usedNames = new Set(entries.map((item) => item.name));
    let maxExisting = 0;
    for (const item of entries) {
      const m = /^玩家\s*(\d+)$/.exec(item.name);
      if (m) {
        maxExisting = Math.max(maxExisting, Number(m[1]) || 0);
      }
    }

    let storedSeq = 0;
    try {
      storedSeq = parseInt(localStorage.getItem(GUEST_SEQ_KEY) || "0", 10) || 0;
    } catch (err) {}

    let next = Math.max(maxExisting, storedSeq, guestSeqFallback) + 1;
    while (usedNames.has(`玩家 ${next}`)) {
      next += 1;
    }
    return next;
  }

  // 未填寫名稱時自動配發並記錄預設名稱（玩家 1、玩家 2…）
  function getNextGuestName() {
    const next = peekNextGuestNumber();
    guestSeqFallback = next;
    try {
      localStorage.setItem(GUEST_SEQ_KEY, String(next));
    } catch (err) {}
    return `玩家 ${next}`;
  }

  function updateGuestPreview() {
    if (!els.guestPreview) return;
    const raw = els.playerName.value.trim();
    els.guestPreview.textContent = raw
      ? `將以「${raw}」身分開始（同名只保留最高分）`
      : `未填名稱將自動以「玩家 ${peekNextGuestNumber()}」身分開始`;
  }

  function createInitialState() {
    return {
      playerName: "玩家",
      category: "綜合",
      difficulty: "普通",
      timeLimit: DIFFICULTY_SECONDS["普通"],
      questions: [],
      currentIndex: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      correctCount: 0,
      timeLeft: DIFFICULTY_SECONDS["普通"],
      timerId: null,
      answered: false,
      savedThisRound: false
    };
  }

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showScreen(target) {
    els.homeScreen.hidden = target !== "home";
    els.quizScreen.hidden = target !== "quiz";
    els.resultScreen.hidden = target !== "result";
  }

  // 依類別抽 10 題（難度不篩選題目），並將每題 4 個選項洗牌後重算 answer 索引
  function pickQuestions(category) {
    const source =
      category === "綜合"
        ? QUESTIONS
        : QUESTIONS.filter((q) => q.category === category);

    return shuffle(source)
      .slice(0, QUESTIONS_PER_ROUND)
      .map((q) => {
        const taggedOptions = q.options.map((text, idx) => ({
          text,
          isCorrect: idx === q.answer
        }));
        const shuffledOptions = shuffle(taggedOptions);
        return {
          category: q.category,
          difficulty: q.difficulty,
          question: q.question,
          explanation: q.explanation,
          options: shuffledOptions.map((item) => item.text),
          answer: shuffledOptions.findIndex((item) => item.isCorrect)
        };
      });
  }

  function startRound(event) {
    if (event) event.preventDefault();
    stopTimer();

    const rawName = els.playerName.value.trim();
    const playerName = rawName || getNextGuestName();
    const category = els.categorySelect.value;
    const difficulty = els.difficultySelect.value;
    const timeLimit = DIFFICULTY_SECONDS[difficulty] || DIFFICULTY_SECONDS["普通"];

    state = {
      playerName,
      category,
      difficulty,
      timeLimit,
      questions: pickQuestions(category),
      currentIndex: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      correctCount: 0,
      timeLeft: timeLimit,
      timerId: null,
      answered: false,
      savedThisRound: false
    };

    els.currentScore.textContent = "0";
    els.currentStreak.textContent = "0 🔥";
    els.quizPlayerBadge.textContent = `👤 ${playerName}`;
    els.questionProgress.textContent = `1 / ${QUESTIONS_PER_ROUND}`;
    els.progressBar.style.width = `${(1 / QUESTIONS_PER_ROUND) * 100}%`;
    els.resultScore.textContent = "0";
    els.resultCorrect.textContent = `0 / ${QUESTIONS_PER_ROUND}`;
    els.resultAccuracy.textContent = "0%";
    els.resultMaxStreak.textContent = "0 題";

    showScreen("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    stopTimer();
    state.answered = false;
    state.timeLeft = state.timeLimit;

    const current = state.questions[state.currentIndex];
    const total = state.questions.length;

    els.questionProgress.textContent = `${state.currentIndex + 1} / ${total}`;
    els.currentScore.textContent = state.score;
    els.currentStreak.textContent = `${state.streak} 🔥`;
    els.progressBar.style.width = `${((state.currentIndex + 1) / total) * 100}%`;

    els.questionCategory.textContent = current.category;
    els.questionDifficulty.textContent = `難度：${state.difficulty}（限時 ${state.timeLimit} 秒）`;
    els.questionText.textContent = current.question;

    els.feedbackBox.hidden = true;
    els.feedbackBox.className = "feedback-box";
    els.optionsContainer.replaceChildren();

    current.options.forEach((optionText, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      const tag = document.createElement("span");
      tag.className = "option-tag";
      tag.textContent = OPTION_LABELS[index];

      const label = document.createElement("span");
      label.textContent = optionText;

      btn.append(tag, label);
      btn.addEventListener("click", () => handleAnswer(index));
      els.optionsContainer.appendChild(btn);
    });

    updateTimerUI();
    state.timerId = setInterval(() => {
      state.timeLeft -= 1;
      updateTimerUI();
      if (state.timeLeft <= 0) {
        stopTimer();
        handleAnswer(-1);
      }
    }, 1000);
  }

  function updateTimerUI() {
    els.timerText.textContent = `${state.timeLeft}s`;
    els.timerBar.style.width = `${(state.timeLeft / state.timeLimit) * 100}%`;
    els.timerBox.classList.toggle("urgent", state.timeLeft <= 5);
  }

  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function handleAnswer(selectedIndex) {
    if (state.answered) return;
    state.answered = true;
    stopTimer();

    const current = state.questions[state.currentIndex];
    const isCorrect = selectedIndex === current.answer;
    const buttons = els.optionsContainer.querySelectorAll(".option-btn");

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === current.answer) {
        btn.classList.add("correct");
      } else if (idx === selectedIndex) {
        btn.classList.add("wrong");
      }
    });

    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      state.maxStreak = Math.max(state.maxStreak, state.streak);

      const speedPoints = state.timeLeft * SPEED_MULTIPLIER;
      const streakPoints = state.streak >= STREAK_THRESHOLD ? STREAK_BONUS : 0;
      const earned = BASE_POINTS + speedPoints + streakPoints;
      state.score += earned;

      const bonusNote = streakPoints > 0 ? `（含連勝加成 +${streakPoints}）` : "";
      els.feedbackBox.classList.add("correct");
      els.feedbackTitle.textContent = `✅ 答對了！獲得 +${earned} 分 ${bonusNote}`;
    } else {
      state.streak = 0;
      const correctText = `${OPTION_LABELS[current.answer]}. ${current.options[current.answer]}`;
      els.feedbackBox.classList.add("wrong");
      els.feedbackTitle.textContent =
        selectedIndex === -1
          ? `⏰ 時間到！正確答案是 ${correctText}`
          : `❌ 答錯了！正確答案是 ${correctText}`;
    }

    els.currentScore.textContent = state.score;
    els.currentStreak.textContent = `${state.streak} 🔥`;
    els.feedbackExplanation.textContent = `解說：${current.explanation}`;
    els.nextBtn.textContent =
      state.currentIndex + 1 < state.questions.length ? "下一題 ➡️" : "查看成績 🏆";
    els.feedbackBox.hidden = false;
  }

  function nextQuestion() {
    state.currentIndex += 1;
    if (state.currentIndex < state.questions.length) {
      renderQuestion();
    } else {
      finishRound();
    }
  }

  // 稱號依答對題數判定：8-10 知識王、5-7 知識達人、0-4 知識新手
  function getTitleByCorrectCount(correctCount) {
    if (correctCount >= 8) return "👑 知識王";
    if (correctCount >= 5) return "🌟 知識達人";
    return "🌱 知識新手";
  }

  // 每位玩家僅保留最高分的一筆紀錄，依分數由高到低取前 10 名
  function dedupeLeaderboard(entries) {
    const byPlayer = new Map();
    for (const item of entries) {
      if (!item || typeof item !== "object") continue;
      const name = String(item.name || "玩家").trim() || "玩家";
      const score = Number(item.score) || 0;
      const normalized = {
        name,
        score,
        category: item.category || "綜合",
        difficulty: item.difficulty || "普通"
      };
      const prev = byPlayer.get(name);
      if (!prev || normalized.score > prev.score) {
        byPlayer.set(name, normalized);
      }
    }
    return Array.from(byPlayer.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_LEADERBOARD);
  }

  function readLeaderboard() {
    try {
      const raw = localStorage.getItem(LEADERBOARD_KEY);
      const parsed = JSON.parse(raw || "[]");
      return Array.isArray(parsed) ? dedupeLeaderboard(parsed) : [];
    } catch (err) {
      return [];
    }
  }

  function saveLeaderboardEntry(entry) {
    const list = readLeaderboard();
    list.push(entry);
    const top10 = dedupeLeaderboard(list);
    try {
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(top10));
    } catch (err) {}
    return top10;
  }

  function renderLeaderboard(listEl, emptyEl, entries, highlightName) {
    listEl.replaceChildren();
    if (emptyEl) emptyEl.hidden = entries.length > 0;

    entries.forEach((entry, idx) => {
      const isCurrent = Boolean(highlightName && entry.name === highlightName);
      const li = document.createElement("li");
      li.className = isCurrent ? "leaderboard-item is-current" : "leaderboard-item";

      const rank = document.createElement("span");
      rank.className = "leaderboard-rank";
      rank.textContent = `#${idx + 1}`;

      const info = document.createElement("div");
      info.className = "leaderboard-info";

      const name = document.createElement("span");
      name.className = "leaderboard-name";
      name.textContent = entry.name;
      if (isCurrent) {
        const badge = document.createElement("span");
        badge.className = "current-tag";
        badge.textContent = "本局";
        name.appendChild(badge);
      }

      const meta = document.createElement("span");
      meta.className = "leaderboard-meta";
      meta.textContent = `${entry.category}・${entry.difficulty}`;

      info.append(name, meta);

      const score = document.createElement("span");
      score.className = "leaderboard-score";
      score.textContent = `${entry.score} 分`;

      li.append(rank, info, score);
      listEl.appendChild(li);
    });
  }

  function finishRound() {
    stopTimer();
    const total = state.questions.length;
    const accuracy = Math.round((state.correctCount / total) * 100);
    const title = getTitleByCorrectCount(state.correctCount);

    els.resultPlayer.textContent = state.playerName;
    els.resultTitleBadge.textContent = title;
    els.resultScore.textContent = state.score;
    els.resultCorrect.textContent = `${state.correctCount} / ${total}`;
    els.resultAccuracy.textContent = `${accuracy}%`;
    els.resultMaxStreak.textContent = `${state.maxStreak} 題`;

    let updated = readLeaderboard();
    if (!state.savedThisRound) {
      state.savedThisRound = true;
      updated = saveLeaderboardEntry({
        name: state.playerName,
        score: state.score,
        category: state.category,
        difficulty: state.difficulty
      });
    }

    renderLeaderboard(els.resultLeaderboardList, null, updated, state.playerName);
    showScreen("result");
  }

  function clearLeaderboard() {
    if (!window.confirm("確定要清除所有排行榜紀錄嗎？")) return;
    guestSeqFallback = 0;
    try {
      localStorage.removeItem(LEADERBOARD_KEY);
      localStorage.removeItem(GUEST_SEQ_KEY);
    } catch (err) {}
    renderLeaderboard(els.homeLeaderboardList, els.homeLeaderboardEmpty, []);
    updateGuestPreview();
  }

  // 「再玩一次」：回到首頁重新開始，分數和連勝歸零
  function playAgain() {
    stopTimer();
    const selectedCategory = state.category;
    const selectedDifficulty = state.difficulty;
    state = createInitialState();
    state.category = selectedCategory;
    state.difficulty = selectedDifficulty;
    state.timeLimit = DIFFICULTY_SECONDS[selectedDifficulty] || DIFFICULTY_SECONDS["普通"];

    els.currentScore.textContent = "0";
    els.currentStreak.textContent = "0 🔥";
    els.resultScore.textContent = "0";
    els.resultCorrect.textContent = `0 / ${QUESTIONS_PER_ROUND}`;
    els.resultAccuracy.textContent = "0%";
    els.resultMaxStreak.textContent = "0 題";
    renderLeaderboard(els.homeLeaderboardList, els.homeLeaderboardEmpty, readLeaderboard());
    updateGuestPreview();
    showScreen("home");
  }

  els.startForm.addEventListener("submit", startRound);
  els.playerName.addEventListener("input", updateGuestPreview);
  els.nextBtn.addEventListener("click", nextQuestion);
  els.playAgainBtn.addEventListener("click", playAgain);
  els.clearLeaderboardBtn.addEventListener("click", clearLeaderboard);

  renderLeaderboard(els.homeLeaderboardList, els.homeLeaderboardEmpty, readLeaderboard());
  updateGuestPreview();
  showScreen("home");
})();
