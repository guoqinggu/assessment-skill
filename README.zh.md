# 能力评估 Skill

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![OpenCode Skill](https://img.shields.io/badge/OpenCode-Skill-blue.svg)]()

> 综合技能评估系统，评估能力水平，识别知识缺口，生成个性化学习建议。

[English](README.md) | **中文**

---

## 🌟 功能特性

- 🎯 **多维度评估** - 技术、概念和实践技能
- 📊 **技能雷达图** - 优势和劣势的可视化展示
- 🔍 **缺口分析** - 精准识别需要学习的内容
- 🎓 **等级分类** - 新手/初级/中级/高级/专家
- 📈 **进度追踪** - 对比多次评估结果
- 🔄 **自适应测试** - 根据表现调整难度
- 🎯 **学习计划集成** - 自动生成个性化学习计划
- 📱 **交互式 CLI** - 美观的终端界面

---

## 📦 安装方法

### 方法一：一键安装（推荐）

```bash
curl -fsSL https://raw.githubusercontent.com/yourusername/assessment-skill/main/install.sh | bash
```

### 方法二：手动安装

```bash
git clone https://github.com/yourusername/assessment-skill.git
cd assessment-skill
./install.sh
```

### 方法三：直接复制

```bash
mkdir -p ~/.config/opencode/skills/assessment
cp assessment.js ~/.config/opencode/skills/assessment/
cp SKILL.md ~/.config/opencode/skills/assessment/
chmod +x ~/.config/opencode/skills/assessment/assessment.js
```

---

## 🚀 快速开始

### 1. 创建第一次评估

```bash
# 创建评估目录
mkdir ~/python-assessment
cd ~/python-assessment

# 初始化评估
assessment init
```

**交互式设置：**
```
评估主题: Python 编程
评估类型 (self/test/practical): self
评估场景 (diagnostic/formative/summative): diagnostic
经验年限: 0
目标水平: intermediate
```

### 2. 进行评估

```bash
assessment start
```

**自评过程：**
```
📝 Python 编程评估

1. 变量和数据类型（权重: 15%）
   1. 基础变量
   2. 所有基本类型
   3. 复杂类型
   4. 类型提示
   5. 元类

你的评分 (1-5): 2
信心度 (high/medium/low): medium

2. 控制流（权重: 20%）
   ...
```

### 3. 查看结果

```bash
assessment results
```

**输出示例：**
```
📊 Python 编程评估结果
============================================================

总体分数: 52/100 (中级)

进度: [████████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░] 52%

能力得分：
变量和数据类型: 60% (中级)
控制流: 75% (高级) ✅
函数: 50% (中级) ⚠️
面向对象: 30% (初级) ❌
错误处理: 25% (初级) ❌
模块: 40% (初级) ❌

优先知识缺口：
1. 错误处理 (25%) - 需提升 35%
2. 面向对象 (30%) - 需提升 30%
3. 模块 (40%) - 需提升 20%
```

### 4. 生成学习计划

```bash
assessment generate-plan
```

**创建文件：** `learning-plan.json`
```json
{
  "name": "Python - 个性化计划",
  "based_on": "assessment_2026-02-14",
  "target_level": "Advanced",
  "tasks": {
    "1.1": {
      "name": "掌握错误处理",
      "competency": "error_handling",
      "gap_score": 25,
      "priority": 1,
      "estimated_hours": 5
    },
    "1.2": {
      "name": "学习面向对象原理",
      "competency": "oop",
      "gap_score": 30,
      "priority": 2,
      "estimated_hours": 4
    }
  }
}
```

### 5. 开始学习

```bash
# 配合 learning-plan skill 使用
mkdir ~/python-learning
cd ~/python-learning
cp -r ~/.config/opencode/skills/learning-plan/templates/* .
cp ~/python-assessment/learning-plan.json data/config.json

node scripts/task-manager.js list
node scripts/task-manager.js start 1.1
```

---

## 📖 使用指南

### 命令列表

#### `init` - 初始化评估

```bash
assessment init
```

创建评估结构：
- `assessment.json` - 配置
- `data/` - 评估数据
- `reports/` - 生成的报告
- `questions.md` - 评估问题

#### `start` - 进行评估

```bash
assessment start
```

**评估类型：**

**自评模式：**
- 每个能力维度自评 1-5 分
- 快速（5-10 分钟）
- 适合大技能领域

**知识测试：**
- 选择题
- 编程挑战
- 标准化（15-30 分钟）

**实践评估：**
- 构建可运行方案
- 全面（1-3 小时）
- 适合动手技能

#### `results` - 查看最新结果

```bash
assessment results
```

显示：
- 总体分数和等级
- 能力分解
- 知识缺口
- 优势领域
- 学习建议

#### `progress` - 查看历史进度

```bash
assessment progress
```

对比多次评估：
```
日期          | 分数  | 等级        | 变化
------------------------------------------------------------
2026/2/14     |  52   | 中级        | -
2026/2/28     |  68   | 中级        | +16
2026/3/14     |  75   | 高级        | +7

总结：
总提升: +23 分
评估次数: 3
```

#### `generate-plan` - 生成学习计划

```bash
assessment generate-plan
```

基于缺口创建个性化计划：
- 优先薄弱领域
- 估算学习时间
- 兼容 learning-plan skill

---

## 📊 评估配置

### 定义能力维度

编辑 `assessment.json`：

```json
{
  "subject": "Python 编程",
  "competencies": [
    {
      "id": "variables",
      "name": "变量和数据类型",
      "weight": 15,
      "levels": [
        "基础变量（int, str）",
        "理解所有基本类型",
        "能使用复杂类型",
        "了解类型提示",
        "掌握动态类型"
      ]
    },
    {
      "id": "control_flow",
      "name": "控制流",
      "weight": 20,
      "levels": [
        "基本 if 语句",
        "if/else 和简单循环",
        "嵌套条件",
        "列表推导式",
        "生成器和迭代器"
      ]
    }
  ]
}
```

### 评分系统

| 分数 | 等级 | 描述 |
|------|------|------|
| 0-20 | 新手 | 刚开始 |
| 21-40 | 初级 | 基础知识 |
| 41-60 | 中级 | 能应用，有缺口 |
| 61-80 | 高级 | 技能扎实 |
| 81-100 | 专家 | 能教别人 |

### 加权评分

```
总分 = Σ(能力得分 × 权重) / 总权重

示例：
变量 (85 × 0.15) = 12.75
控制流 (75 × 0.20) = 15.0
函数 (60 × 0.25) = 15.0
面向对象 (45 × 0.25) = 11.25
错误处理 (40 × 0.15) = 6.0
-----------------------------------
总分: 60.0/100 = 中级
```

---

## 🎯 最佳实践

### 何时进行评估

**学习前（诊断）：**
- 开始新主题
- 课程前评估
- 识别先决条件

**学习中（形成性）：**
- 计划进行到一半
- 复杂模块前
- 感到困难时

**学习后（总结性）：**
- 完成计划
- 认证准备
- 面试准备

**定期评估：**
- 季度审查
- 职业规划
- 技能维护

### 评估频率

| 场景 | 频率 | 目的 |
|------|------|------|
| 新主题 | 开始时一次 | 诊断 |
| 长期学习 | 每 2 周 | 追踪进度 |
| 技能维护 | 每季度 | 防止退化 |
| 职业转型 | 每月 | 快速提升 |
| 认证 | 每周 | 确保通过 |

### 诚实评估

**✅ 应该：**
- 诚实对待自己的水平
- 标记不确定的答案
- 把低分看作机会
- 关注改进

**❌ 不应该：**
- 高估能力
- 猜测答案
- 跳过难题
- 担心分数

---

## 🔧 高级用法

### 多次评估

为不同技能创建评估：

```bash
# Python 评估
mkdir ~/python-assessment && cd ~/python-assessment
assessment init

# JavaScript 评估
mkdir ~/js-assessment && cd ~/js-assessment
assessment init

# 软技能评估
mkdir ~/communication-assessment && cd ~/communication-assessment
assessment init
```

### 重新评估

```bash
# 重评同一评估
assessment start

# 与基线对比
assessment progress

# 查看改进领域
```

### 自定义题库

编辑 `questions.md`：

```markdown
## Python 编程问题

### 变量（难度: 2）
问: print(type([1, 2, 3])) 的输出是什么？
答: <class 'list'>

### 函数（难度: 3）
问: 编写处理除以零的函数
```python
def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None
```
```

### 团队技能图谱

```bash
# 评估整个团队
mkdir ~/team-assessment
cd ~/team-assessment

# 为每个成员创建评估
echo "team-skills.json" <<EOF
{
  "members": [
    {"name": "Alice", "python": 75, "javascript": 60},
    {"name": "Bob", "python": 40, "javascript": 85}
  ],
  "gaps": ["DevOps", "Testing"],
  "training_plan": "..."
}
EOF
```

---

## 🤝 与 Learning-Plan Skill 集成

### 自动生成计划

评估完成后：

1. **分析缺口** - 识别分数 < 60 的领域
2. **优先级排序** - 按重要性和缺口大小加权
3. **生成任务** - 创建学习任务
4. **设定时间线** - 根据缺口估算时间
5. **输出计划** - 兼容格式

**工作流：**
```bash
# 1. 评估
assessment init
assessment start

# 2. 生成计划
assessment generate-plan

# 3. 学习
cp learning-plan.json ~/my-learning/data/config.json
cd ~/my-learning
node scripts/task-manager.js start 1.1

# 4. 重评（2-4 周后）
cd ~/my-assessment
assessment start
assessment progress
```

### 进度关联

追踪学习如何提升分数：

```bash
assessment correlation --learning-plan=~/my-python-plan

# 显示：
# - 学习时长 vs 分数提升
# - 哪些活动最有效
# - 预测最终分数
```

---

## 📝 示例

### 示例 1：课前评估

**场景：** 开始 Python 训练营

```bash
assessment init
# 主题: Python 编程
# 类型: 标准
# 场景: 课前诊断
# 目标: 识别需要复习的内容

assessment start
# 30 分钟测试
# 显示: 基础扎实，面向对象薄弱
# 建议: 课前复习面向对象
```

### 示例 2：认证准备

**场景：** AWS Solutions Architect 考试

```bash
assessment init
# 主题: AWS Solutions Architect
# 类型: 全面
# 场景: 认证准备
# 目标: 通过 SAA-C03

assessment start --mode=practical
# 2 小时实践
# 构建多层架构
# 准备度: 72/100 (中级)
# 缺口: VPC 网络 (45%)

assessment generate-plan
# 创建 3 周强化计划
```

### 示例 3：职业转型

**场景：** 前端 → 全栈

```bash
assessment init
# 主题: 后端开发
# 类型: 360° 评估
# 场景: 职业转型
# 目标: 全栈能力

assessment start --mode=peer
# 提交作品集
# 代码审查
# 系统设计讨论

assessment skill-gap --target=fullstack
# 显示确切需要学什么
# 时间线: 12 周到全栈
```

---

## 🐛 故障排除

### 结果不一致

**解决方案：**
- 确保测试条件一致
- 避免疲劳（休息一下）
- 评估间等待足够时间

### 评估焦虑

**记住：**
- 评估帮助你学习
- 结果是私密的
- 低分显示关注点
- 目的是成长，不是评判

### 技术问题

```bash
# 检查安装
which assessment
ls -la ~/.config/opencode/skills/assessment/

# 检查依赖
node --version  # 应为 14+

# 清除缓存
rm -rf data/*.json
assessment init
```

---

## 📊 数据格式

### assessment.json

```json
{
  "subject": "Python 编程",
  "type": "self",
  "context": "diagnostic",
  "target": "advanced",
  "created": "2026-02-14",
  "competencies": [
    {
      "id": "variables",
      "name": "变量和数据类型",
      "weight": 15,
      "levels": ["等级 1", "等级 2", "等级 3", "等级 4", "等级 5"]
    }
  ]
}
```

### data/responses.json

```json
{
  "assessments": [
    {
      "date": "2026-02-14",
      "scores": {
        "variables": 2,
        "control_flow": 3,
        "functions": 2
      },
      "confidence": {
        "variables": "medium",
        "control_flow": "high",
        "functions": "low"
      }
    }
  ]
}
```

### data/results.json

```json
{
  "history": [
    {
      "date": "2026-02-14",
      "overallScore": 52,
      "level": "Intermediate",
      "competencies": { ... },
      "gaps": [ ... ],
      "strengths": [ ... ]
    }
  ]
}
```

---

## 🛣️ 开发路线图

- [ ] Web 评估界面
- [ ] 题库市场
- [ ] AI 生成问题
- [ ] 同伴评估功能
- [ ] 与 LMS 平台集成
- [ ] 移动应用
- [ ] 团队分析仪表盘
- [ ] 行业基准对比

---

## 🤝 贡献指南

欢迎贡献！可贡献领域：

- 额外评估模板
- 各主题题库
- 可视化改进
- 语言翻译
- 文档

---

## 📄 许可证

MIT 许可证

---

**评估愉快！** 🎯✨

[⬆ 回到顶部](#能力评估-skill)
