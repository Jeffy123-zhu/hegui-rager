// PDF生成功能（使用HTML打印方案，完美支持中文）
function downloadPDF() {
    const data = window.reportData;
    
    // 创建新窗口显示报告
    const printWindow = window.open('', '_blank');
    
    const htmlContent = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>等保合规检测报告</title>
    <style>
        @media print {
            @page { margin: 2cm; }
            body { margin: 0; }
            .page-break { page-break-after: always; }
            .no-print { display: none; }
        }
        
        body {
            font-family: "Microsoft YaHei", "PingFang SC", sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
        }
        
        .cover {
            text-align: center;
            padding: 100px 0;
        }
        
        .cover h1 {
            font-size: 36px;
            color: #667eea;
            margin-bottom: 60px;
        }
        
        .cover .info {
            text-align: left;
            display: inline-block;
            font-size: 16px;
            line-height: 2;
        }
        
        .cover .score {
            font-size: 72px;
            color: #667eea;
            font-weight: bold;
            margin: 40px 0 20px;
        }
        
        .cover .level {
            font-size: 24px;
            color: #666;
        }
        
        h2 {
            color: #667eea;
            border-bottom: 2px solid #667eea;
            padding-bottom: 10px;
            margin-top: 40px;
        }
        
        .category-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
            margin: 20px 0;
        }
        
        .category-card {
            border: 2px solid #e2e8f0;
            border-radius: 8px;
            padding: 20px;
            background: #f7fafc;
        }
        
        .category-card .name {
            color: #718096;
            font-size: 14px;
            margin-bottom: 10px;
        }
        
        .category-card .score {
            font-size: 32px;
            font-weight: bold;
            color: #2d3748;
        }
        
        .risk-section {
            background: #fff5f5;
            border-left: 4px solid #f56565;
            padding: 20px;
            margin: 20px 0;
        }
        
        .risk-section h3 {
            color: #c53030;
            margin-top: 0;
        }
        
        .risk-item {
            background: white;
            padding: 12px;
            margin: 10px 0;
            border-radius: 4px;
        }
        
        .suggestion-section {
            margin: 20px 0;
        }
        
        .suggestion-item {
            margin: 20px 0;
            padding: 15px;
            background: #f7fafc;
            border-left: 4px solid #667eea;
            border-radius: 4px;
        }
        
        .suggestion-item .title {
            font-weight: bold;
            color: #2d3748;
            margin-bottom: 8px;
        }
        
        .suggestion-item .content {
            color: #4a5568;
            padding-left: 20px;
        }
        
        .print-btn {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 24px;
            background: #667eea;
            color: white;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-size: 16px;
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
        }
        
        .print-btn:hover {
            background: #5568d3;
        }
    </style>
</head>
<body>
    <button class="print-btn no-print" onclick="window.print()">🖨️ 打印/保存为PDF</button>
    
    <!-- 第一页：封面 -->
    <div class="cover">
        <h1>等保合规检测报告</h1>
        <div class="info">
            <div><strong>公司名称：</strong>${data.userInfo.companyName}</div>
            <div><strong>系统名称：</strong>${data.userInfo.systemName}</div>
            <div><strong>等保级别：</strong>${data.userInfo.level}</div>
            <div><strong>所属行业：</strong>${data.userInfo.industry}</div>
            <div><strong>检测日期：</strong>${data.userInfo.date}</div>
        </div>
        <div class="score">${data.totalScore}</div>
        <div class="level">${data.scoreLevel}</div>
    </div>
    
    <div class="page-break"></div>
    
    <!-- 第二页：各类别得分 -->
    <h2>📊 各类别得分详情</h2>
    <div class="category-grid">
        ${Object.entries(data.categoryScores).map(([cat, score]) => `
            <div class="category-card">
                <div class="name">${cat}</div>
                <div class="score">${score}分</div>
            </div>
        `).join('')}
    </div>
    
    <div class="page-break"></div>
    
    <!-- 第三页：高风险项 -->
    <h2>⚠️ 高风险项清单</h2>
    <div class="risk-section">
        ${data.highRiskItems.length === 0 ? 
            '<div class="risk-item">✓ 太棒了！所有高风险项都已满足</div>' :
            data.highRiskItems.map((item, index) => `
                <div class="risk-item">
                    <strong>${index + 1}.</strong> 【${item.category}】${item.question}
                </div>
            `).join('')
        }
    </div>
    
    <div class="page-break"></div>
    
    <!-- 第四页：整改建议 -->
    <h2>💡 整改建议清单</h2>
    <div class="suggestion-section">
        ${questions.filter(q => data.allAnswers[q.id] < 100).map((item, index) => `
            <div class="suggestion-item">
                <div class="title">${index + 1}. 【${item.category}】${item.question}</div>
                <div class="content">
                    <strong>状态：</strong>${data.allAnswers[item.id] === 50 ? '部分满足' : '未满足'}<br>
                    <strong>建议：</strong>${item.suggestion}
                </div>
            </div>
        `).join('')}
        
        ${questions.filter(q => data.allAnswers[q.id] < 100).length === 0 ? 
            '<div class="suggestion-item"><div class="title">✓ 完美！所有检查项都已满足</div></div>' : 
            ''
        }
    </div>
    
    <div style="margin-top: 60px; padding: 20px; background: #f7fafc; border-radius: 8px; text-align: center;">
        <p style="color: #718096; margin: 0;">
            本报告由等保合规自检工具自动生成，仅供参考<br>
            如需完整整改方案和等保申报材料，请联系获取付费版服务
        </p>
    </div>
</body>
</html>
    `;
    
    printWindow.document.write(htmlContent);
    printWindow.document.close();
}
