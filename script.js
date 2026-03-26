/**
 * 【重要】占卜結果資料字典
 * 這裡集中管理所有的占卜結果，如需修改文字、新增結果，請直接編輯這個陣列。
 * 每個項目必須包含：name(結果名稱), summary(簡短說明), work(工作), study(學業), love(愛情), money(金錢), conclusion(結語)。
 */
const fortunes = [
    {
        name: "大吉 🌟",
        summary: "宇宙的能量完全向你傾斜，這是充滿奇蹟與希望的一天！",
        work: "任何困難都能迎刃而解，有被上司賞識或接到重要任務的機會，發揮你的實力吧。",
        study: "思緒十分清晰，學習效率極高，考試或報告都能發揮出最佳水準。",
        love: "桃花盛開！單身者有浪漫邂逅的可能；有伴侶者兩人感情將直線升溫。",
        money: "財運亨通，可能會得到意想不到的收入、回報或是一份小禮物。",
        conclusion: "放手去做你想做的任何事吧！整個宇宙都在背後支撐著你！"
    },
    {
        name: "中吉 ✨",
        summary: "運勢穩步上升中，你的努力與付出將會逐漸看見回報。",
        work: "團隊合作默契佳，計畫進展順利，別忘了肯定身邊同事的幫忙。",
        study: "只要有按部就班，就能確實掌握進度，非常適合複習較困難的科目。",
        love: "感情生活平穩溫馨，適合下班/下課後安排一場簡單輕鬆的小約會。",
        money: "收支平衡，稍微帶有點小偏財運，經過彩券行時也許可以試試手氣。",
        conclusion: "保持現在輕快的步調，美好的事物正在慢慢向你靠近。"
    },
    {
        name: "小吉 ⭐",
        summary: "平平淡淡才是真，在日常中偶爾會有令人會心一笑的小確幸。",
        work: "工作日常偏向瑣碎，但都能安穩渡過，不會出現什麼太大的麻煩。",
        study: "學習進度尚可，若遇到一點小瓶頸，多問一下身邊的同學就能順利解決。",
        love: "平淡之中帶有滿滿溫暖，一句簡單的問候就能拉近彼此心中的距離。",
        money: "目前適合守財，不宜進行大額或衝動投資，節制不亂花錢是不二法門。",
        conclusion: "用微笑面對每一件微小的事物，你的運氣就會越來越好哦！"
    },
    {
        name: "吉人天相 👼",
        summary: "雖然中途可能有些挑戰，但總有貴人相助，最終逢凶化吉。",
        work: "處理事情時可能面臨突發狀況，但會有人適時伸出援手幫你度過難關。",
        study: "遇到百思不得其解的問題時，大膽向老師或前輩請教，會獲得極大啟發。",
        love: "在好友的助攻之下，心儀的戀情將會有突破性發展的可能。",
        money: "多聽取專業或有經驗人士的建議，能有效幫你避開隱藏的財務陷阱。",
        conclusion: "記得對幫助過你的人說聲謝謝，心懷感恩會為你帶來更多的幸運。"
    },
    {
        name: "蓄勢待發 🔋",
        summary: "現在是沉潛準備的時期，為了未來的爆發累積充足的能量。",
        work: "表面上看似沒有巨大進展，但你正在累積無形卻非常重要的經驗值。",
        study: "適合靜下心來重新打好基礎，把以前一知半解的觀念徹底釐清。",
        love: "這陣子給彼此一點個人空間，距離能夠產生美感，不用過度黏膩。",
        money: "暫時不會有大筆進帳，現在最適合好好規劃未來的理財與存錢目標。",
        conclusion: "不用著急，花開總有時，現在正是好好紮根成長的最佳時機。"
    },
    {
        name: "驚喜連連 🎁",
        summary: "打破平時的常規，今天絕對會有出乎意料的有趣好事發生！",
        work: "靈感大爆發！大膽提出不受限的創意點子會讓你在會議中大放異彩。",
        study: "試著接觸全新的領域或是課外知識，不經意的發現會讓你收穫滿滿。",
        love: "主動安排一場沒有計畫的旅行或驚喜約會，會為兩人帶來極大的浪漫。",
        money: "可能會收到意外的小禮物或是朋友的熱情請客，讓人心情十分愉悅。",
        conclusion: "保持最開放的心胸，大方擁抱今天可能會發生的所有未知吧！"
    },
    {
        name: "撥雲見日 🌤️",
        summary: "漫長的陰霾即將散去，事情終於迎來了期待已久的轉機。",
        work: "長期卡關、讓人頭痛的案子終於有了正面進展，心理壓力大幅減輕。",
        study: "一直搞不懂的複雜觀念突然間豁然開朗，彷彿有如神助一般順暢。",
        love: "雙方的誤會終於解開，或者終於看清並離開了一段不適合自己的關係。",
        money: "沉重的財務壓力開始緩解，之前的努力與投資有望看到綠色的回升。",
        conclusion: "最困難的時刻已經過去了，抬起頭來，前方將是明朗的晴空。"
    },
    {
        name: "平靜如水 💧",
        summary: "今天沒有大起大落的波折，是最適合放鬆身心、找回自己的一天。",
        work: "按照平日的例行公事穩定進行即可，不需要特別勉強自己強出頭。",
        study: "維持正常的讀書節奏，但千萬要記得幫自己安排足夠的休息時間。",
        love: "享受一個人的獨處時光，或與伴侶安靜地待在同個空間裡就很美好。",
        money: "今天不會有特別衝動的花費欲望，你的荷包非常安全，可以安心。",
        conclusion: "好好享受這份難得的寧靜，平淡的日常也是生活中的一種禮物。"
    },
    {
        name: "稍安勿躁 🛑",
        summary: "可能會遇到一些稍微惱人的小挫折，需要多準備一點耐心來應對。",
        work: "溝通上容易產生認知落差與誤會，發送重要訊息前請務必多檢查兩遍。",
        study: "精神注意力較不集中，建議將大範圍的任務拆解成小目標來分段完成。",
        love: "容易因為生活小事發生口角，告訴自己各退一步，海闊天空。",
        money: "小心衝動購物！結帳前先深呼吸問問自己，這是「需要」還是「想要」。",
        conclusion: "深呼吸，慢慢來其實比較快。今日通關的關鍵字叫做「保持冷靜」。"
    },
    {
        name: "轉念大吉 🔄",
        summary: "換個角度看待這個世界，你會看見截然不同的驚奇發現。",
        work: "看似吃虧、多做的工作，未來可能會為你帶來意想不到的寶貴人脈。",
        study: "嘗試用不同的方法或工具學習，原本枯燥乏味的內容也會變得很有趣。",
        love: "沒有完美的人，試著多看看另一半的優點，包容那些無傷大雅的小缺點吧。",
        money: "與其一直鑽牛角尖想著怎麼省錢，不如思考如何創造更多的自我價值。",
        conclusion: "這個世界是什麼樣子，完全取決於你選擇用什麼樣的眼光去看待它。"
    }
];

// DOM 元素獲取
const startView = document.getElementById('start-view');
const loadingView = document.getElementById('loading-view');
const resultView = document.getElementById('result-view');

const drawBtn = document.getElementById('draw-btn');
const retryBtn = document.getElementById('retry-btn');
const crystalBall = document.querySelector('.crystal-ball');

const resultTitle = document.getElementById('result-title');
const resultWork = document.getElementById('result-work');
const resultStudy = document.getElementById('result-study');
const resultLove = document.getElementById('result-love');
const resultMoney = document.getElementById('result-money');
const resultSummary = document.getElementById('result-summary');
const resultConclusion = document.getElementById('result-conclusion');

// 事件監聽
drawBtn.addEventListener('click', startFortuneTelling);
crystalBall.addEventListener('click', startFortuneTelling); // 點擊水晶球也可以占卜
retryBtn.addEventListener('click', resetView);

// 開始占卜流程
function startFortuneTelling() {
    // 隱藏首頁，顯示載入動畫
    startView.classList.remove('active');
    
    // 為了展現平滑動畫，延遲一點點再處理 display: none
    setTimeout(() => {
        loadingView.classList.add('active');
    }, 50);

    // 模擬與宇宙共鳴的隨機等待時間 (2~3秒)
    const delay = Math.random() * 1000 + 2000;
    
    setTimeout(() => {
        // 抽取結果
        const fortune = getRandomFortune();
        displayResult(fortune);
        
        // 隱藏載入，顯示結果
        loadingView.classList.remove('active');
        
        setTimeout(() => {
            resultView.classList.add('active');
            // 將視窗滾動到頂部，確保在手機上能清楚看到結果
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 50);

    }, delay); 
}

// 從陣列中隨機抽取結果
function getRandomFortune() {
    const randomIndex = Math.floor(Math.random() * fortunes.length);
    return fortunes[randomIndex];
}

// 渲染結果內容到畫面上
function displayResult(fortune) {
    resultTitle.textContent = fortune.name;
    resultSummary.textContent = fortune.summary;
    resultWork.textContent = fortune.work;
    resultStudy.textContent = fortune.study;
    resultLove.textContent = fortune.love;
    resultMoney.textContent = fortune.money;
    resultConclusion.textContent = fortune.conclusion;
    
    // 依據吉凶更換不同顏色特效 (客製化小樂趣)
    if(fortune.name.includes("大吉") || fortune.name.includes("中吉")) {
        resultTitle.style.color = "#fbbf24"; // 金色
        resultTitle.style.textShadow = "0 0 20px rgba(251, 191, 36, 0.5)";
    } else if(fortune.name.includes("稍安勿躁") || fortune.name.includes("平靜")) {
        resultTitle.style.color = "#60a5fa"; // 藍色
        resultTitle.style.textShadow = "0 0 20px rgba(96, 165, 250, 0.5)";
    } else {
        resultTitle.style.color = "#a78bfa"; // 紫色
        resultTitle.style.textShadow = "0 0 20px rgba(167, 139, 250, 0.5)";
    }
}

// 重製視圖，回到首頁
function resetView() {
    resultView.classList.remove('active');
    
    setTimeout(() => {
        startView.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
}

// 產生背景星光粒子特效
function createParticles() {
    const body = document.querySelector('body');
    const particleCount = 40; // 粒子數量

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // 隨機大小 (2px ~ 5px)
        const size = Math.random() * 3 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // 隨機位置 (100vh / 100vw 範圍內)
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${Math.random() * 100}vh`;
        
        // 隨機動畫參數
        const duration = Math.random() * 4 + 3; // 閃爍時間 3s~7s
        const delay = Math.random() * 4;        // 延遲播放 0s~4s
        
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        
        body.appendChild(particle);
    }
}

// 當畫面載入完畢時初始化
window.addEventListener('DOMContentLoaded', () => {
    createParticles();
});
