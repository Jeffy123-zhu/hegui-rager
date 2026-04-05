// 全局状态
let userInfo = {};
let answers = {};

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    renderQuestions();
});

// 步骤切换
function goToStep1() {
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    document.getElementById('step1').classList.add('active');
}

function goToStep2() {
    // 验证基本信息
    const companyName = document.getElementById('companyName').value.trim();
    const systemName = document.getElementById('systemName').value.trim();
    
    if (!companyName || !systemName) {
        alert('请填写完整的基本信息');
        return;
    }
    
    userInfo = {
        companyName,
        systemName,
        level: document.getElementById('level').value,
        industry: document.getElementById('industry').value,
        date: new Date().toLocaleDateString('zh-CN')
    };
    
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    document.getElementById('step2').classList.add('active');
    updateProgress();
}

function goToStep3() {
    // 检查是否所有题目都已回答
    const unanswered = questions.filter(q => !answers[q.id]);
    if (unanswered.length > 0) {
        alert(`还有 ${unanswered.length} 道题未回答，请完成所有题目`);
        return;
    }
    
    calculateResults();
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    document.getElementById('step3').classList.add('active');
}

// 渲染问卷
function renderQuestions() {
    const container = document.getElementById('questionContainer');
    container.innerHTML = '';
    
    questions.forEach((q, index) => {
        const div = document.createElement('div');
        div.className = 'question-item';
        div.innerHTML = `
            <div class="question-title">${index + 1}. ${q.question}</div>
            <div class="question-category">【${q.category}】${q.isHighRisk ? ' ⚠️ 高风险项' : ''}</div>
            <div class="question-options">
                <button class="option-btn" onclick="selectAnswer(${q.id}, 100, this)">✓ 已满足</button>
                <button class="option-btn" onclick="selectAnswer(${q.id}, 50, this)">△ 部分满足</button>
                <button class="option-btn" onclick="selectAnswer(${q.id}, 0, this)">✗ 未满足</button>
            </div>
        `;
        container.appendChild(div);
    });
}

// 选择答案
function selectAnswer(questionId, score, element) {
    answers[questionId] = score;
    
    // 更新按钮状态
    const questionItem = element.closest('.question-item');
    questionItem.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    element.classList.add('selected');
    
    updateProgress();
}

// 更新进度
function updateProgress() {
    const answered = Object.keys(answers).length;
    const total = questions.length;
    const percentage = (answered / total) * 100;
    
    document.getElementById('progressFill').style.width = percentage + '%';
    document.getElementById('progressText').textContent = `${answered}/${total}`;
}

// 计算结果
function calculateResults() {
    // 按类别计算得分
    const categoryScores = {};
    categories.forEach(cat => {
        const catQuestions = questions.filter(q => q.category === cat);
        const catAnswers = catQuestions.map(q => answers[q.id]);
        const avgScore = catAnswers.reduce((a, b) => a + b, 0) / catAnswers.length;
        categoryScores[cat] = Math.round(avgScore);
    });
    
    // 计算总分（高风险项权重1.5）
    let totalWeightedScore = 0;
    let totalWeight = 0;
    
    questions.forEach(q => {
        const weight = q.isHighRisk ? 1.5 : 1;
        totalWeightedScore += answers[q.id] * weight;
        totalWeight += weight;
    });
    
    const totalScore = Math.round(totalWeightedScore / totalWeight);
    
    // 显示总分
    document.getElementById('totalScore').textContent = totalScore;
    
    let scoreLevel = '';
    if (totalScore >= 90) scoreLevel = '优秀 - 合规性良好';
    else if (totalScore >= 75) scoreLevel = '良好 - 基本合规';
    else if (totalScore >= 60) scoreLevel = '及格 - 存在风险';
    else scoreLevel = '不及格 - 高风险';
    
    document.getElementById('scoreLevel').textContent = scoreLevel;
    
    // 显示各类别得分
    const categoryContainer = document.getElementById('categoryScores');
    categoryContainer.innerHTML = '';
    Object.entries(categoryScores).forEach(([cat, score]) => {
        const div = document.createElement('div');
        div.className = 'category-item';
        div.innerHTML = `
            <div class="category-name">${cat}</div>
            <div class="category-score">${score}分</div>
        `;
        categoryContainer.appendChild(div);
    });
    
    // 显示高风险项
    const riskList = document.getElementById('riskList');
    const highRiskItems = questions.filter(q => q.isHighRisk && answers[q.id] < 100);
    
    if (highRiskItems.length === 0) {
        riskList.innerHTML = '<div class="risk-item">✓ 太棒了！所有高风险项都已满足</div>';
    } else {
        riskList.innerHTML = '';
        highRiskItems.forEach(q => {
            const div = document.createElement('div');
            div.className = 'risk-item';
            div.textContent = `【${q.category}】${q.question}`;
            riskList.appendChild(div);
        });
    }
    
    // 保存结果供PDF使用
    window.reportData = {
        userInfo,
        totalScore,
        scoreLevel,
        categoryScores,
        highRiskItems,
        allAnswers: answers
    };
}

// 显示付费升级
function showUpgrade() {
    alert('付费版功能（¥999）包含：\n\n✓ 完整整改方案（每项具体操作步骤）\n✓ 等保申报材料模板\n✓ 1次在线答疑服务\n\n联系方式：[您的联系方式]');
}
