---
name: assessment
description: Assess skill levels, identify knowledge gaps, and generate personalized learning recommendations for any subject or competency (v2.0 - Enhanced with adaptive testing, peer review, and progress tracking)
---

# Assessment Skill

## Overview

Comprehensive skill assessment system that evaluates competency levels, identifies knowledge gaps, and generates personalized learning paths. Works standalone or integrates seamlessly with learning-plan skill.

**Version:** 2.0 (Enhanced)

**Key Features:**
- 🎯 **Multi-Dimensional Assessment** - Self, test (adaptive), practical, and 360° peer review
- 🔄 **Adaptive Testing** - Questions adjust difficulty based on performance
- 👥 **360° Peer Review** - Collect feedback from multiple sources
- 📊 **Skill Radar Visualization** - See your strengths and weaknesses
- 🔍 **Gap Analysis** - Identify exactly what you need to learn
- 🎓 **Level Classification** - Novice/Beginner/Intermediate/Advanced/Expert
- 📈 **Progress Tracking** - Compare assessments over time with baseline
- 🔗 **Learning Plan Correlation** - Track how studying improves scores
- 💾 **Data Backup & Restore** - Never lose your assessment history
- 📤 **Export Results** - Export to JSON, CSV, or Markdown formats
- 🔧 **Data Validation** - Built-in repair tools for data integrity

**Announce at start:** "I'm using the assessment skill to evaluate your [subject] proficiency."

## When to Use

**Pre-Learning (Diagnostic):**
- Starting to learn a new subject
- Evaluating current skill level before a course
- Identifying prerequisites to review

**Mid-Learning (Formative):**
- Halfway through a learning plan
- Before starting a complex module
- When feeling stuck or confused

**Post-Learning (Summative):**
- Completing a learning plan
- Preparing for certification
- Job interview preparation

**Periodic (Maintenance):**
- Quarterly skill audits
- Career development planning
- Before job transitions

**Peer Review:**
- Soft skills evaluation
- Team performance reviews
- 360° feedback collection
- Manager/employee assessments

## Assessment Types

### 1. Self-Assessment (Quick)
**Duration:** 5-10 minutes  
**Method:** Rate yourself 1-5 on competency areas  
**Best for:** Quick check-ins, large skill areas

**Example:**
```
Rate your Python proficiency (1=Never used, 5=Expert):
- Variables and data types: [1/2/3/4/5]
- Control flow (if/loops): [1/2/3/4/5]
- Functions: [1/2/3/4/5]
- Object-oriented programming: [1/2/3/4/5]
- Error handling: [1/2/3/4/5]
```

### 2. Knowledge Test with Adaptive Testing (Standard)
**Duration:** 15-30 minutes  
**Method:** Questions with adaptive difficulty  
**Best for:** Technical skills, certification prep

**How Adaptive Works:**
- Get question right → harder next question
- Get question wrong → easier next question
- Faster convergence to true skill level
- Less time, more accuracy

**Example:**
```python
# Question: What does this code output?
x = [1, 2, 3]
y = x
y.append(4)
print(x)

A) [1, 2, 3]      B) [1, 2, 3, 4]
C) Error          D) None
```

### 3. Practical Project (Comprehensive)
**Duration:** 1-3 hours  
**Method:** Build a working solution  
**Best for:** Programming, design, hands-on skills

**Example:**
```
Task: Build a command-line calculator that:
- Supports +, -, *, / operations
- Handles invalid input gracefully
- Has unit tests
- Follows PEP 8 style
```

### 4. 360° Peer Review
**Duration:** 10-15 minutes per reviewer  
**Method:** Structured feedback from peers/managers  
**Best for:** Soft skills, leadership, team evaluation

**Example:**
```
👥 360° Peer Assessment

Your name (reviewer): Alice
Reviewee name: Bob
Relationship: peer

1. Communication Skills
   Rating (1-5): 4
   Comments: Excellent presenter, clear explanations
   Evidence: Led team standup effectively
```

## Commands

### Core Commands

```bash
assessment init                    # Initialize a new assessment
assessment start                   # Take the assessment
assessment results                 # View latest results
assessment progress                # Show progress over time
assessment retake                  # Retake with previous context
assessment compare                 # Compare with baseline
```

### Advanced Commands

```bash
assessment generate-plan           # Create learning plan from assessment
assessment correlation [path]      # Correlate with learning plan
assessment peer-review             # Start 360° peer assessment
assessment peer-reviews            # View aggregated peer reviews
```

### Data Management

```bash
assessment validate                # Validate configuration and data
assessment repair                  # Repair data inconsistencies
assessment backup                  # Create manual backup
assessment restore <backup-name>   # Restore from backup
assessment list-backups            # List available backups
```

### Export

```bash
assessment export [format] [path]  # Export results (json/csv/md)
```

## Workflow

### Phase 1: Initialize Assessment

**Command:** `assessment init`

**Interactive prompts:**
1. **Subject**: What skill to assess?
2. **Type**: Self/Test/Practical/Peer
3. **Context**: Why are you assessing? (diagnostic/formative/summative)
4. **Experience**: Years of exposure to subject?
5. **Goals**: What level do you want to reach?

**Generated Structure:**
```
assessment/
├── 📊 assessment.json           # Assessment configuration
├── 📝 questions.md              # Assessment questions
├── 💾 data/
│   ├── responses.json           # Your answers
│   ├── results.json             # Calculated scores
│   ├── peer-reviews.json        # Peer review data
│   └── backups/                 # Automatic backups
├── 📈 reports/
│   └── latest-report.md         # Latest assessment report
└── 🎯 learning-plan.json        # Generated learning plan
```

### Phase 2: Take Assessment

**Self-Assessment:**
```bash
assessment start
# Interactive prompts guide you through rating yourself
# On each competency area
```

**Adaptive Test:**
```bash
# During init, choose type: test
assessment init
assessment start
# Questions automatically adjust difficulty
```

**Peer Review:**
```bash
# During init, choose type: peer
assessment init
assessment peer-review
# Multiple reviewers can submit assessments
```

### Phase 3: Review Results

**Individual Report:**
```bash
assessment results          # Quick summary
assessment progress         # Progress over time
assessment compare          # Compare with baseline
```

**Example Output:**
```markdown
# Python Assessment Report

## Overall Score: 68/100 (Intermediate)

### Skill Breakdown

| Area | Score | Level | Status |
|------|-------|-------|--------|
| Variables & Types | 85/100 | Advanced | ✅ Strong |
| Control Flow | 75/100 | Intermediate | ✅ Good |
| Functions | 60/100 | Intermediate | ⚠️ Gap |
| OOP | 45/100 | Beginner | ❌ Weak |
| Error Handling | 40/100 | Beginner | ❌ Weak |

### Knowledge Gaps

1. **Error Handling** (40%) - Need 30% improvement
2. **OOP** (45%) - Need 25% improvement

### Recommendations

**Priority Learning Areas:**
1. **Error Handling**
   - Current: Beginner (40%)
   - Target: Intermediate (60%)
   - Estimated time: 3 hours
```

### Phase 4: Track Progress

**Retake Assessment:**
```bash
assessment retake
# Shows previous gaps before starting
# Saves new results to history
```

**Compare with Baseline:**
```bash
assessment compare
# Shows improvement since first assessment
```

**View Progress:**
```bash
assessment progress
# Shows all assessments with improvement rate
```

### Phase 5: Correlate with Learning

**Generate Learning Plan:**
```bash
assessment generate-plan
# Creates learning-plan.json
# Prioritizes gaps, estimates time
```

**Track Learning Impact:**
```bash
# After studying with learning-plan
assessment retake
assessment correlation
# Shows how learning improved scores
```

## Assessment Configuration

### Define Competency Areas

```json
{
  "subject": "Python Programming",
  "version": "2.0",
  "type": "self",
  "adaptive": false,
  "competencies": [
    {
      "id": "variables",
      "name": "Variables and Data Types",
      "weight": 15,
      "description": "Understanding Python variables, types, and type conversions",
      "levels": {
        "1": "Knows basic variables (int, str)",
        "2": "Understands all basic types and type()",
        "3": "Can use complex types (list, dict)",
        "4": "Knows type hints and conversions",
        "5": "Mastery of dynamic typing, metaclasses"
      }
    }
  ],
  "settings": {
    "gapThreshold": 60,
    "targetThreshold": 70,
    "enableConfidenceTracking": true
  }
}
```

### Question Bank

```json
{
  "questions": [
    {
      "id": "var_001",
      "competency": "variables",
      "difficulty": 2,
      "type": "multiple_choice",
      "question": "What is the output of: print(type([1, 2, 3]))",
      "options": [
        "<class 'list'>",
        "<class 'tuple'>",
        "<class 'array'>",
        "<class 'set'>"
      ],
      "correct": 0,
      "explanation": "[1, 2, 3] creates a list object"
    }
  ]
}
```

## Scoring System

### Level Classification

| Score | Level | Description |
|-------|-------|-------------|
| 0-20 | Novice | Just starting, need fundamentals |
| 21-40 | Beginner | Basic knowledge, need practice |
| 41-60 | Intermediate | Functional, gaps in advanced topics |
| 61-80 | Advanced | Strong skills, minor gaps |
| 81-100 | Expert | Mastery, can teach others |

### Weighted Scoring

```javascript
// Calculate overall score
overall_score = sum(
    competency_score * competency_weight 
    for each_competency
) / total_weights

// Example:
// Variables (85 * 0.15) = 12.75
// Control Flow (75 * 0.20) = 15.0
// Functions (60 * 0.25) = 15.0
// OOP (45 * 0.25) = 11.25
// Error Handling (40 * 0.15) = 6.0
// Total: 60.0/100 = Intermediate
```

## Best Practices

### Assessment Design

**Good Questions:**
- Test understanding, not memorization
- Include practical scenarios
- Progressive difficulty
- Clear, unambiguous answers

**Bad Questions:**
- Trivia or obscure facts
- Ambiguous wording
- Multiple correct answers
- Too easy or too hard

### Taking Assessments

**Before:**
- Review any relevant materials
- Ensure you have uninterrupted time
- Be honest in self-assessments

**During:**
- Don't look up answers (defeats purpose)
- Mark uncertain answers
- Take notes on weak areas

**After:**
- Review incorrect answers
- Understand why you were wrong
- Focus learning on gaps

### Interpreting Results

**Don't:**
- Get discouraged by low scores
- Skip strong areas entirely
- Rush to retake immediately

**Do:**
- Celebrate strengths
- Create targeted study plan
- Re-assess after learning

## Integration with Learning-Plan Skill

### Automatic Plan Generation

When assessment completes:

1. **Analyze gaps** - Identify score < 60 areas
2. **Prioritize** - Weight by importance and gap size
3. **Generate tasks** - Create learning tasks for each gap
4. **Set timeline** - Estimate time based on gap size
5. **Output plan** - Compatible with learning-plan format

**Example Output:**
```json
{
  "name": "Python - Personalized Learning Plan",
  "based_on": "assessment_2024-02-14",
  "target_level": "Advanced",
  "tasks": {
    "1.1": {
      "name": "Master error handling basics",
      "competency": "error_handling",
      "gap_score": 40,
      "priority": 1,
      "estimated_hours": 4
    }
  }
}
```

### Progress Correlation

Track how assessment scores improve as learning progresses:

```bash
# View correlation chart
assessment correlation --learning-plan=~/my-python-plan

# Shows:
# - Hours studied vs Score improvement
# - Which learning activities helped most
# - Predicted score after plan completion
```

## Examples

### Example 1: Pre-Course Assessment

**Scenario:** Starting a Python bootcamp

```bash
assessment init
# Subject: Python Programming
# Type: Standard
# Context: Pre-course diagnostic
# Goal: Identify what to review before bootcamp

assessment start
# 30-minute test
# 20 multiple choice
# 3 coding challenges

assessment report
# Shows: Strong in basics, weak in OOP
# Recommendation: Review OOP before course
```

### Example 2: Adaptive Testing

**Scenario:** Efficient skill evaluation

```bash
assessment init
# Subject: JavaScript
# Type: test (enables adaptive)
# Goal: Accurate assessment in minimal time

assessment start
# Questions adapt based on answers
# More efficient than static test

assessment results
# Detailed report with adaptive history
```

### Example 3: 360° Peer Review

**Scenario:** Team leadership evaluation

```bash
assessment init
# Subject: Leadership Skills
# Type: peer
# Goal: 360° feedback for development

# Manager runs:
assessment peer-review

# Multiple peers run:
assessment peer-review

# View aggregated results:
assessment peer-reviews
# Shows average scores, comments, trends
```

### Example 4: Progress Tracking

**Scenario:** Skill development over time

```bash
# Initial assessment (baseline)
assessment init
assessment start
# Score: 52/100

# After 2 weeks
assessment retake
# Score: 68/100

assessment compare
# Shows +16 improvement

# After 4 weeks
assessment retake
# Score: 75/100

assessment progress
# Shows trajectory over time
```

### Example 5: Learning Integration

**Scenario:** Complete learning cycle

```bash
# 1. Assess
assessment init
assessment start

# 2. Plan
assessment generate-plan

# 3. Learn (using learning-plan skill)
# ... study for 2 weeks ...

# 4. Re-assess
assessment retake

# 5. Correlate
assessment correlation
# Shows learning effectiveness

# 6. Iterate
assessment generate-plan  # Updated plan
```

## Advanced Features

### Adaptive Testing Details

**Algorithm:**
1. Start at medium difficulty (level 3)
2. Score 4-5 → Increase difficulty (+1)
3. Score 1-2 → Decrease difficulty (-1)
4. Score 3 → Maintain level
5. Track history for each competency

**Benefits:**
- 30-50% fewer questions needed
- More accurate skill measurement
- Better user experience
- Faster convergence

### Peer Review Aggregation

**Data Collected:**
- Reviewer identity (optional anonymity)
- Relationship type
- Per-competency scores
- Comments and evidence
- Overall rating

**Aggregation:**
- Average scores by competency
- Comment compilation
- Reviewer relationship breakdown
- Trend analysis (multiple review rounds)

### Data Safety

**Automatic Backups:**
- Created before every save operation
- Timestamped and organized
- Easy restoration process

**Manual Backup:**
```bash
assessment backup
# Creates timestamped backup

assessment list-backups
# Shows available backups

assessment restore backup-2026-02-14T10-30-00-000Z
# Restores specific backup
```

### Export Formats

**JSON:**
- Machine-readable
- Integration-ready
- Complete data structure

**CSV:**
- Spreadsheet-compatible
- Easy charting
- Simple analysis

**Markdown:**
- Human-readable
- Documentation-friendly
- Version control compatible

## Troubleshooting

### Inconsistent Results
- Ensure consistent testing conditions
- Avoid fatigue (take breaks)
- Retake after sufficient learning

### Assessment Anxiety
- Remember: assessment helps you learn
- No one sees results but you
- Low scores show where to focus

### Technical Issues
```bash
# Validate configuration
assessment validate

# Repair data issues
assessment repair

# Check backups
assessment list-backups
assessment restore <backup-name>

# Clear and restart
rm -rf data/
assessment init
```

## Remember

**Assessment is a tool, not a judgment:**
- Scores are starting points, not endpoints
- Everyone has strengths and weaknesses
- Purpose is to guide learning, not label ability

**Re-assess regularly:**
- Before starting something new
- When feeling stuck
- After completing learning
- Quarterly for maintenance

**Combine with learning-plan:**
- Assessment identifies gaps
- Learning plan fills gaps
- Re-assessment validates progress
- Continuous improvement cycle

---

**After assessment:**
1. Review detailed report
2. Generate personalized learning plan
3. Focus study on weak areas
4. Re-assess after learning

**Integration:**
- Use `assessment generate-plan` to create learning plan
- Use learning-plan skill to execute plan
- Use `assessment retake` to measure progress
- Use `assessment correlation` to verify learning
- Iterate until goal reached
