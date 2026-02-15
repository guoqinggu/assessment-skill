---
name: assessment
description: Assess skill levels, identify knowledge gaps, and generate personalized learning recommendations for any subject or competency
---

# Assessment Skill

## Overview

Comprehensive skill assessment system that evaluates competency levels, identifies knowledge gaps, and generates personalized learning paths. Works standalone or integrates seamlessly with learning-plan skill.

**Key Features:**
- 🎯 **Multi-Dimensional Assessment** - Technical, conceptual, practical skills
- 📊 **Skill Radar Visualization** - See your strengths and weaknesses
- 🔍 **Gap Analysis** - Identify exactly what you need to learn
- 🎓 **Level Classification** - Beginner/Intermediate/Advanced/Expert
- 📈 **Progress Tracking** - Compare assessments over time
- 🔄 **Adaptive Testing** - Adjusts difficulty based on performance
- 🎯 **Learning Plan Integration** - Auto-generates personalized study plans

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

### 2. Knowledge Test (Standard)
**Duration:** 15-30 minutes  
**Method:** Multiple choice + coding challenges  
**Best for:** Technical skills, certification prep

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

### 4. Peer Review (360°)
**Duration:** Varies  
**Method:** Submit work for evaluation  
**Best for:** Soft skills, portfolio review

## Workflow

### Phase 1: Initialize Assessment

**Command:** `assessment init`

**Interactive prompts:**
1. **Subject**: What skill to assess?
2. **Type**: Self/Standard/Practical/Peer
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
│   └── history.json             # Past assessments
├── 📈 reports/
│   ├── latest-report.md         # Latest assessment report
│   └── progress-chart.md        # Progress over time
└── 🎯 recommendations.md        # Learning recommendations
```

### Phase 2: Take Assessment

**Self-Assessment:**
```bash
assessment start
# Interactive prompts guide you through rating yourself
# On each competency area
```

**Knowledge Test:**
```bash
assessment start --mode=test
# Multiple choice questions
# Code challenges
# Time tracking per question
```

**Practical Project:**
```bash
assessment start --mode=practical
# Receive project requirements
# Build solution in your environment
# Submit for evaluation
```

### Phase 3: Review Results

**Individual Report:**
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

### Skill Radar

```
Advanced    ████████████░░░░░ 85% Variables
█████████░░░░░░░░░ 75% Control Flow
Intermediate ███████░░░░░░░░░░░ 60% Functions
█████░░░░░░░░░░░░░ 45% OOP
████░░░░░░░░░░░░░░ 40% Error Handling
Beginner
```

### Key Findings

**Strengths:**
- Solid grasp of basic syntax
- Good understanding of data types
- Can write simple scripts

**Gaps:**
- Limited OOP knowledge
- Weak error handling patterns
- Need more practice with advanced features

### Recommended Actions

1. **Priority 1:** Study error handling (try/except/finally)
2. **Priority 2:** Learn OOP principles (classes, inheritance)
3. **Priority 3:** Practice with real projects

### Learning Path

**Estimated Time to Advanced:** 40 hours
**Suggested Plan:** 4-week intensive
```

### Phase 4: Generate Learning Plan

**Integration with learning-plan skill:**
```bash
assessment generate-plan
# Automatically creates personalized learning plan
# Based on assessment gaps
# Uses learning-plan skill templates
```

**Generated plan includes:**
- Skips topics you're strong in
- Focuses on your weak areas
- Adjusts difficulty to your level
- Sets realistic timeline

### Phase 5: Track Progress

**Re-assess periodically:**
```bash
assessment retake                    # Retake same assessment
assessment compare --baseline        # Compare to first assessment
assessment trend                     # Show progress over time
```

## Assessment Configuration

### Define Competency Areas

```json
{
  "subject": "Python Programming",
  "version": "1.0",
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
    },
    {
      "id": "control_flow",
      "name": "Control Flow",
      "weight": 20,
      "description": "if/else, loops, comprehensions",
      "levels": {
        "1": "Basic if statements",
        "2": "if/else and simple loops",
        "3": "Nested conditions, for/while",
        "4": "List/dict comprehensions",
        "5": "Generators, iterators, context managers"
      }
    }
  ]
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
    },
    {
      "id": "var_002",
      "competency": "variables",
      "difficulty": 3,
      "type": "code_challenge",
      "question": "Write a function that converts a string to int, handling errors",
      "test_cases": [
        {"input": "42", "expected": 42},
        {"input": "abc", "expected": null}
      ]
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

```python
# Calculate overall score
overall_score = sum(
    competency_score * competency_weight 
    for each_competency
) / total_weights

# Example:
# Variables (85 * 0.15) = 12.75
# Control Flow (75 * 0.20) = 15.0
# Functions (60 * 0.25) = 15.0
# OOP (45 * 0.25) = 11.25
# Error Handling (40 * 0.15) = 6.0
# Total: 60.0/100 = Intermediate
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
    },
    "1.2": {
      "name": "Learn OOP principles",
      "competency": "oop",
      "gap_score": 45,
      "priority": 2,
      "estimated_hours": 6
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

### Example 2: Mid-Learning Check

**Scenario:** Halfway through learning plan

```bash
assessment retake --focus=weak-areas
# Re-assess only previously weak competencies
# 15-minute focused test

assessment compare
# Shows: Error handling improved from 40→65
# OOP still weak at 50
# Recommendation: Continue with OOP focus
```

### Example 3: Certification Prep

**Scenario:** Preparing for AWS certification

```bash
assessment init
# Subject: AWS Solutions Architect
# Type: Comprehensive
# Context: Certification prep
# Goal: Pass SAA-C03 exam

assessment start --mode=practical
# 2-hour practical assessment
# Build multi-tier architecture
# Cost optimization challenge
# Security configuration

assessment report --format=certification
# Shows readiness level
# Identifies exam topic gaps
# Practice exam recommendations
```

### Example 4: Career Transition

**Scenario:** Moving from frontend to full-stack

```bash
assessment init
# Subject: Backend Development
# Type: 360° assessment
# Context: Career transition
# Goal: Full-stack competency

assessment start --mode=peer
# Submit portfolio projects
# Code review by mentor
# System design discussion

assessment skill-gap --target=fullstack
# Compares current vs target
# Shows exactly what to learn
# Timeline to full-stack
```

## Advanced Features

### Adaptive Testing

Assessment adjusts difficulty based on responses:
- Get question right → harder next question
- Get question wrong → easier next question
- Faster convergence to true skill level

### Confidence Intervals

Instead of point scores, show ranges:
```
Your Python level: Intermediate (56-64/100)
95% confidence interval
```

### Cohort Comparison

Compare your scores to others:
```
Your score: 72/100
Percentile: 75th (better than 75% of test-takers)
Average: 58/100
Top 10% threshold: 85/100
```

### Predictive Analytics

Predict future scores based on learning trajectory:
```
Current: Intermediate (68/100)
After completing plan: Advanced (75/100) [predicted]
With additional 20h practice: Advanced (82/100) [predicted]
```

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
- Check internet connection
- Ensure dependencies installed
- Clear cache: `assessment clear-cache`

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
- Iterate until goal reached
