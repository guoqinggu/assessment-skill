# OpenCode Skill 开发能力评估示例

本文档展示如何使用 assessment skill 评估 OpenCode Skill 开发能力。

---

## 🚀 快速开始

```bash
# 创建评估目录
mkdir ~/skill-dev-assessment
cd ~/skill-dev-assessment

# 初始化评估
assessment init
```

**输入：**
- Subject: `skill development` 或 `opencode skill`
- Type: `self`
- Context: `diagnostic`
- Experience: `0` (或其他)
- Target: `advanced`

---

## 📊 6 维度评估体系

### 1. Skill Structure & Format (权重: 20%)

评估对 SKILL.md 结构和格式的理解：

| 等级 | 描述 | 分数 |
|------|------|------|
| 1 | 了解基本的 YAML frontmatter | 20% |
| 2 | 掌握完整的 Skill.md 结构 | 40% |
| 3 | 理解 categories 和 skills 关系 | 60% |
| 4 | 使用高级 metadata 和配置 | 80% |
| 5 | 设计复杂的 skill 架构 | 100% |

**示例自评：**
```
你知道 SKILL.md 文件的基本结构吗？
1 - 完全不了解
2 - 知道有 YAML frontmatter
3 - 能写出完整的 skill 文档
4 - 理解所有字段的用途
5 - 能设计多层级复杂 skill

你的评级: 3 (Intermediate)
```

---

### 2. Documentation Writing (权重: 25%)

评估文档编写能力：

| 等级 | 描述 | 分数 |
|------|------|------|
| 1 | 能写基本的功能描述 | 20% |
| 2 | 编写清晰的步骤说明 | 40% |
| 3 | 编写完整的用户指南 | 60% |
| 4 | 支持多语言文档 | 80% |
| 5 | 专业级技术文档 | 100% |

**关键能力：**
- ✅ 清晰的任务描述
- ✅ 完整的使用示例
- ✅ 良好的格式组织
- ✅ 中英文双语支持

---

### 3. Prompt Engineering (权重: 25%)

评估 Prompt 设计能力：

| 等级 | 描述 | 分数 |
|------|------|------|
| 1 | 编写基础指令 | 20% |
| 2 | 使用 6 要素框架 | 40% |
| 3 | 管理复杂上下文 | 60% |
| 4 | 掌握高级模式 | 80% |
| 5 | 专家级 Prompt 设计 | 100% |

**6 要素框架检查清单：**
- [ ] TASK: 明确的原子化目标
- [ ] EXPECTED OUTCOME: 可验证的成功标准
- [ ] REQUIRED TOOLS: 显式工具白名单
- [ ] MUST DO: 详尽的要求列表
- [ ] MUST NOT DO: 禁止的行为
- [ ] CONTEXT: 文件路径和约束

---

### 4. Best Practices (权重: 15%)

评估最佳实践掌握程度：

| 等级 | 描述 | 分数 |
|------|------|------|
| 1 | 遵循基本规范 | 20% |
| 2 | 使用 TDD 方法 | 40% |
| 3 | 完善的错误处理 | 60% |
| 4 | 验证和审查机制 | 80% |
| 5 | 精通所有设计模式 | 100% |

**最佳实践要点：**
- TDD: 先写测试再实现
- DRY: 不要重复自己
- YAGNI: 不要过度设计
- 频繁提交: 小步快跑
- 验证优先: 每个任务后验证

---

### 5. Integration & Testing (权重: 10%)

评估集成和测试能力：

| 等级 | 描述 | 分数 |
|------|------|------|
| 1 | 开发独立 skill | 20% |
| 2 | 组合多个 skills | 40% |
| 3 | 集成到工作流 | 60% |
| 4 | 构建复杂管道 | 80% |
| 5 | 设计完整生态系统 | 100% |

**示例：**
```
你能让 assessment skill 和 learning-plan skill 配合工作吗？
- assessment 评估缺口
- learning-plan 生成个性化计划
- 形成完整闭环
```

---

### 6. OpenCode Tools (权重: 5%)

评估 OpenCode 工具使用熟练度：

| 等级 | 描述 | 分数 |
|------|------|------|
| 1 | 使用基础工具 | 20% |
| 2 | 组合多种工具 | 40% |
| 3 | 高级技术技巧 | 60% |
| 4 | 自定义工作流 | 80% |
| 5 | 工具链精通 | 100% |

**核心工具：**
- Read/Write/Edit
- Grep/Glob
- Bash
- LSP 工具
- task 代理

---

## 📈 评估示例输出

### 典型评估结果

```yaml
评估主题: OpenCode Skill Development
总体分数: 58/100 (Intermediate)

维度得分:
  Skill Structure & Format:     65% ✅ (Advanced)
  Documentation Writing:        70% ✅ (Advanced)
  Prompt Engineering:           45% ⚠️  (Beginner)
  Best Practices:               50% ⚠️  (Beginner)
  Integration & Testing:        60% ✅ (Intermediate)
  OpenCode Tools:               55% ⚠️  (Beginner)

知识缺口 (低于 60%):
1. Prompt Engineering (45%) - 需提升 25%
2. Best Practices (50%) - 需提升 20%
3. OpenCode Tools (55%) - 需提升 15%

优势领域 (高于 70%):
1. Documentation Writing (70%)

建议学习路径:
  Week 1-2: 深入学习 6 要素 Prompt 框架
  Week 3-4: 掌握 TDD 和最佳实践
  Week 5-6: 精通 OpenCode 工具组合
  
预计达到 Advanced (70分) 需要: 6 周
```

---

## 🎯 学习计划生成

基于评估结果自动生成学习计划：

```bash
assessment generate-plan
```

生成 `learning-plan.json`:

```json
{
  "name": "OpenCode Skill Development - Personalized Plan",
  "target_level": "Advanced",
  "tasks": {
    "1.1": {
      "name": "Master 6-Element Prompt Framework",
      "competency": "prompt_engineering",
      "gap_score": 45,
      "duration": "8h",
      "priority": 1
    },
    "1.2": {
      "name": "Learn TDD and Best Practices",
      "competency": "best_practices",
      "gap_score": 50,
      "duration": "6h",
      "priority": 2
    },
    "1.3": {
      "name": "Advanced OpenCode Tools",
      "competency": "tool_usage",
      "gap_score": 55,
      "duration": "4h",
      "priority": 3
    }
  }
}
```

---

## 💡 使用建议

### 评估时机

1. **开始开发 Skill 前** - 了解自己的能力水平
2. **开发过程中** - 检查进步情况
3. **完成 Skill 后** - 总结经验

### 提升路径

**Novice → Beginner (0-40分):**
- 学习 SKILL.md 基本结构
- 阅读现有 skill 文档
- 模仿简单示例

**Beginner → Intermediate (40-60分):**
- 实践 6 要素 Prompt 框架
- 编写完整的 skill 文档
- 学习最佳实践

**Intermediate → Advanced (60-80分):**
- 开发复杂 skill
- 集成多个 skills
- 编写多语言文档

**Advanced → Expert (80-100分):**
- 设计 skill 生态系统
- 贡献到社区
- 创新设计模式

---

## 🔧 进阶：自定义评估

编辑 `assessment.json` 添加自定义维度：

```json
{
  "subject": "My Custom Skill Assessment",
  "competencies": [
    {
      "id": "custom_dimension",
      "name": "Custom Skill Area",
      "weight": 20,
      "levels": [
        "Level 1 - Basic",
        "Level 2 - Developing",
        "Level 3 - Intermediate",
        "Level 4 - Advanced",
        "Level 5 - Expert"
      ]
    }
  ]
}
```

---

## 📚 参考资源

- [SKILL.md 规范文档](../SKILL.md)
- [6 要素 Prompt 框架](../../learning-plan-skill/README.md)
- [最佳实践指南](../../learning-plan-skill/BEST-PRACTICES.md)

---

**开始评估你的 Skill 开发能力吧！** 🚀
