# Assessment Skill

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![OpenCode Skill](https://img.shields.io/badge/OpenCode-Skill-blue.svg)]()

> Comprehensive skill assessment system that evaluates competency levels, identifies knowledge gaps, and generates personalized learning recommendations.

**English** | [中文](README.zh.md)

---

## 🌟 Features

- 🎯 **Multi-Dimensional Assessment** - Technical, conceptual, and practical skills
- 📊 **Skill Radar Visualization** - Visual representation of strengths and weaknesses
- 🔍 **Gap Analysis** - Identify exactly what you need to learn
- 🎓 **Level Classification** - Novice/Beginner/Intermediate/Advanced/Expert
- 📈 **Progress Tracking** - Compare assessments over time
- 🔄 **Adaptive Testing** - Adjusts difficulty based on performance
- 🎯 **Learning Plan Integration** - Auto-generates personalized study plans
- 📱 **Interactive CLI** - Beautiful terminal interface

---

## 📦 Installation

### Option 1: One-Command Install (Recommended)

```bash
curl -fsSL https://raw.githubusercontent.com/yourusername/assessment-skill/main/install.sh | bash
```

### Option 2: Manual Installation

```bash
git clone https://github.com/yourusername/assessment-skill.git
cd assessment-skill
./install.sh
```

### Option 3: Direct Copy

```bash
mkdir -p ~/.config/opencode/skills/assessment
cp assessment.js ~/.config/opencode/skills/assessment/
cp SKILL.md ~/.config/opencode/skills/assessment/
chmod +x ~/.config/opencode/skills/assessment/assessment.js
```

---

## 🚀 Quick Start

### 1. Create Your First Assessment

```bash
# Create assessment directory
mkdir ~/python-assessment
cd ~/python-assessment

# Initialize assessment
assessment init
```

**Interactive Setup:**
```
Subject to assess: Python Programming
Type (self/test/practical): self
Context (diagnostic/formative/summative): diagnostic
Years of experience: 0
Target level: intermediate
```

### 2. Take the Assessment

```bash
assessment start
```

**Self-Assessment Process:**
```
📝 Python Programming Assessment

1. Variables and Data Types (Weight: 15%)
   1. Basic variables
   2. All basic types
   3. Complex types
   4. Type hints
   5. Metaclasses

Your rating (1-5): 2
Confidence (high/medium/low): medium

2. Control Flow (Weight: 20%)
   ...
```

### 3. View Results

```bash
assessment results
```

**Output:**
```
📊 Python Programming Assessment Results
============================================================

Overall Score: 52/100 (Intermediate)

Progress: [████████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░] 52%

Competency Scores:
Variables and Data Types: 60% (Intermediate)
Control Flow: 75% (Advanced) ✅
Functions: 50% (Intermediate) ⚠️
OOP: 30% (Beginner) ❌
Error Handling: 25% (Beginner) ❌
Modules: 40% (Beginner) ❌

Priority Knowledge Gaps:
1. Error Handling (25%) - Need 35% improvement
2. OOP (30%) - Need 30% improvement
3. Modules (40%) - Need 20% improvement
```

### 4. Generate Learning Plan

```bash
assessment generate-plan
```

**Creates:** `learning-plan.json`
```json
{
  "name": "Python - Personalized Plan",
  "based_on": "assessment_2026-02-14",
  "target_level": "Advanced",
  "tasks": {
    "1.1": {
      "name": "Master Error Handling",
      "competency": "error_handling",
      "gap_score": 25,
      "priority": 1,
      "estimated_hours": 5
    },
    "1.2": {
      "name": "Learn OOP principles",
      "competency": "oop",
      "gap_score": 30,
      "priority": 2,
      "estimated_hours": 4
    }
  }
}
```

### 5. Start Learning

```bash
# Use with learning-plan skill
mkdir ~/python-learning
cd ~/python-learning
cp -r ~/.config/opencode/skills/learning-plan/templates/* .
cp ~/python-assessment/learning-plan.json data/config.json

node scripts/task-manager.js list
node scripts/task-manager.js start 1.1
```

---

## 📖 Usage Guide

### Commands

#### `init` - Initialize Assessment

```bash
assessment init
```

Creates assessment structure:
- `assessment.json` - Configuration
- `data/` - Assessment data
- `reports/` - Generated reports
- `questions.md` - Assessment questions

#### `start` - Take Assessment

```bash
assessment start
```

**Assessment Types:**

**Self-Assessment:**
- Rate yourself 1-5 on each competency
- Quick (5-10 minutes)
- Best for large skill areas

**Knowledge Test:**
- Multiple choice questions
- Code challenges
- Standardized (15-30 minutes)

**Practical:**
- Build working solution
- Comprehensive (1-3 hours)
- Best for hands-on skills

#### `results` - View Latest Results

```bash
assessment results
```

Shows:
- Overall score and level
- Competency breakdown
- Knowledge gaps
- Strengths
- Recommendations

#### `progress` - View Progress Over Time

```bash
assessment progress
```

Compare multiple assessments:
```
Date          | Score | Level        | Change
------------------------------------------------------------
2/14/2026     |  52   | Intermediate | -
2/28/2026     |  68   | Intermediate | +16
3/14/2026     |  75   | Advanced     | +7

Summary:
Total improvement: +23 points
Assessments taken: 3
```

#### `generate-plan` - Generate Learning Plan

```bash
assessment generate-plan
```

Creates personalized plan based on gaps:
- Prioritizes weak areas
- Estimates study time
- Compatible with learning-plan skill

---

## 📊 Assessment Configuration

### Define Competencies

Edit `assessment.json`:

```json
{
  "subject": "Python Programming",
  "competencies": [
    {
      "id": "variables",
      "name": "Variables and Data Types",
      "weight": 15,
      "levels": [
        "Basic variables (int, str)",
        "Understands all basic types",
        "Can use complex types",
        "Knows type hints",
        "Mastery of dynamic typing"
      ]
    },
    {
      "id": "control_flow",
      "name": "Control Flow",
      "weight": 20,
      "levels": [
        "Basic if statements",
        "if/else and simple loops",
        "Nested conditions",
        "List comprehensions",
        "Generators and iterators"
      ]
    }
  ]
}
```

### Scoring System

| Score | Level | Description |
|-------|-------|-------------|
| 0-20 | Novice | Just starting |
| 21-40 | Beginner | Basic knowledge |
| 41-60 | Intermediate | Functional, some gaps |
| 61-80 | Advanced | Strong skills |
| 81-100 | Expert | Can teach others |

### Weighted Scoring

```
Overall = Σ(competency_score × weight) / total_weights

Example:
Variables (85 × 0.15) = 12.75
Control Flow (75 × 0.20) = 15.0
Functions (60 × 0.25) = 15.0
OOP (45 × 0.25) = 11.25
Error Handling (40 × 0.15) = 6.0
-----------------------------------
Total: 60.0/100 = Intermediate
```

---

## 🎯 Best Practices

### When to Assess

**Pre-Learning (Diagnostic):**
- Starting new subject
- Evaluating before course
- Identifying prerequisites

**Mid-Learning (Formative):**
- Halfway through plan
- Before complex modules
- When feeling stuck

**Post-Learning (Summative):**
- Completing plan
- Certification prep
- Job interview prep

**Periodic:**
- Quarterly audits
- Career planning
- Skill maintenance

### Assessment Frequency

| Scenario | Frequency | Purpose |
|----------|-----------|---------|
| New subject | Once at start | Diagnostic |
| Long-term learning | Every 2 weeks | Track progress |
| Skill maintenance | Quarterly | Prevent atrophy |
| Career transition | Monthly | Rapid improvement |
| Certification | Weekly | Ensure pass |

### Honest Assessment

**✅ Do:**
- Be honest about your level
- Mark uncertain answers
- View low scores as opportunities
- Focus on improvement

**❌ Don't:**
- Overestimate abilities
- Guess answers
- Skip difficult questions
- Worry about scores

---

## 🔧 Advanced Usage

### Multiple Assessments

Create assessments for different skills:

```bash
# Python assessment
mkdir ~/python-assessment && cd ~/python-assessment
assessment init

# JavaScript assessment
mkdir ~/js-assessment && cd ~/js-assessment
assessment init

# Soft skills assessment
mkdir ~/communication-assessment && cd ~/communication-assessment
assessment init
```

### Retake Assessment

```bash
# Retake same assessment
assessment start

# Compare to baseline
assessment progress

# See improvement areas
```

### Custom Question Bank

Edit `questions.md`:

```markdown
## Python Programming Questions

### Variables (Difficulty: 2)
Q: What is the output of print(type([1, 2, 3]))?
A: <class 'list'>

### Functions (Difficulty: 3)
Q: Write a function that handles division by zero
```python
def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None
```
```

### Team Skills Mapping

```bash
# Assess entire team
mkdir ~/team-assessment
cd ~/team-assessment

# Create assessment for each member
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

## 🤝 Integration with Learning-Plan Skill

### Automatic Plan Generation

When assessment completes:

1. **Analyze gaps** - Identify score < 60 areas
2. **Prioritize** - Weight by importance and gap size
3. **Generate tasks** - Create learning tasks
4. **Set timeline** - Estimate time based on gaps
5. **Output plan** - Compatible format

**Workflow:**
```bash
# 1. Assess
assessment init
assessment start

# 2. Generate plan
assessment generate-plan

# 3. Learn
cp learning-plan.json ~/my-learning/data/config.json
cd ~/my-learning
node scripts/task-manager.js start 1.1

# 4. Re-assess (after 2-4 weeks)
cd ~/my-assessment
assessment start
assessment progress
```

### Progress Correlation

Track how scores improve with learning:

```bash
assessment correlation --learning-plan=~/my-python-plan

# Shows:
# - Hours studied vs Score improvement
# - Which activities helped most
# - Predicted final score
```

---

## 📝 Examples

### Example 1: Pre-Course Assessment

**Scenario:** Starting Python bootcamp

```bash
assessment init
# Subject: Python Programming
# Type: Standard
# Context: Pre-course diagnostic
# Goal: Identify what to review

assessment start
# 30-minute test
# Shows: Strong in basics, weak in OOP
# Recommendation: Review OOP before course
```

### Example 2: Certification Prep

**Scenario:** AWS Solutions Architect exam

```bash
assessment init
# Subject: AWS Solutions Architect
# Type: Comprehensive
# Context: Certification prep
# Goal: Pass SAA-C03

assessment start --mode=practical
# 2-hour practical
# Build multi-tier architecture
# Shows readiness: 72/100 (Intermediate)
# Gap: VPC networking (45%)

assessment generate-plan
# Creates 3-week intensive plan
```

### Example 3: Career Transition

**Scenario:** Frontend → Full-stack

```bash
assessment init
# Subject: Backend Development
# Type: 360° assessment
# Context: Career transition
# Goal: Full-stack competency

assessment start --mode=peer
# Submit portfolio
# Code review
# System design discussion

assessment skill-gap --target=fullstack
# Shows exactly what to learn
# Timeline: 12 weeks to full-stack
```

---

## 🐛 Troubleshooting

### Inconsistent Results

**Solution:**
- Ensure consistent testing conditions
- Avoid fatigue (take breaks)
- Wait sufficient time between assessments

### Assessment Anxiety

**Remember:**
- Assessment helps you learn
- Results are private
- Low scores show where to focus
- Purpose is growth, not judgment

### Technical Issues

```bash
# Check installation
which assessment
ls -la ~/.config/opencode/skills/assessment/

# Check dependencies
node --version  # Should be 14+

# Clear cache
rm -rf data/*.json
assessment init
```

---

## 📊 Data Format

### assessment.json

```json
{
  "subject": "Python Programming",
  "type": "self",
  "context": "diagnostic",
  "target": "advanced",
  "created": "2026-02-14",
  "competencies": [
    {
      "id": "variables",
      "name": "Variables and Data Types",
      "weight": 15,
      "levels": ["Level 1", "Level 2", "Level 3", "Level 4", "Level 5"]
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

## 🛣️ Roadmap

- [ ] Web-based assessment interface
- [ ] Question bank marketplace
- [ ] AI-generated questions
- [ ] Peer assessment features
- [ ] Integration with LMS platforms
- [ ] Mobile app
- [ ] Team analytics dashboard
- [ ] Industry benchmark comparisons

---

## 🤝 Contributing

Contributions welcome! Areas for contribution:

- Additional assessment templates
- Question banks for various subjects
- Visualization improvements
- Language translations
- Documentation

---

## 📄 License

MIT License

---

**Happy Assessing!** 🎯✨

[⬆ Back to Top](#assessment-skill)
