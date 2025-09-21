const questions = [
    "アキドネはツナロを食べる。○か✕か？",
    "サボンの夢はモツヤキの匂いがする。○か✕か？",
    "ピラルクは逆さまに泳ぐ。○か✕か？",
    "ポポロは時々、空を飛ぶ。○か✕か？",
    "ケロメの口はいつも西を向いている。○か✕か？",
    "シュリンプは夜しか歩かない。○か✕か？",
    "ペッパーを吸うと頭が軽くなる。○か✕か？",
    "アキモトは怒ると体が黄色くなる。○か✕か？",
    "ナロミはいつも下を向いている。○か✕か？",
    "ケルルの木は三本足で歩く。○か✕か？",
    "シグナは歌を歌うと眠くなる。○か✕か？",
    "ピカリンは光を吸うと大きくなる。○か✕か？",
    "ツムツムは逆から読むとツムツムである。○か✕か？",
    "ボンボンは水の匂いがする。○か✕か？",
    "カメロは太陽に触れると溶ける。○か✕か？",
    "フガシは夜になると色が消える。○か✕か？",
    "マグロは泳いでいる時だけ笑う。○か✕か？",
    "テレテは空を飛ぶ。○か✕か？",
    "ジムシはいつも怒っている。○か✕か？",
    "ラムネは月を見ると泣く。○か✕か？",
    "ウノは10本足で歩く。○か✕か？",
    "ソーヤは水に触れると凍る。○か✕か？",
    "マカロンは食べると体が軽くなる。○か✕か？",
    "ピコロは常に南を向いている。○か✕か？",
    "ギロロは逆立ちすると目が光る。○か✕か？",
    "モモは喋る。○か✕か？",
    "キリコは喋る時に体が揺れる。○か✕か？",
    "パタパタは空を飛ぶ。○か✕か？",
    "シュナは水に触れると色が消える。○か✕か？",
    "カナタは逆立ちすると眠くなる。○か✕か？",
    "ハムシは逆さまに泳ぐ。○か✕か？",
    "ポポロは怒ると体が赤くなる。○か✕か？",
    "プリモは夜になると色が消える。○か✕か？",
    "コロロは空腹になると光を放つ。○か✕か？",
    "タミはいつも下を向いている。○か✕か？",
    "ルパンは3本足で歩く。○か✕か？",
    "ポテトは逆立ちすると目が光る。○か✕か？",
    "ササミは月を見ると泣く。○か✕か？"
];

let currentQuestion = 0;
let selectedQuestions = [];
let gameActive = false;

function startGame() {
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    currentQuestion = 0;
    selectedQuestions = [];
    gameActive = true;
    selectRandomQuestions();
    showQuestion();
}

function selectRandomQuestions() {
    const shuffled = [...questions].sort(() => 0.5 - Math.random());
    selectedQuestions = shuffled.slice(0, 10);
}

function showQuestion() {
    const questionElement = document.getElementById('question');
    const counterElement = document.getElementById('question-counter');
    const resultElement = document.getElementById('result');
    const nextButton = document.getElementById('next-button');
    
    questionElement.textContent = selectedQuestions[currentQuestion];
    counterElement.textContent = `第${currentQuestion + 1}問`;
    
    // 10問目の煽りメッセージ
    if (currentQuestion === 9) {
        const excitementMsg = document.createElement('div');
        excitementMsg.style.cssText = `
            font-size: 2em;
            font-weight: 900;
            color: #e74c3c;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
            margin: 20px 0;
            animation: bounce 1s infinite;
        `;
        excitementMsg.textContent = 'いよいよ、最終問題です！';
        questionElement.parentNode.insertBefore(excitementMsg, questionElement);
        
        setTimeout(() => {
            excitementMsg.remove();
        }, 3000);
    }
    
    resultElement.classList.remove('show');
    nextButton.classList.remove('show');
    
    // プールをクリック可能にする
    document.querySelectorAll('.pool').forEach(pool => {
        pool.style.pointerEvents = 'auto';
        pool.style.opacity = '1';
    });

    // キャラクターをリセット
    resetCharacters();
}

function resetCharacters() {
    const characters = document.querySelectorAll('.character');
    characters.forEach(char => {
        char.classList.remove('jump-animation');
        char.style.display = 'block';
    });
}

function selectAnswer(isO) {
    if (!gameActive) return;
    
    // プールをクリック不可にする
    document.querySelectorAll('.pool').forEach(pool => {
        pool.style.pointerEvents = 'none';
        pool.style.opacity = '0.7';
    });

    // ジャンプアニメーション
    const selectedCharacter = isO ? 
        document.getElementById('character-o') : 
        document.getElementById('character-x');
    
    selectedCharacter.classList.add('jump-animation');
    
    // 他のキャラクターを隠す
    const otherCharacter = isO ? 
        document.getElementById('character-x') : 
        document.getElementById('character-o');
    
    setTimeout(() => {
        otherCharacter.style.display = 'none';
    }, 500);

    // 結果を表示
    setTimeout(() => {
        showResult(isO);
    }, 1000);
}

function showResult(playerChoice) {
    const resultElement = document.getElementById('result');
    const nextButton = document.getElementById('next-button');
    
    let isCorrect;
    
    if (currentQuestion < 9) {
        // 1-9問目は必ず正解
        isCorrect = true;
    } else {
        // 10問目は本当の運試し（50%の確率）
        isCorrect = Math.random() < 0.5;
    }
    
    if (isCorrect) {
        if (currentQuestion < 9) {
            // 1-9問目は演出なしでシンプルに
            resultElement.textContent = '正解';
            resultElement.className = 'result show correct';
            nextButton.classList.add('show');
        } else {
            // 10問目成功時の特別演出
            resultElement.textContent = 'まさに！奇跡！';
            resultElement.className = 'result show correct';
            createConfetti();
            playSuccessSound();
            
            setTimeout(() => {
                showGrandClear();
            }, 2000);
        }
    } else {
        // ゲームオーバー（10問目のみ）
        resultElement.textContent = '不正解';
        resultElement.className = 'result show incorrect';
        playFailSound();
        
        setTimeout(() => {
            showGameOver();
        }, 2000);
    }
}

function createConfetti() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = ['#ffd93d', '#ff6b6b', '#4ecdc4', '#a8e6cf', '#fab1a0'][Math.floor(Math.random() * 5)];
            confetti.style.animationDelay = Math.random() * 2 + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 50);
    }
}

function createFireworks() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.className = 'fireworks';
            firework.style.left = Math.random() * 100 + '%';
            firework.style.top = Math.random() * 100 + '%';
            firework.style.backgroundColor = ['#ff6b6b', '#4ecdc4', '#ffd93d', '#a8e6cf', '#fab1a0'][Math.floor(Math.random() * 5)];
            document.body.appendChild(firework);
            
            setTimeout(() => {
                firework.remove();
            }, 1000);
        }, i * 100);
    }
}

function showGrandClear() {
    const grandClear = document.getElementById('grand-clear');
    grandClear.style.display = 'flex';
    createFireworks();
    createConfetti();
    
    // 継続的な花火エフェクト
    const fireworkInterval = setInterval(() => {
        createFireworks();
    }, 1500);
    
    setTimeout(() => {
        clearInterval(fireworkInterval);
    }, 10000);
    
    gameActive = false;
}

function showGameOver() {
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('game-over-screen').style.display = 'flex';
    gameActive = false;
}

function nextQuestion() {
    currentQuestion++;
    showQuestion();
}

function restartGame() {
    // 全画面をリセット
    document.getElementById('start-screen').style.display = 'flex';
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('game-over-screen').style.display = 'none';
    document.getElementById('grand-clear').style.display = 'none';
    
    currentQuestion = 0;
    gameActive = false;
}

function playSuccessSound() {
    // 音声効果をシミュレート（実際のブラウザ環境では音声ファイルを使用）
    console.log('🎉 成功音再生');
}

function playFailSound() {
    // 音声効果をシミュレート（実際のブラウザ環境では音声ファイルを使用）
    console.log('😢 失敗音再生');
}

// 初期化
document.addEventListener('DOMContentLoaded', function() {
    // ゲーム開始時の設定
    console.log('奇跡のジャンプ ゲーム開始準備完了！');
});