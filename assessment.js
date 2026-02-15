#!/usr/bin/env node
/**
 * Skill Assessment Tool
 * Evaluates competency levels and generates learning recommendations
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const DATA_DIR = path.join(process.cwd(), 'data');
const CONFIG_FILE = path.join(process.cwd(), 'assessment.json');

// ANSI colors
const COLORS = {
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

function color(name, text) {
  return `${COLORS[name] || ''}${text}${COLORS.reset}`;
}

// Load assessment config
function loadConfig() {
  if (!fs.existsSync(CONFIG_FILE)) {
    console.error(color('red', 'Error: No assessment found in current directory'));
    console.log(color('cyan', 'Run: assessment init'));
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
}

// Initialize assessment
function initAssessment() {
  console.log(color('bold', '\n🎯 Skill Assessment Setup\n'));
  console.log('='.repeat(60));
  console.log();
  
  console.log(color('cyan', 'This will create a new skill assessment.\n'));
  console.log(color('yellow', 'Please provide the following information:\n'));
  
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  const questions = [
    { key: 'subject', text: 'Subject to assess (e.g., Python, React): ' },
    { key: 'type', text: 'Assessment type (self/test/practical): ', default: 'self' },
    { key: 'context', text: 'Context (diagnostic/formative/summative): ', default: 'diagnostic' },
    { key: 'experience', text: 'Years of experience (0-10+): ', default: '0' },
    { key: 'target', text: 'Target level (beginner/intermediate/advanced/expert): ', default: 'intermediate' }
  ];
  
  const answers = {};
  let idx = 0;
  
  function ask() {
    if (idx >= questions.length) {
      rl.close();
      createAssessment(answers);
      return;
    }
    
    const q = questions[idx];
    rl.question(color('blue', q.text), (answer) => {
      answers[q.key] = answer.trim() || q.default;
      idx++;
      ask();
    });
  }
  
  ask();
}

// Create assessment structure
function createAssessment(answers) {
  // Create directories
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  
  const reportsDir = path.join(process.cwd(), 'reports');
  if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true });
  }
  
  // Create assessment config
  const config = {
    subject: answers.subject,
    type: answers.type,
    context: answers.context,
    experience: answers.experience,
    target: answers.target,
    created: new Date().toISOString(),
    competencies: generateCompetencies(answers.subject),
    version: '1.0'
  };
  
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
  
  // Initialize data files
  fs.writeFileSync(
    path.join(DATA_DIR, 'responses.json'),
    JSON.stringify({ assessments: [] }, null, 2)
  );
  
  fs.writeFileSync(
    path.join(DATA_DIR, 'results.json'),
    JSON.stringify({ history: [] }, null, 2)
  );
  
  // Create questions file
  createQuestionsFile(config);
  
  console.log(color('green', '\n✅ Assessment created successfully!\n'));
  console.log(color('cyan', 'To start the assessment:'));
  console.log(color('bold', `  assessment start\n`));
}

// Generate competencies based on subject
function generateCompetencies(subject) {
  const lowerSubject = subject.toLowerCase();
  
  // Default competencies for programming languages
  if (['python', 'javascript', 'java', 'go', 'rust', 'typescript'].some(lang => lowerSubject.includes(lang))) {
    return [
      {
        id: 'variables',
        name: 'Variables and Data Types',
        weight: 15,
        levels: ['Basic variables', 'All types', 'Complex types', 'Type hints', 'Metaclasses']
      },
      {
        id: 'control_flow',
        name: 'Control Flow',
        weight: 20,
        levels: ['If statements', 'If/else', 'Loops', 'Comprehensions', 'Generators']
      },
      {
        id: 'functions',
        name: 'Functions',
        weight: 20,
        levels: ['Basic functions', 'Parameters', 'Advanced features', 'Decorators', 'Metaprogramming']
      },
      {
        id: 'oop',
        name: 'Object-Oriented Programming',
        weight: 25,
        levels: ['Basic concepts', 'Classes', 'Inheritance', 'Polymorphism', 'Design patterns']
      },
      {
        id: 'error_handling',
        name: 'Error Handling',
        weight: 10,
        levels: ['Basic errors', 'Try/except', 'Custom exceptions', 'Context managers', 'Advanced patterns']
      },
      {
        id: 'modules',
        name: 'Modules and Packages',
        weight: 10,
        levels: ['Importing', 'Creating modules', 'Package structure', 'Distribution', 'Advanced packaging']
      }
    ];
  }
  
  // Default competencies for frontend
  if (['react', 'vue', 'angular', 'frontend', 'html', 'css'].some(fe => lowerSubject.includes(fe))) {
    return [
      { id: 'html', name: 'HTML', weight: 15 },
      { id: 'css', name: 'CSS', weight: 20 },
      { id: 'javascript', name: 'JavaScript', weight: 25 },
      { id: 'framework', name: `${subject} Framework`, weight: 25 },
      { id: 'tools', name: 'Build Tools', weight: 10 },
      { id: 'testing', name: 'Testing', weight: 5 }
    ];
  }
  
  // OpenCode Skill Development
  if (['skill', 'opencode', 'skill.md', 'skill development'].some(s => lowerSubject.includes(s))) {
    return [
      {
        id: 'skill_structure',
        name: 'Skill Structure & Format',
        weight: 20,
        levels: [
          'Basic YAML frontmatter',
          'Skill.md structure',
          'Categories and skills',
          'Advanced metadata',
          'Complex skill architecture'
        ]
      },
      {
        id: 'documentation',
        name: 'Documentation Writing',
        weight: 25,
        levels: [
          'Basic descriptions',
          'Clear instructions',
          'Comprehensive guides',
          'Multi-language docs',
          'Professional documentation'
        ]
      },
      {
        id: 'prompt_engineering',
        name: 'Prompt Engineering',
        weight: 25,
        levels: [
          'Basic prompts',
          '6-element framework',
          'Context management',
          'Advanced patterns',
          'Expert prompt design'
        ]
      },
      {
        id: 'best_practices',
        name: 'Best Practices',
        weight: 15,
        levels: [
          'Basic conventions',
          'TDD approach',
          'Error handling',
          'Verification methods',
          'Mastery of patterns'
        ]
      },
      {
        id: 'integration',
        name: 'Integration & Testing',
        weight: 10,
        levels: [
          'Standalone skills',
          'Skill combinations',
          'Workflow integration',
          'Complex pipelines',
          'Ecosystem design'
        ]
      },
      {
        id: 'tool_usage',
        name: 'OpenCode Tools',
        weight: 5,
        levels: [
          'Basic tools',
          'Tool combinations',
          'Advanced techniques',
          'Custom workflows',
          'Tool mastery'
        ]
      }
    ];
  }
  
  // Generic competencies
  return [
    { id: 'fundamentals', name: 'Fundamentals', weight: 30 },
    { id: 'practical', name: 'Practical Application', weight: 30 },
    { id: 'advanced', name: 'Advanced Topics', weight: 25 },
    { id: 'expert', name: 'Expert Level', weight: 15 }
  ];
}

// Create questions file
function createQuestionsFile(config) {
  const questionsPath = path.join(process.cwd(), 'questions.md');
  
  let content = `# ${config.subject} Assessment Questions\n\n`;
  content += `Type: ${config.type}\n`;
  content += `Context: ${config.context}\n`;
  content += `Target: ${config.target}\n\n`;
  content += `---\n\n`;
  
  config.competencies.forEach((comp, idx) => {
    content += `## ${idx + 1}. ${comp.name}\n\n`;
    content += `Rate your proficiency (1-5):\n\n`;
    
    if (comp.levels) {
      comp.levels.forEach((level, levelIdx) => {
        content += `${levelIdx + 1}. ${level}\n`;
      });
    }
    
    content += `\nYour rating: [ ]\n\n`;
    content += `Confidence (high/medium/low): [ ]\n\n`;
    content += `---\n\n`;
  });
  
  fs.writeFileSync(questionsPath, content);
}

// Start assessment
function startAssessment() {
  const config = loadConfig();
  const responsesPath = path.join(DATA_DIR, 'responses.json');
  
  if (!fs.existsSync(responsesPath)) {
    fs.writeFileSync(responsesPath, JSON.stringify({ assessments: [] }, null, 2));
  }
  
  console.log(color('bold', `\n📝 ${config.subject} Assessment\n`));
  console.log('='.repeat(60));
  console.log();
  console.log(color('cyan', `Type: ${config.type} | Target: ${config.target}\n`));
  console.log(color('yellow', 'Rate yourself 1-5 on each competency area:\n'));
  console.log('1 = Complete beginner (never used it)');
  console.log('2 = Basic knowledge (can do simple tasks)');
  console.log('3 = Intermediate (comfortable with common tasks)');
  console.log('4 = Advanced (can handle complex scenarios)');
  console.log('5 = Expert (can teach others, deep knowledge)\n');
  console.log('='.repeat(60));
  console.log();
  
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  const responses = {
    date: new Date().toISOString(),
    scores: {},
    confidence: {}
  };
  
  let idx = 0;
  const competencies = config.competencies;
  
  function askCompetency() {
    if (idx >= competencies.length) {
      rl.close();
      saveAssessment(responses);
      return;
    }
    
    const comp = competencies[idx];
    console.log(color('bold', `\n${idx + 1}. ${comp.name}`));
    console.log(color('gray', `Weight: ${comp.weight}%`));
    
    if (comp.levels) {
      console.log();
      comp.levels.forEach((level, i) => {
        console.log(`  ${i + 1}. ${level}`);
      });
    }
    
    console.log();
    rl.question(color('blue', 'Your rating (1-5): '), (rating) => {
      const score = parseInt(rating);
      if (score >= 1 && score <= 5) {
        responses.scores[comp.id] = score;
        
        rl.question(color('blue', 'Confidence (high/medium/low): '), (conf) => {
          responses.confidence[comp.id] = conf.toLowerCase();
          idx++;
          askCompetency();
        });
      } else {
        console.log(color('red', 'Please enter a number between 1 and 5\n'));
        askCompetency();
      }
    });
  }
  
  askCompetency();
}

// Save assessment results
function saveAssessment(responses) {
  const responsesPath = path.join(DATA_DIR, 'responses.json');
  const resultsPath = path.join(DATA_DIR, 'results.json');
  const config = loadConfig();
  
  // Load existing
  const data = JSON.parse(fs.readFileSync(responsesPath, 'utf8'));
  data.assessments.push(responses);
  fs.writeFileSync(responsesPath, JSON.stringify(data, null, 2));
  
  // Calculate results
  const results = calculateResults(responses, config);
  
  // Save results
  const resultsData = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
  resultsData.history.push({
    date: responses.date,
    ...results
  });
  fs.writeFileSync(resultsPath, JSON.stringify(resultsData, null, 2));
  
  // Generate report
  generateReport(results, config);
  
  console.log(color('green', '\n✅ Assessment completed!\n'));
  console.log(color('cyan', 'View report:'));
  console.log(color('bold', '  cat reports/latest-report.md\n'));
  console.log(color('cyan', 'Generate learning plan:'));
  console.log(color('bold', '  assessment generate-plan\n'));
}

// Calculate assessment results
function calculateResults(responses, config) {
  let totalScore = 0;
  let totalWeight = 0;
  const competencyScores = {};
  
  config.competencies.forEach(comp => {
    const score = responses.scores[comp.id] || 1;
    const weightedScore = score * comp.weight;
    
    competencyScores[comp.id] = {
      name: comp.name,
      rawScore: score,
      weightedScore: weightedScore,
      maxScore: 5 * comp.weight,
      percentage: (score / 5) * 100,
      level: scoreToLevel(score)
    };
    
    totalScore += weightedScore;
    totalWeight += comp.weight;
  });
  
  const overallPercentage = (totalScore / (totalWeight * 5)) * 100;
  
  return {
    overallScore: Math.round(overallPercentage),
    level: percentageToLevel(overallPercentage),
    competencies: competencyScores,
    gaps: identifyGaps(competencyScores),
    strengths: identifyStrengths(competencyScores)
  };
}

// Convert score to level
function scoreToLevel(score) {
  if (score <= 1) return 'Novice';
  if (score <= 2) return 'Beginner';
  if (score <= 3) return 'Intermediate';
  if (score <= 4) return 'Advanced';
  return 'Expert';
}

// Convert percentage to level
function percentageToLevel(percentage) {
  if (percentage <= 20) return 'Novice';
  if (percentage <= 40) return 'Beginner';
  if (percentage <= 60) return 'Intermediate';
  if (percentage <= 80) return 'Advanced';
  return 'Expert';
}

// Identify knowledge gaps
function identifyGaps(scores) {
  return Object.entries(scores)
    .filter(([_, data]) => data.percentage < 60)
    .sort((a, b) => a[1].percentage - b[1].percentage)
    .map(([id, data]) => ({ id, ...data }));
}

// Identify strengths
function identifyStrengths(scores) {
  return Object.entries(scores)
    .filter(([_, data]) => data.percentage >= 70)
    .sort((a, b) => b[1].percentage - a[1].percentage)
    .map(([id, data]) => ({ id, ...data }));
}

// Generate assessment report
function generateReport(results, config) {
  const reportPath = path.join(process.cwd(), 'reports', 'latest-report.md');
  
  let report = `# ${config.subject} Assessment Report\n\n`;
  report += `**Date:** ${new Date().toLocaleDateString()}\n`;
  report += `**Type:** ${config.type}\n`;
  report += `**Context:** ${config.context}\n\n`;
  
  report += '---\n\n';
  
  // Overall score
  report += '## Overall Score\n\n';
  report += `# ${results.overallScore}/100 (${results.level})\n\n`;
  report += `${getProgressBar(results.overallScore)}\n\n`;
  
  // Competency breakdown
  report += '## Competency Breakdown\n\n';
  report += '| Area | Score | Level | Status |\n';
  report += '|------|-------|-------|--------|\n';
  
  Object.entries(results.competencies).forEach(([id, data]) => {
    const status = data.percentage >= 70 ? '✅ Strong' : 
                   data.percentage >= 50 ? '⚠️  Gap' : '❌ Weak';
    report += `| ${data.name} | ${Math.round(data.percentage)}/100 | ${data.level} | ${status} |\n`;
  });
  
  report += '\n';
  
  // Skill radar
  report += '## Skill Radar\n\n';
  report += '```\n';
  Object.entries(results.competencies).forEach(([id, data]) => {
    const bar = '█'.repeat(Math.round(data.percentage / 5)) + 
                '░'.repeat(20 - Math.round(data.percentage / 5));
    report += `${data.name.substring(0, 20).padEnd(20)} ${bar} ${Math.round(data.percentage)}%\n`;
  });
  report += '```\n\n';
  
  // Gaps
  if (results.gaps.length > 0) {
    report += '## Knowledge Gaps\n\n';
    report += 'Priority areas for improvement:\n\n';
    results.gaps.slice(0, 5).forEach((gap, idx) => {
      report += `${idx + 1}. **${gap.name}** (${Math.round(gap.percentage)}%) - ${gap.level}\n`;
    });
    report += '\n';
  }
  
  // Strengths
  if (results.strengths.length > 0) {
    report += '## Strengths\n\n';
    results.strengths.slice(0, 3).forEach((strength, idx) => {
      report += `${idx + 1}. **${strength.name}** (${Math.round(strength.percentage)}%)\n`;
    });
    report += '\n';
  }
  
  // Recommendations
  report += '## Recommendations\n\n';
  
  if (results.gaps.length > 0) {
    report += '### Priority Learning Areas\n\n';
    results.gaps.slice(0, 3).forEach((gap, idx) => {
      report += `${idx + 1}. **${gap.name}**\n`;
      report += `   - Current: ${gap.level} (${Math.round(gap.percentage)}%)\n`;
      report += `   - Target: Intermediate (60%)\n`;
      report += `   - Estimated time: ${Math.ceil((60 - gap.percentage) / 10)} hours\n\n`;
    });
  }
  
  report += '### Next Steps\n\n';
  report += '1. Review detailed results in `data/results.json`\n';
  report += '2. Generate personalized learning plan:\n';
  report += '   ```\n';
  report += '   assessment generate-plan\n';
  report += '   ```\n';
  report += '3. Focus on high-priority gaps first\n';
  report += '4. Re-assess after 2-4 weeks\n\n';
  
  fs.writeFileSync(reportPath, report);
}

// Get progress bar
function getProgressBar(percentage, width = 50) {
  const filled = Math.round((percentage / 100) * width);
  const empty = width - filled;
  return '█'.repeat(filled) + '░'.repeat(empty) + ` ${percentage}%`;
}

// Show current results
function showResults() {
  const config = loadConfig();
  const resultsPath = path.join(DATA_DIR, 'results.json');
  
  if (!fs.existsSync(resultsPath)) {
    console.error(color('red', 'No assessment results found'));
    console.log(color('cyan', 'Run: assessment start'));
    return;
  }
  
  const data = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
  if (data.history.length === 0) {
    console.error(color('red', 'No assessment results found'));
    return;
  }
  
  const latest = data.history[data.history.length - 1];
  
  console.log(color('bold', `\n📊 ${config.subject} Assessment Results\n`));
  console.log('='.repeat(60));
  console.log();
  console.log(color('bold', `Overall Score: ${color('green', latest.overallScore + '/100')}`));
  console.log(`Level: ${color('cyan', latest.level)}`);
  console.log();
  console.log(getProgressBar(latest.overallScore));
  console.log();
  
  console.log(color('bold', 'Competency Scores:'));
  console.log();
  
  Object.entries(latest.competencies).forEach(([id, data]) => {
    const colorName = data.percentage >= 70 ? 'green' : 
                      data.percentage >= 50 ? 'yellow' : 'red';
    console.log(`${data.name}: ${color(colorName, Math.round(data.percentage) + '%')} (${data.level})`);
  });
  
  console.log();
  console.log(color('cyan', 'View full report:'));
  console.log('  cat reports/latest-report.md');
  console.log();
}

// Generate learning plan from assessment
function generateLearningPlan() {
  const config = loadConfig();
  const resultsPath = path.join(DATA_DIR, 'results.json');
  
  if (!fs.existsSync(resultsPath)) {
    console.error(color('red', 'No assessment results found'));
    console.log(color('cyan', 'Run: assessment start'));
    return;
  }
  
  const data = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
  const latest = data.history[data.history.length - 1];
  
  console.log(color('bold', '\n🎯 Generating Personalized Learning Plan\n'));
  console.log('='.repeat(60));
  console.log();
  
  // Identify priority gaps
  const priorityGaps = latest.gaps.slice(0, 5);
  
  if (priorityGaps.length === 0) {
    console.log(color('green', 'Excellent! No significant gaps identified.'));
    console.log(color('cyan', 'Consider advancing to expert-level topics.\n'));
    return;
  }
  
  console.log(color('yellow', 'Priority learning areas identified:\n'));
  
  priorityGaps.forEach((gap, idx) => {
    const hours = Math.ceil((70 - gap.percentage) / 10);
    console.log(`${idx + 1}. ${gap.name}`);
    console.log(`   Current: ${Math.round(gap.percentage)}% | Target: 70%`);
    console.log(`   Estimated study time: ${hours} hours\n`);
  });
  
  // Generate plan JSON
  const plan = {
    name: `${config.subject} - Personalized Plan`,
    description: `Based on assessment from ${new Date().toLocaleDateString()}`,
    duration: `${Math.ceil(priorityGaps.length / 2)} weeks`,
    level: latest.level,
    based_on: `assessment_${new Date().toISOString().split('T')[0]}`,
    target_level: 'Advanced',
    tasks: {}
  };
  
  priorityGaps.forEach((gap, idx) => {
    const week = Math.floor(idx / 2) + 1;
    const day = (idx % 2) * 3 + 1;
    const hours = Math.ceil((70 - gap.percentage) / 10);
    
    plan.tasks[`${week}.${idx + 1}`] = {
      name: `Master ${gap.name}`,
      stage: week,
      week: week,
      day: day,
      duration: `${hours}h`,
      deps: idx > 0 ? [`${week}.${idx}`] : [],
      competency: gap.id,
      gap_score: Math.round(gap.percentage),
      priority: idx + 1
    };
  });
  
  // Save plan
  const planPath = path.join(process.cwd(), 'learning-plan.json');
  fs.writeFileSync(planPath, JSON.stringify(plan, null, 2));
  
  console.log(color('green', '✅ Learning plan generated!\n'));
  console.log(color('cyan', 'Plan saved to: learning-plan.json\n'));
  console.log(color('yellow', 'To use this plan with learning-plan skill:'));
  console.log('1. Copy the plan to your learning directory');
  console.log('2. Rename to data/config.json');
  console.log('3. Run: node scripts/task-manager.js list\n');
}

// Show progress over time
function showProgress() {
  const resultsPath = path.join(DATA_DIR, 'results.json');
  
  if (!fs.existsSync(resultsPath)) {
    console.error(color('red', 'No assessment history found'));
    return;
  }
  
  const data = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
  
  if (data.history.length < 2) {
    console.log(color('yellow', 'Need at least 2 assessments to show progress\n'));
    console.log(color('cyan', 'Take another assessment to see improvement'));
    return;
  }
  
  console.log(color('bold', '\n📈 Assessment Progress Over Time\n'));
  console.log('='.repeat(60));
  console.log();
  
  console.log('Date          | Score | Level        | Change');
  console.log('-'.repeat(60));
  
  let previousScore = 0;
  data.history.forEach((result, idx) => {
    const date = new Date(result.date).toLocaleDateString();
    const change = idx === 0 ? '-' : 
                   result.overallScore > previousScore ? `+${result.overallScore - previousScore}` :
                   result.overallScore < previousScore ? `${result.overallScore - previousScore}` : '0';
    
    console.log(`${date} | ${result.overallScore.toString().padStart(3)} | ${result.level.padEnd(12)} | ${change}`);
    previousScore = result.overallScore;
  });
  
  const first = data.history[0];
  const last = data.history[data.history.length - 1];
  const totalChange = last.overallScore - first.overallScore;
  
  console.log();
  console.log(color('bold', 'Summary:'));
  console.log(`Total improvement: ${totalChange >= 0 ? '+' : ''}${totalChange} points`);
  console.log(`Assessments taken: ${data.history.length}`);
  console.log();
}

// Show help
function showHelp() {
  console.log(color('bold', '\n🎯 Skill Assessment Tool\n'));
  console.log('='.repeat(60));
  console.log();
  console.log('Usage: assessment <command> [options]\n');
  console.log(color('bold', 'Commands:'));
  console.log();
  console.log(`  ${color('cyan', 'init')}              Initialize a new assessment`);
  console.log(`  ${color('cyan', 'start')}             Take the assessment`);
  console.log(`  ${color('cyan', 'results')}           View latest results`);
  console.log(`  ${color('cyan', 'progress')}          Show progress over time`);
  console.log(`  ${color('cyan', 'generate-plan')}    Create learning plan from assessment`);
  console.log(`  ${color('cyan', 'help')}              Show this help message`);
  console.log();
  console.log(color('bold', 'Examples:'));
  console.log();
  console.log('  # Create Python assessment');
  console.log('  assessment init');
  console.log('  # Answer: Python, self, diagnostic, 0, intermediate');
  console.log();
  console.log('  # Take the assessment');
  console.log('  assessment start');
  console.log('  # Rate yourself 1-5 on each competency');
  console.log();
  console.log('  # View results');
  console.log('  assessment results');
  console.log();
  console.log('  # Generate personalized learning plan');
  console.log('  assessment generate-plan');
  console.log();
}

// Main function
function main() {
  const command = process.argv[2];
  
  switch (command) {
    case 'init':
      initAssessment();
      break;
    case 'start':
      startAssessment();
      break;
    case 'results':
      showResults();
      break;
    case 'progress':
      showProgress();
      break;
    case 'generate-plan':
    case 'plan':
      generateLearningPlan();
      break;
    case 'help':
    case '--help':
    case '-h':
    default:
      showHelp();
  }
}

main();
