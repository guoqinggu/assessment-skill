# Assessment Skill - Enhanced

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![OpenCode Skill](https://img.shields.io/badge/OpenCode-Skill-blue.svg)]()
[![Version](https://img.shields.io/badge/Version-2.0-green.svg)]()

> Comprehensive skill assessment system with adaptive testing, peer reviews, and intelligent progress tracking.

**English** | [中文](README.zh.md)

---

## 🌟 What's New in v2.0

### ✨ New Features

- 🔄 **Adaptive Testing** - Questions automatically adjust difficulty based on your performance
- 👥 **360° Peer Review** - Collect feedback from peers, managers, and reports
- 📊 **Baseline Comparison** - Compare current skills with your first assessment
- 🔗 **Learning Plan Correlation** - Track how studying improves your scores
- 💾 **Data Backup & Restore** - Never lose your assessment history
- 📤 **Export Results** - Export to JSON, CSV, or Markdown formats
- 🔧 **Data Validation** - Built-in repair tools for data integrity

### 🚀 Enhanced Commands

```bash
assessment retake          # Retake with previous context
assessment compare         # Compare with baseline
assessment correlation     # Correlate with learning plan
assessment peer-review     # Start 360° assessment
assessment peer-reviews    # View aggregated feedback
assessment validate        # Check data integrity
assessment repair          # Fix data issues
assessment backup          # Create manual backup
assessment restore <name>  # Restore from backup
assessment export csv      # Export to CSV
```

---

## 📦 Installation

### Option 1: One-Command Install (Recommended)

```bash
curl -fsSL https://raw.githubusercontent.com/guoqinggu/assessment-skill/main/install.sh | bash
```

### Option 2: Manual Installation

```bash
git clone https://github.com/guoqinggu/assessment-skill.git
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
Type (self/test/practical/peer): self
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

### 4. Retake & Track Progress

```bash
# Retake assessment (shows previous gaps)
assessment retake

# Compare with baseline
assessment compare

# View progress over time
assessment progress
```

### 5. Generate Learning Plan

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
    }
  }
}
```

### 6. Correlate with Learning

```bash
# After studying with learning-plan
assessment retake

# See how learning improved scores
assessment correlation
```

---

## 📖 Usage Guide

### Core Commands

#### `init` - Initialize Assessment

```bash
assessment init
```

Creates assessment structure:
- `assessment.json` - Configuration
- `data/` - Assessment data
- `data/backups/` - Automatic backups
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

**Knowledge Test (with Adaptive):**
- Choose "test" type during init
- Difficulty adjusts based on performance
- More accurate in less time

**Practical:**
- Build working solution
- Comprehensive (1-3 hours)
- Best for hands-on skills

**360° Peer Review:**
- Choose "peer" type during init
- Collect feedback from multiple sources
- Great for soft skills evaluation

#### `retake` - Retake Assessment

```bash
assessment retake
```

Shows previous results before starting:
- Displays last score
- Lists previous gaps
- Tracks improvement over time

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

#### `compare` - Compare with Baseline

```bash
assessment compare
```

Compares current assessment with first assessment:
```
Area                 | Baseline | Current | Change | Status
Variables & Types    |    40%   |   65%   |  +25%  | ✅ Great
Control Flow         |    35%   |   70%   |  +35%  | ✅ Great
Functions            |    30%   |   55%   |  +25%  | 📈 Good
```

#### `progress` - View Progress Over Time

```bash
assessment progress
```

Compare multiple assessments with improvement rate:
```
Date          | Score | Level        | Change
------------------------------------------------------------
2/14/2026     |  52   | Intermediate | -
2/28/2026     |  68   | Intermediate | +16
3/14/2026     |  75   | Advanced     | +7

Summary:
Total improvement: +23 points
Assessments taken: 3
Time span: 28 days
Improvement rate: 0.82 points/day
```

#### `correlation` - Correlate with Learning Plan

```bash
# Auto-detect learning-plan.json
assessment correlation

# Or specify path
assessment correlation ~/my-plan/learning-plan.json
```

Shows:
- Progress by competency with learning plan tasks
- Improvement rate per hour studied
- Estimated time to reach Advanced level

```
🔗 Assessment-Learning Plan Correlation

Competency           | Initial | Current | Change | Plan Tasks
Variables & Types    |   40%   |   80%   |  +40%  | 2 tasks
Control Flow         |   35%   |   75%   |  +40%  | 1 task

Correlation Analysis:
Learning hours (est.): 40h
Score improvement: +40 points
Improvement rate: 1.0 points/hour

Estimated time to Advanced (70%): 10h
```

#### `peer-review` - Start 360° Assessment

```bash
assessment peer-review
```

Interactive peer review process:
```
👥 360° Peer Assessment

Your name (reviewer): Alice
Reviewee name: Bob
Your relationship (peer/manager/direct-report): peer

1. Communication Skills
   Rating (1-5): 4
   Comments/Evidence: Excellent presenter, clear explanations
```

#### `peer-reviews` - View Aggregated Feedback

```bash
assessment peer-reviews
```

Shows aggregated scores and comments from all reviews.

---

### Data Management Commands

#### `validate` - Check Data Integrity

```bash
assessment validate
```

Validates configuration and data files for issues.

#### `repair` - Fix Data Issues

```bash
assessment repair
```

Automatically fixes common data inconsistencies.

#### `backup` - Create Manual Backup

```bash
assessment backup
```

Creates timestamped backup of all assessment data.

#### `restore` - Restore from Backup

```bash
assessment restore backup-2026-02-14T10-30-00-000Z
```

Restores assessment data from a backup.

#### `list-backups` - List Available Backups

```bash
assessment list-backups
```

Shows all available backups with timestamps.

---

### Export Commands

#### `export` - Export Results

```bash
# Export as JSON (default)
assessment export json

# Export as CSV
assessment export csv

# Export as Markdown
assessment export md

# Export to specific path
assessment export csv ~/exports/my-assessment.csv
```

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
    }
  ],
  "settings": {
    "gapThreshold": 60,
    "targetThreshold": 70,
    "enableConfidenceTracking": true
  }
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

## 🔧 Advanced Usage

### Adaptive Testing

Enable adaptive testing for more efficient assessments:

```bash
assessment init
# Choose type: test

assessment start
# Questions will automatically adjust difficulty
```

**How it works:**
- Answer correctly → Next question gets harder
- Answer incorrectly → Next question gets easier
- Faster convergence to true skill level
- Less time spent on questions that are too easy or too hard

### 360° Peer Assessment

Create a peer assessment:

```bash
assessment init
# Choose type: peer
# Subject: Leadership Skills

# Multiple reviewers run:
assessment peer-review
```

**Use cases:**
- Soft skills evaluation
- Team performance reviews
- Manager feedback
- Self-awareness development

### Team Skills Mapping

```bash
# Create team assessment
mkdir ~/team-assessment
cd ~/team-assessment

assessment init
# Subject: Team Technical Skills
# Type: peer

# Each team member reviews others
assessment peer-review

# View aggregated results
assessment peer-reviews
```

---

## 🤝 Integration with Learning-Plan Skill

### Complete Workflow

```bash
# 1. Initial assessment (baseline)
mkdir ~/python-assessment && cd ~/python-assessment
assessment init
assessment start

# 2. Generate personalized learning plan
assessment generate-plan

# 3. Copy to learning directory
mkdir ~/python-learning && cd ~/python-learning
cp ~/python-assessment/learning-plan.json data/config.json

# 4. Study with learning-plan skill
node scripts/task-manager.js start 1.1

# 5. Re-assess after 2-4 weeks
cd ~/python-assessment
assessment retake

# 6. See improvement
assessment compare
assessment correlation ~/python-learning/learning-plan.json

# 7. Repeat until goal reached
```

---

## 📝 Examples

### Example 1: Pre-Course Assessment

```bash
assessment init
# Subject: Python Programming
# Type: Standard
# Context: Pre-course diagnostic

assessment start
# 30-minute test
# Shows: Strong in basics, weak in OOP
# Recommendation: Review OOP before course
```

### Example 2: Adaptive Testing for Accuracy

```bash
assessment init
# Subject: JavaScript
# Type: test (enables adaptive)

assessment start
# Questions adapt to your level
# More accurate in less time

assessment results
# Detailed analysis with confidence intervals
```

### Example 3: Team Skill Gap Analysis

```bash
# Manager creates assessment
assessment init
# Subject: Full-Stack Development
# Type: peer

# Each developer assessed by:
# - Self
# - 2 peers
# - Manager

assessment peer-review  # Run 4 times

assessment peer-reviews
# Shows team average, individual scores, gaps
```

### Example 4: Certification Prep with Progress Tracking

```bash
assessment init
# Subject: AWS Solutions Architect
# Type: test
# Target: Advanced

# Initial assessment
assessment start
# Score: 52/100

assessment generate-plan
# Study plan generated

# After 2 weeks
assessment retake
# Score: 68/100 (+16)

assessment compare
# See which competencies improved

# After 4 weeks
assessment retake
# Score: 78/100 (+26 total)
# ✅ Ready for exam!
```

---

## 🐛 Troubleshooting

### Common Issues

**"No assessment found in current directory"**
```bash
# Solution: Run init first
assessment init
```

**"Configuration error"**
```bash
# Validate and repair
assessment validate
assessment repair
```

**"Missing data"**
```bash
# Check available backups
assessment list-backups

# Restore from backup
assessment restore <backup-name>
```

### Data Integrity

```bash
# Check for issues
assessment validate

# Auto-fix detected issues
assessment repair

# Manual backup before major changes
assessment backup
```

### Technical Issues

```bash
# Check installation
which assessment
ls -la ~/.config/opencode/skills/assessment/

# Check Node.js version
node --version  # Should be 14+

# Reinstall if needed
curl -fsSL https://raw.githubusercontent.com/guoqinggu/assessment-skill/main/install.sh | bash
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
  "version": "2.0",
  "adaptive": false,
  "competencies": [
    {
      "id": "variables",
      "name": "Variables and Data Types",
      "weight": 15,
      "levels": ["Level 1", "Level 2", "Level 3", "Level 4", "Level 5"]
    }
  ],
  "settings": {
    "gapThreshold": 60,
    "targetThreshold": 70,
    "enableConfidenceTracking": true
  }
}
```

### data/responses.json

```json
{
  "assessments": [
    {
      "date": "2026-02-14",
      "scores": { "variables": 2, "control_flow": 3 },
      "confidence": { "variables": "medium", "control_flow": "high" },
      "adaptive": false,
      "questionHistory": []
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
      "competencies": { },
      "gaps": [ ],
      "strengths": [ ]
    }
  ]
}
```

### data/peer-reviews.json

```json
{
  "reviews": [
    {
      "id": "review-1234567890",
      "date": "2026-02-14",
      "reviewer": "Alice",
      "reviewee": "Bob",
      "relationship": "peer",
      "scores": { "communication": 4, "leadership": 3 },
      "comments": { "communication": "Excellent presenter" }
    }
  ]
}
```

---

## 🛣️ Roadmap

### Completed ✅
- [x] Adaptive testing
- [x] 360° peer assessment
- [x] Baseline comparison
- [x] Learning plan correlation
- [x] Data backup & restore
- [x] Export to JSON/CSV/Markdown
- [x] Data validation & repair
- [x] Enhanced CLI interface

### In Progress 🔄
- [ ] Web-based assessment interface
- [ ] Question bank marketplace
- [ ] AI-generated questions
- [ ] Team analytics dashboard

### Future 🔮
- [ ] Integration with LMS platforms
- [ ] Mobile app
- [ ] Industry benchmark comparisons
- [ ] Skill certification integration

---

## 🤝 Contributing

Contributions welcome! Areas for contribution:

- Additional assessment templates
- Question banks for various subjects
- Visualization improvements
- Language translations
- Documentation
- Bug fixes
- Feature requests

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## 📄 License

MIT License

---

## 🙏 Acknowledgments

- OpenCode community for skill framework
- Contributors who improved the tool
- Users who provided valuable feedback

---

**Happy Assessing!** 🎯✨

[⬆ Back to Top](#assessment-skill---enhanced)
