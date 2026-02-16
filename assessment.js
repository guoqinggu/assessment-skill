#!/usr/bin/env node
/**
 * Skill Assessment Tool - Enhanced Version
 * Evaluates competency levels and generates learning recommendations
 * 
 * New Features:
 * - Adaptive testing (adjusts difficulty based on performance)
 * - Peer review framework (360° assessment)
 * - Data backup and restore
 * - Report export (JSON/CSV/Markdown)
 * - Enhanced error handling and validation
 * - Correlation with learning plans
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const DATA_DIR = path.join(process.cwd(), 'data');
const BACKUP_DIR = path.join(DATA_DIR, 'backups');
const CONFIG_FILE = path.join(process.cwd(), 'assessment.json');
const PEER_REVIEW_FILE = path.join(DATA_DIR, 'peer-reviews.json');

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

// ==================== ERROR HANDLING & VALIDATION ====================

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

function validateConfig(config) {
  const required = ['subject', 'type', 'competencies'];
  const missing = required.filter(field => !config[field]);
  
  if (missing.length > 0) {
    throw new ValidationError(`Missing required fields: ${missing.join(', ')}`);
  }
  
  if (!Array.isArray(config.competencies) || config.competencies.length === 0) {
    throw new ValidationError('Competencies must be a non-empty array');
  }
  
  config.competencies.forEach((comp, idx) => {
    if (!comp.id || !comp.name) {
      throw new ValidationError(`Competency ${idx + 1} missing id or name`);
    }
    if (comp.weight && (comp.weight < 0 || comp.weight > 100)) {
      throw new ValidationError(`Competency ${comp.name} has invalid weight`);
    }
  });
  
  return true;
}

function safeReadJSON(filePath, defaultValue = null) {
  try {
    if (!fs.existsSync(filePath)) {
      return defaultValue;
    }
    const content = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    console.error(color('red', `Error reading ${filePath}: ${error.message}`));
    return defaultValue;
  }
}

function safeWriteJSON(filePath, data) {
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error(color('red', `Error writing ${filePath}: ${error.message}`));
    return false;
  }
}

// ==================== BACKUP & RECOVERY ====================

function createBackup() {
  if (!fs.existsSync(DATA_DIR)) {
    console.log(color('yellow', 'No data to backup'));
    return false;
  }
  
  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
  }
  
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = path.join(BACKUP_DIR, `backup-${timestamp}`);
  
  fs.mkdirSync(backupPath, { recursive: true });
  
  const filesToBackup = ['responses.json', 'results.json', 'peer-reviews.json'];
  let backedUp = 0;
  
  filesToBackup.forEach(file => {
    const srcPath = path.join(DATA_DIR, file);
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, path.join(backupPath, file));
      backedUp++;
    }
  });
  
  if (backedUp > 0) {
    console.log(color('green', `✅ Backup created: ${backupPath}`));
    return backupPath;
  }
  return false;
}

function listBackups() {
  if (!fs.existsSync(BACKUP_DIR)) {
    return [];
  }
  
  return fs.readdirSync(BACKUP_DIR)
    .filter(dir => dir.startsWith('backup-'))
    .map(dir => ({
      name: dir,
      path: path.join(BACKUP_DIR, dir),
      date: dir.replace('backup-', '').replace(/-/g, ':').replace(/T/, ' ')
    }))
    .sort((a, b) => b.name.localeCompare(a.name));
}

function restoreBackup(backupName) {
  const backupPath = path.join(BACKUP_DIR, backupName);
  
  if (!fs.existsSync(backupPath)) {
    console.error(color('red', `Backup not found: ${backupName}`));
    return false;
  }
  
  // Create current data backup first
  createBackup();
  
  const filesToRestore = ['responses.json', 'results.json', 'peer-reviews.json'];
  
  filesToRestore.forEach(file => {
    const srcPath = path.join(backupPath, file);
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, path.join(DATA_DIR, file));
    }
  });
  
  console.log(color('green', `✅ Restored from backup: ${backupName}`));
  return true;
}

// ==================== CONFIGURATION ====================

function loadConfig() {
  if (!fs.existsSync(CONFIG_FILE)) {
    console.error(color('red', 'Error: No assessment found in current directory'));
    console.log(color('cyan', 'Run: assessment init'));
    process.exit(1);
  }
  
  try {
    const config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    validateConfig(config);
    return config;
  } catch (error) {
    console.error(color('red', `Error loading config: ${error.message}`));
    process.exit(1);
  }
}

function validateAndFix() {
  console.log(color('bold', '\n🔧 Validating Assessment Configuration\n'));
  console.log('='.repeat(60));
  console.log();
  
  let config;
  try {
    config = loadConfig();
    console.log(color('green', '✅ Configuration is valid'));
  } catch (error) {
    console.error(color('red', `❌ Configuration error: ${error.message}`));
    return false;
  }
  
  const data = safeReadJSON(path.join(DATA_DIR, 'responses.json'), { assessments: [] });
  const results = safeReadJSON(path.join(DATA_DIR, 'results.json'), { history: [] });
  
  let issues = 0;
  
  // Check for orphaned responses
  if (data.assessments.length !== results.history.length) {
    console.log(color('yellow', `⚠️  Mismatch: ${data.assessments.length} responses but ${results.history.length} results`));
    issues++;
  }
  
  // Check for missing competencies in historical data
  results.history.forEach((result, idx) => {
    if (!result.competencies) {
      console.log(color('yellow', `⚠️  Result ${idx + 1} missing competencies data`));
      issues++;
    }
  });
  
  if (issues === 0) {
    console.log(color('green', '\n✅ All data integrity checks passed'));
  } else {
    console.log(color('yellow', `\n⚠️  Found ${issues} issue(s)`));
    console.log(color('cyan', 'Run `assessment repair` to fix issues'));
  }
  
  return issues === 0;
}

function repairData() {
  console.log(color('bold', '\n🔧 Repairing Assessment Data\n'));
  console.log('='.repeat(60));
  console.log();
  
  // Create backup first
  createBackup();
  
  const config = loadConfig();
  let repaired = 0;
  
  // Fix responses.json
  const responses = safeReadJSON(path.join(DATA_DIR, 'responses.json'), { assessments: [] });
  if (!Array.isArray(responses.assessments)) {
    responses.assessments = [];
    repaired++;
  }
  
  // Fix results.json
  const results = safeReadJSON(path.join(DATA_DIR, 'results.json'), { history: [] });
  if (!Array.isArray(results.history)) {
    results.history = [];
    repaired++;
  }
  
  // Sync responses and results
  const minLength = Math.min(responses.assessments.length, results.history.length);
  if (responses.assessments.length !== results.history.length) {
    responses.assessments = responses.assessments.slice(0, minLength);
    results.history = results.history.slice(0, minLength);
    repaired++;
  }
  
  safeWriteJSON(path.join(DATA_DIR, 'responses.json'), responses);
  safeWriteJSON(path.join(DATA_DIR, 'results.json'), results);
  
  console.log(color('green', `✅ Repaired ${repaired} issue(s)`));
  console.log(color('cyan', 'Data synchronized and saved'));
}

// ==================== INITIALIZATION ====================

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
    { key: 'type', text: 'Assessment type (self/test/practical/peer): ', default: 'self' },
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
    version: '2.0',
    adaptive: answers.type === 'test',
    settings: {
      gapThreshold: 60,
      targetThreshold: 70,
      enableConfidenceTracking: true
    }
  };
  
  safeWriteJSON(CONFIG_FILE, config);
  
  // Initialize data files
  safeWriteJSON(
    path.join(DATA_DIR, 'responses.json'),
    { assessments: [] }
  );
  
  safeWriteJSON(
    path.join(DATA_DIR, 'results.json'),
    { history: [] }
  );
  
  safeWriteJSON(
    PEER_REVIEW_FILE,
    { reviews: [] }
  );
  
  // Create questions file
  createQuestionsFile(config);
  
  console.log(color('green', '\n✅ Assessment created successfully!\n'));
  console.log(color('cyan', 'To start the assessment:'));
  console.log(color('bold', `  assessment start\n`));
  
  if (config.adaptive) {
    console.log(color('yellow', '🔄 Adaptive testing enabled'));
    console.log(color('gray', '   Questions will adjust difficulty based on your performance\n'));
  }
}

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

function createQuestionsFile(config) {
  const questionsPath = path.join(process.cwd(), 'questions.md');
  
  let content = `# ${config.subject} Assessment Questions\n\n`;
  content += `Type: ${config.type}\n`;
  content += `Context: ${config.context}\n`;
  content += `Target: ${config.target}\n\n`;
  content += `---\n\n`;
  
  if (config.type === 'peer') {
    content += `## Peer Review Instructions\n\n`;
    content += `This is a 360° peer assessment. Please evaluate the subject based on your observation.\n\n`;
    content += `Rating Scale:\n`;
    content += `1 = Needs significant improvement\n`;
    content += `2 = Below expectations\n`;
    content += `3 = Meets expectations\n`;
    content += `4 = Exceeds expectations\n`;
    content += `5 = Outstanding/Role model\n\n`;
    content += `---\n\n`;
  }
  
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
    
    if (config.type === 'peer') {
      content += `Evidence/Examples: \n\n`;
      content += `\`\`\`\n\n\`\`\`\n\n`;
    }
    
    content += `---\n\n`;
  });
  
  fs.writeFileSync(questionsPath, content);
}

// ==================== ADAPTIVE TESTING ====================

function startAdaptiveAssessment() {
  const config = loadConfig();
  
  console.log(color('bold', `\n📝 ${config.subject} Adaptive Assessment\n`));
  console.log('='.repeat(60));
  console.log();
  console.log(color('cyan', 'Type: Adaptive Test | Questions adjust based on your performance\n'));
  console.log(color('yellow', 'Answer questions 1-5 (1=easiest, 5=hardest)\n'));
  console.log('='.repeat(60));
  console.log();
  
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  const responses = {
    date: new Date().toISOString(),
    scores: {},
    confidence: {},
    adaptive: true,
    questionHistory: []
  };
  
  const difficultyLevels = {};
  config.competencies.forEach(comp => {
    difficultyLevels[comp.id] = 2;
  });
  
  let completedCompetencies = 0;
  const totalCompetencies = config.competencies.length;
  
  function askCompetencyAdaptive() {
    if (completedCompetencies >= totalCompetencies) {
      rl.close();
      saveAssessment(responses);
      return;
    }
    
    const comp = config.competencies[completedCompetencies];
    const currentLevel = difficultyLevels[comp.id];
    
    console.log(color('bold', `\n[${completedCompetencies + 1}/${totalCompetencies}] ${comp.name}`));
    console.log(color('gray', `Current difficulty: ${'⭐'.repeat(currentLevel)}${'○'.repeat(5 - currentLevel)}`));
    console.log(color('gray', `Weight: ${comp.weight}%`));
    
    if (comp.levels) {
      console.log();
      comp.levels.forEach((level, i) => {
        const marker = i + 1 === currentLevel ? color('cyan', '→') : ' ';
        console.log(`  ${marker} ${i + 1}. ${level}`);
      });
    }
    
    console.log();
    rl.question(color('blue', 'Your answer (1-5): '), (answer) => {
      const score = parseInt(answer);
      
      if (score >= 1 && score <= 5) {
        responses.scores[comp.id] = score;
        responses.questionHistory.push({
          competency: comp.id,
          difficulty: currentLevel,
          score: score,
          timestamp: new Date().toISOString()
        });
        
        if (score >= 4) {
          difficultyLevels[comp.id] = Math.min(5, currentLevel + 1);
          console.log(color('green', '  ✓ Great! Increasing difficulty'));
        } else if (score <= 2) {
          difficultyLevels[comp.id] = Math.max(1, currentLevel - 1);
          console.log(color('yellow', '  ⚠ Let\'s try an easier question'));
        } else {
          console.log(color('cyan', '  → Maintaining current difficulty'));
        }
        
        rl.question(color('blue', 'Confidence (high/medium/low): '), (conf) => {
          responses.confidence[comp.id] = conf.toLowerCase();
          completedCompetencies++;
          askCompetencyAdaptive();
        });
      } else {
        console.log(color('red', 'Please enter a number between 1 and 5\n'));
        askCompetencyAdaptive();
      }
    });
  }
  
  askCompetencyAdaptive();
}

// ==================== PEER REVIEW ====================

function startPeerReview() {
  const config = loadConfig();
  
  console.log(color('bold', '\n👥 360° Peer Assessment\n'));
  console.log('='.repeat(60));
  console.log();
  console.log(color('cyan', `Subject: ${config.subject}\n`));
  console.log(color('yellow', 'You are conducting a peer review.\n'));
  console.log(color('gray', 'Rate the subject based on your observation and experience.\n'));
  console.log('='.repeat(60));
  console.log();
  
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  const review = {
    id: `review-${Date.now()}`,
    date: new Date().toISOString(),
    reviewer: '',
    reviewee: '',
    relationship: '',
    scores: {},
    comments: {},
    overallRating: 0
  };
  
  rl.question(color('blue', 'Your name (reviewer): '), (name) => {
    review.reviewer = name;
    
    rl.question(color('blue', 'Reviewee name: '), (reviewee) => {
      review.reviewee = reviewee;
      
      rl.question(color('blue', 'Your relationship (peer/manager/direct-report): '), (rel) => {
        review.relationship = rel;
        console.log();
        
        askPeerCompetency(0);
      });
    });
  });
  
  function askPeerCompetency(idx) {
    if (idx >= config.competencies.length) {
      rl.question(color('blue', '\nOverall rating (1-5): '), (rating) => {
        review.overallRating = parseInt(rating) || 3;
        
        rl.question(color('blue', 'General comments: '), (comments) => {
          review.generalComments = comments;
          rl.close();
          savePeerReview(review);
        });
      });
      return;
    }
    
    const comp = config.competencies[idx];
    console.log(color('bold', `\n${idx + 1}. ${comp.name}`));
    console.log(color('gray', `Weight: ${comp.weight}%`));
    
    if (comp.levels) {
      console.log();
      comp.levels.forEach((level, i) => {
        console.log(`  ${i + 1}. ${level}`);
      });
    }
    
    console.log();
    rl.question(color('blue', 'Rating (1-5): '), (rating) => {
      const score = parseInt(rating);
      if (score >= 1 && score <= 5) {
        review.scores[comp.id] = score;
        
        rl.question(color('blue', 'Comments/Evidence: '), (comment) => {
          review.comments[comp.id] = comment;
          askPeerCompetency(idx + 1);
        });
      } else {
        console.log(color('red', 'Please enter 1-5\n'));
        askPeerCompetency(idx);
      }
    });
  }
}

function savePeerReview(review) {
  const reviews = safeReadJSON(PEER_REVIEW_FILE, { reviews: [] });
  reviews.reviews.push(review);
  safeWriteJSON(PEER_REVIEW_FILE, reviews);
  
  console.log(color('green', '\n✅ Peer review saved!\n'));
  console.log(color('cyan', 'View all reviews:'));
  console.log(color('bold', '  assessment peer-reviews\n'));
}

function showPeerReviews() {
  const config = loadConfig();
  const reviews = safeReadJSON(PEER_REVIEW_FILE, { reviews: [] });
  
  if (reviews.reviews.length === 0) {
    console.log(color('yellow', '\nNo peer reviews found\n'));
    return;
  }
  
  console.log(color('bold', `\n👥 Peer Reviews for ${config.subject}\n`));
  console.log('='.repeat(60));
  console.log();
  
  const aggregated = {};
  config.competencies.forEach(comp => {
    aggregated[comp.id] = {
      name: comp.name,
      scores: [],
      comments: []
    };
  });
  
  reviews.reviews.forEach(review => {
    Object.entries(review.scores).forEach(([compId, score]) => {
      if (aggregated[compId]) {
        aggregated[compId].scores.push(score);
        if (review.comments[compId]) {
          aggregated[compId].comments.push({
            reviewer: review.reviewer,
            comment: review.comments[compId]
          });
        }
      }
    });
  });
  
  console.log(color('bold', 'Aggregated Results:\n'));
  
  Object.entries(aggregated).forEach(([compId, data]) => {
    if (data.scores.length > 0) {
      const avg = data.scores.reduce((a, b) => a + b, 0) / data.scores.length;
      const level = scoreToLevel(Math.round(avg));
      
      console.log(`${data.name}:`);
      console.log(`  Average: ${avg.toFixed(1)}/5 (${level})`);
      console.log(`  Reviews: ${data.scores.length}`);
      
      if (data.comments.length > 0) {
        console.log(`  Comments:`);
        data.comments.forEach(c => {
          console.log(`    - ${c.reviewer}: ${c.comment.substring(0, 50)}${c.comment.length > 50 ? '...' : ''}`);
        });
      }
      console.log();
    }
  });
  
  console.log(color('cyan', `Total reviews: ${reviews.reviews.length}\n`));
}

// ==================== STANDARD ASSESSMENT ====================

function startAssessment() {
  const config = loadConfig();
  
  if (config.adaptive || config.type === 'adaptive') {
    return startAdaptiveAssessment();
  }
  
  if (config.type === 'peer') {
    return startPeerReview();
  }
  
  const responsesPath = path.join(DATA_DIR, 'responses.json');
  
  if (!fs.existsSync(responsesPath)) {
    safeWriteJSON(responsesPath, { assessments: [] });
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

// ==================== RETAKE & COMPARE ====================

function retakeAssessment() {
  const config = loadConfig();
  const results = safeReadJSON(path.join(DATA_DIR, 'results.json'), { history: [] });
  
  console.log(color('bold', '\n🔄 Retake Assessment\n'));
  console.log('='.repeat(60));
  console.log();
  
  if (results.history.length === 0) {
    console.log(color('yellow', 'No previous assessment found. Starting fresh...\n'));
  } else {
    const latest = results.history[results.history.length - 1];
    console.log(color('cyan', `Previous score: ${latest.overallScore}/100 (${latest.level})`));
    console.log(color('gray', `Last assessment: ${new Date(latest.date).toLocaleDateString()}\n`));
    
    if (latest.gaps && latest.gaps.length > 0) {
      console.log(color('yellow', 'Previous gaps:'));
      latest.gaps.slice(0, 3).forEach((gap, idx) => {
        console.log(`  ${idx + 1}. ${gap.name}: ${Math.round(gap.percentage)}%`);
      });
      console.log();
    }
  }
  
  console.log(color('green', 'Starting new assessment...\n'));
  console.log('='.repeat(60));
  console.log();
  
  startAssessment();
}

function compareAssessments() {
  const config = loadConfig();
  const results = safeReadJSON(path.join(DATA_DIR, 'results.json'), { history: [] });
  
  if (results.history.length < 2) {
    console.log(color('yellow', '\nNeed at least 2 assessments to compare\n'));
    return;
  }
  
  console.log(color('bold', `\n📊 ${config.subject} - Assessment Comparison\n`));
  console.log('='.repeat(60));
  console.log();
  
  const baseline = results.history[0];
  const current = results.history[results.history.length - 1];
  
  console.log(color('cyan', `Baseline: ${new Date(baseline.date).toLocaleDateString()}`));
  console.log(color('cyan', `Current:  ${new Date(current.date).toLocaleDateString()}\n`));
  
  console.log(color('bold', 'Competency Comparison:\n'));
  console.log('Area                 | Baseline | Current | Change | Status');
  console.log('-'.repeat(70));
  
  Object.entries(current.competencies).forEach(([id, currentData]) => {
    const baselineData = baseline.competencies[id];
    if (baselineData) {
      const change = currentData.percentage - baselineData.percentage;
      const changeStr = change > 0 ? `+${Math.round(change)}` : `${Math.round(change)}`;
      const status = change > 10 ? '✅ Great' : change > 0 ? '📈 Good' : change < 0 ? '⚠️ Down' : '→ Same';
      
      console.log(
        `${currentData.name.substring(0, 20).padEnd(20)} | ` +
        `${Math.round(baselineData.percentage).toString().padStart(4)}%    | ` +
        `${Math.round(currentData.percentage).toString().padStart(4)}%   | ` +
        `${changeStr.padStart(4)}%  | ${status}`
      );
    }
  });
  
  const totalChange = current.overallScore - baseline.overallScore;
  console.log();
  console.log(color('bold', 'Summary:'));
  console.log(`Overall change: ${totalChange >= 0 ? '+' : ''}${totalChange} points`);
  console.log(`Assessments taken: ${results.history.length}`);
  console.log(`Time span: ${Math.round((new Date(current.date) - new Date(baseline.date)) / (1000 * 60 * 60 * 24))} days`);
  console.log();
}

// ==================== CORRELATION WITH LEARNING PLAN ====================

function correlateWithLearningPlan(planPath) {
  const config = loadConfig();
  const results = safeReadJSON(path.join(DATA_DIR, 'results.json'), { history: [] });
  
  if (!planPath) {
    planPath = path.join(process.cwd(), 'learning-plan.json');
  }
  
  if (!fs.existsSync(planPath)) {
    console.error(color('red', `\nLearning plan not found: ${planPath}\n`));
    console.log(color('cyan', 'Generate a plan first:'));
    console.log(color('bold', '  assessment generate-plan\n'));
    return;
  }
  
  const plan = safeReadJSON(planPath);
  if (!plan || !plan.tasks) {
    console.error(color('red', 'Invalid learning plan format\n'));
    return;
  }
  
  console.log(color('bold', `\n🔗 Assessment-Learning Plan Correlation\n`));
  console.log('='.repeat(60));
  console.log();
  console.log(color('cyan', `Plan: ${plan.name}\n`));
  
  if (results.history.length < 2) {
    console.log(color('yellow', 'Need at least 2 assessments to show correlation\n'));
    return;
  }
  
  const baseline = results.history[0];
  const current = results.history[results.history.length - 1];
  
  console.log(color('bold', 'Progress by Competency:\n'));
  console.log('Competency           | Initial | Current | Change | Plan Tasks');
  console.log('-'.repeat(70));
  
  const tasksByCompetency = {};
  Object.entries(plan.tasks).forEach(([taskId, task]) => {
    if (task.competency) {
      if (!tasksByCompetency[task.competency]) {
        tasksByCompetency[task.competency] = [];
      }
      tasksByCompetency[task.competency].push(task.name);
    }
  });
  
  Object.entries(current.competencies).forEach(([id, currentData]) => {
    const baselineData = baseline.competencies[id];
    if (baselineData) {
      const change = Math.round(currentData.percentage - baselineData.percentage);
      const tasks = tasksByCompetency[id] || [];
      
      console.log(
        `${currentData.name.substring(0, 20).padEnd(20)} | ` +
        `${Math.round(baselineData.percentage).toString().padStart(4)}%   | ` +
        `${Math.round(currentData.percentage).toString().padStart(4)}%   | ` +
        `${(change >= 0 ? '+' : '').padStart(4)}%  | ${tasks.length > 0 ? tasks.length + ' tasks' : 'N/A'}`
      );
    }
  });
  
  const totalChange = current.overallScore - baseline.overallScore;
  const weeks = Object.keys(plan.tasks).length > 0 ? 
    Math.max(...Object.values(plan.tasks).map(t => t.week || 1)) : 1;
  
  console.log();
  console.log(color('bold', 'Correlation Analysis:'));
  console.log(`Learning hours (est.): ${weeks * 10}h`);
  console.log(`Score improvement: ${totalChange >= 0 ? '+' : ''}${totalChange} points`);
  
  if (totalChange > 0 && weeks > 0) {
    const efficiency = (totalChange / (weeks * 10)).toFixed(2);
    console.log(`Improvement rate: ${efficiency} points/hour`);
    
    const remainingToAdvanced = Math.max(0, 70 - current.overallScore);
    if (remainingToAdvanced > 0) {
      const estimatedHours = Math.ceil(remainingToAdvanced / parseFloat(efficiency));
      console.log(color('cyan', `\nEstimated time to Advanced (70%): ${estimatedHours}h`));
    } else {
      console.log(color('green', '\n✅ Already at Advanced level!'));
    }
  }
  
  console.log();
}

// ==================== CORE FUNCTIONS (SAVING & CALCULATING) ====================

function saveAssessment(responses) {
  createBackup();
  
  const responsesPath = path.join(DATA_DIR, 'responses.json');
  const resultsPath = path.join(DATA_DIR, 'results.json');
  const config = loadConfig();
  
  const data = safeReadJSON(responsesPath, { assessments: [] });
  data.assessments.push(responses);
  safeWriteJSON(responsesPath, data);
  
  const results = calculateResults(responses, config);
  
  const resultsData = safeReadJSON(resultsPath, { history: [] });
  resultsData.history.push({
    date: responses.date,
    ...results
  });
  safeWriteJSON(resultsPath, resultsData);
  
  generateReport(results, config);
  
  console.log(color('green', '\n✅ Assessment completed!\n'));
  console.log(color('cyan', 'View report:'));
  console.log(color('bold', '  cat reports/latest-report.md\n'));
  console.log(color('cyan', 'Generate learning plan:'));
  console.log(color('bold', '  assessment generate-plan\n'));
  
  console.log(color('bold', 'Quick Summary:'));
  console.log(`Overall: ${results.overallScore}/100 (${results.level})`);
  if (results.gaps.length > 0) {
    console.log(`Gaps: ${results.gaps.length} areas need improvement`);
  }
  if (results.strengths.length > 0) {
    console.log(`Strengths: ${results.strengths.length} areas at advanced level`);
  }
  console.log();
}

function calculateResults(responses, config) {
  let totalScore = 0;
  let totalWeight = 0;
  const competencyScores = {};
  
  const settings = config.settings || { gapThreshold: 60, targetThreshold: 70 };
  
  config.competencies.forEach(comp => {
    const score = responses.scores[comp.id] || 1;
    const weightedScore = score * comp.weight;
    
    competencyScores[comp.id] = {
      name: comp.name,
      rawScore: score,
      weightedScore: weightedScore,
      maxScore: 5 * comp.weight,
      percentage: (score / 5) * 100,
      level: scoreToLevel(score),
      confidence: responses.confidence ? responses.confidence[comp.id] : 'medium'
    };
    
    totalScore += weightedScore;
    totalWeight += comp.weight;
  });
  
  const overallPercentage = (totalScore / (totalWeight * 5)) * 100;
  
  return {
    overallScore: Math.round(overallPercentage),
    level: percentageToLevel(overallPercentage),
    competencies: competencyScores,
    gaps: identifyGaps(competencyScores, settings.gapThreshold),
    strengths: identifyStrengths(competencyScores, settings.targetThreshold),
    adaptive: responses.adaptive || false,
    questionHistory: responses.questionHistory || []
  };
}

function scoreToLevel(score) {
  if (score <= 1) return 'Novice';
  if (score <= 2) return 'Beginner';
  if (score <= 3) return 'Intermediate';
  if (score <= 4) return 'Advanced';
  return 'Expert';
}

function percentageToLevel(percentage) {
  if (percentage <= 20) return 'Novice';
  if (percentage <= 40) return 'Beginner';
  if (percentage <= 60) return 'Intermediate';
  if (percentage <= 80) return 'Advanced';
  return 'Expert';
}

function identifyGaps(scores, threshold = 60) {
  return Object.entries(scores)
    .filter(([_, data]) => data.percentage < threshold)
    .sort((a, b) => a[1].percentage - b[1].percentage)
    .map(([id, data]) => ({ id, ...data }));
}

function identifyStrengths(scores, threshold = 70) {
  return Object.entries(scores)
    .filter(([_, data]) => data.percentage >= threshold)
    .sort((a, b) => b[1].percentage - a[1].percentage)
    .map(([id, data]) => ({ id, ...data }));
}

// ==================== REPORTING ====================

function generateReport(results, config) {
  const reportPath = path.join(process.cwd(), 'reports', 'latest-report.md');
  
  let report = `# ${config.subject} Assessment Report\n\n`;
  report += `**Date:** ${new Date().toLocaleDateString()}\n`;
  report += `**Type:** ${config.type}\n`;
  report += `**Context:** ${config.context}\n`;
  if (results.adaptive) {
    report += `**Mode:** Adaptive Testing\n`;
  }
  report += `\n---\n\n`;
  
  report += '## Overall Score\n\n';
  report += `# ${results.overallScore}/100 (${results.level})\n\n`;
  report += `${getProgressBar(results.overallScore)}\n\n`;
  
  report += '## Competency Breakdown\n\n';
  report += '| Area | Score | Level | Confidence | Status |\n';
  report += '|------|-------|-------|------------|--------|\n';
  
  Object.entries(results.competencies).forEach(([id, data]) => {
    const status = data.percentage >= 70 ? '✅ Strong' : 
                   data.percentage >= 50 ? '⚠️  Gap' : '❌ Weak';
    const confidence = data.confidence || 'medium';
    report += `| ${data.name} | ${Math.round(data.percentage)}/100 | ${data.level} | ${confidence} | ${status} |\n`;
  });
  
  report += '\n';
  
  report += '## Skill Radar\n\n';
  report += '```\n';
  Object.entries(results.competencies).forEach(([id, data]) => {
    const bar = '█'.repeat(Math.round(data.percentage / 5)) + 
                '░'.repeat(20 - Math.round(data.percentage / 5));
    report += `${data.name.substring(0, 20).padEnd(20)} ${bar} ${Math.round(data.percentage)}%\n`;
  });
  report += '```\n\n';
  
  if (results.adaptive && results.questionHistory.length > 0) {
    report += '## Adaptive Testing History\n\n';
    report += 'Question difficulty adapted based on your performance:\n\n';
    
    const historyByCompetency = {};
    results.questionHistory.forEach(h => {
      if (!historyByCompetency[h.competency]) {
        historyByCompetency[h.competency] = [];
      }
      historyByCompetency[h.competency].push(h);
    });
    
    Object.entries(historyByCompetency).forEach(([compId, history]) => {
      const compName = results.competencies[compId]?.name || compId;
      report += `**${compName}**: `;
      report += history.map(h => `Q${h.difficulty}→${h.score >= 4 ? '↑' : h.score <= 2 ? '↓' : '→'}`).join(', ');
      report += '\n\n';
    });
  }
  
  if (results.gaps.length > 0) {
    report += '## Knowledge Gaps\n\n';
    report += 'Priority areas for improvement:\n\n';
    results.gaps.slice(0, 5).forEach((gap, idx) => {
      report += `${idx + 1}. **${gap.name}** (${Math.round(gap.percentage)}%) - ${gap.level}\n`;
    });
    report += '\n';
  }
  
  if (results.strengths.length > 0) {
    report += '## Strengths\n\n';
    results.strengths.slice(0, 3).forEach((strength, idx) => {
      report += `${idx + 1}. **${strength.name}** (${Math.round(strength.percentage)}%)\n`;
    });
    report += '\n';
  }
  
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
  report += '4. Re-assess after 2-4 weeks:\n';
  report += '   ```\n';
  report += '   assessment retake\n';
  report += '   ```\n\n';
  
  fs.writeFileSync(reportPath, report);
}

function getProgressBar(percentage, width = 50) {
  const filled = Math.round((percentage / 100) * width);
  const empty = width - filled;
  return '█'.repeat(filled) + '░'.repeat(empty) + ` ${percentage}%`;
}

// ==================== EXPORT FUNCTIONS ====================

function exportResults(format = 'json', outputPath = null) {
  const config = loadConfig();
  const results = safeReadJSON(path.join(DATA_DIR, 'results.json'), { history: [] });
  
  if (results.history.length === 0) {
    console.log(color('yellow', '\nNo results to export\n'));
    return;
  }
  
  if (!outputPath) {
    const timestamp = new Date().toISOString().split('T')[0];
    outputPath = path.join(process.cwd(), 'reports', `assessment-export-${timestamp}.${format}`);
  }
  
  console.log(color('bold', '\n📤 Exporting Results\n'));
  console.log('='.repeat(60));
  console.log();
  
  try {
    switch (format.toLowerCase()) {
      case 'json':
        safeWriteJSON(outputPath, {
          subject: config.subject,
          exported: new Date().toISOString(),
          assessments: results.history
        });
        break;
        
      case 'csv':
        let csv = 'Date,Overall Score,Level,';
        csv += config.competencies.map(c => c.name).join(',') + '\n';
        
        results.history.forEach(result => {
          csv += `${new Date(result.date).toLocaleDateString()},${result.overallScore},${result.level},`;
          csv += config.competencies.map(c => {
            const score = result.competencies[c.id];
            return score ? Math.round(score.percentage) : 0;
          }).join(',');
          csv += '\n';
        });
        
        fs.writeFileSync(outputPath, csv);
        break;
        
      case 'md':
      case 'markdown':
        let md = `# ${config.subject} - Assessment Export\n\n`;
        md += `**Exported:** ${new Date().toLocaleDateString()}\n\n`;
        md += '## Assessment History\n\n';
        
        results.history.forEach((result, idx) => {
          md += `### Assessment ${idx + 1} - ${new Date(result.date).toLocaleDateString()}\n\n`;
          md += `**Score:** ${result.overallScore}/100 (${result.level})\n\n`;
          md += '| Competency | Score | Level |\n';
          md += '|------------|-------|-------|\n';
          
          Object.entries(result.competencies).forEach(([id, data]) => {
            md += `| ${data.name} | ${Math.round(data.percentage)}% | ${data.level} |\n`;
          });
          
          md += '\n---\n\n';
        });
        
        fs.writeFileSync(outputPath, md);
        break;
        
      default:
        console.error(color('red', `Unsupported format: ${format}`));
        console.log(color('cyan', 'Supported formats: json, csv, md/markdown'));
        return;
    }
    
    console.log(color('green', `✅ Exported to: ${outputPath}\n`));
  } catch (error) {
    console.error(color('red', `Export failed: ${error.message}\n`));
  }
}

// ==================== DISPLAY FUNCTIONS ====================

function showResults() {
  const config = loadConfig();
  const results = safeReadJSON(path.join(DATA_DIR, 'results.json'), { history: [] });
  
  if (results.history.length === 0) {
    console.error(color('red', 'No assessment results found'));
    console.log(color('cyan', 'Run: assessment start'));
    return;
  }
  
  const latest = results.history[results.history.length - 1];
  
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
  
  if (latest.gaps.length > 0) {
    console.log();
    console.log(color('yellow', 'Priority Gaps:'));
    latest.gaps.slice(0, 3).forEach((gap, idx) => {
      console.log(`  ${idx + 1}. ${gap.name}: ${Math.round(gap.percentage)}%`);
    });
  }
  
  console.log();
  console.log(color('cyan', 'View full report:'));
  console.log('  cat reports/latest-report.md');
  console.log();
}

function showProgress() {
  const config = loadConfig();
  const results = safeReadJSON(path.join(DATA_DIR, 'results.json'), { history: [] });
  
  if (results.history.length === 0) {
    console.error(color('red', 'No assessment history found'));
    return;
  }
  
  console.log(color('bold', `\n📈 ${config.subject} - Progress Over Time\n`));
  console.log('='.repeat(60));
  console.log();
  
  console.log('Date          | Score | Level        | Change');
  console.log('-'.repeat(60));
  
  let previousScore = 0;
  results.history.forEach((result, idx) => {
    const date = new Date(result.date).toLocaleDateString();
    const change = idx === 0 ? '-' : 
                   result.overallScore > previousScore ? `+${result.overallScore - previousScore}` :
                   result.overallScore < previousScore ? `${result.overallScore - previousScore}` : '0';
    
    console.log(`${date} | ${result.overallScore.toString().padStart(3)} | ${result.level.padEnd(12)} | ${change}`);
    previousScore = result.overallScore;
  });
  
  if (results.history.length >= 2) {
    const first = results.history[0];
    const last = results.history[results.history.length - 1];
    const totalChange = last.overallScore - first.overallScore;
    const days = Math.round((new Date(last.date) - new Date(first.date)) / (1000 * 60 * 60 * 24));
    
    console.log();
    console.log(color('bold', 'Summary:'));
    console.log(`Total improvement: ${totalChange >= 0 ? '+' : ''}${totalChange} points`);
    console.log(`Assessments taken: ${results.history.length}`);
    console.log(`Time span: ${days} days`);
    
    if (days > 0) {
      const rate = (totalChange / days).toFixed(2);
      console.log(`Improvement rate: ${rate} points/day`);
    }
  }
  
  console.log();
}

function generateLearningPlan() {
  const config = loadConfig();
  const results = safeReadJSON(path.join(DATA_DIR, 'results.json'), { history: [] });
  
  if (results.history.length === 0) {
    console.error(color('red', 'No assessment results found'));
    console.log(color('cyan', 'Run: assessment start'));
    return;
  }
  
  const latest = results.history[results.history.length - 1];
  
  console.log(color('bold', '\n🎯 Generating Personalized Learning Plan\n'));
  console.log('='.repeat(60));
  console.log();
  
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
  
  const planPath = path.join(process.cwd(), 'learning-plan.json');
  safeWriteJSON(planPath, plan);
  
  console.log(color('green', '✅ Learning plan generated!\n'));
  console.log(color('cyan', 'Plan saved to: learning-plan.json\n'));
  console.log(color('yellow', 'To use this plan with learning-plan skill:'));
  console.log('1. Copy the plan to your learning directory');
  console.log('2. Rename to data/config.json');
  console.log('3. Run: node scripts/task-manager.js list\n');
}

// ==================== HELP & MAIN ====================

function showHelp() {
  console.log(color('bold', '\n🎯 Skill Assessment Tool - Enhanced\n'));
  console.log('='.repeat(60));
  console.log();
  console.log('Usage: assessment <command> [options]\n');
  console.log(color('bold', 'Core Commands:'));
  console.log();
  console.log(`  ${color('cyan', 'init')}                    Initialize a new assessment`);
  console.log(`  ${color('cyan', 'start')}                   Take the assessment`);
  console.log(`  ${color('cyan', 'results')}                 View latest results`);
  console.log(`  ${color('cyan', 'progress')}                Show progress over time`);
  console.log(`  ${color('cyan', 'retake')}                  Retake assessment (tracks improvement)`);
  console.log(`  ${color('cyan', 'compare')}                 Compare with baseline`);
  console.log();
  console.log(color('bold', 'Advanced Commands:'));
  console.log();
  console.log(`  ${color('cyan', 'generate-plan')}           Create learning plan from assessment`);
  console.log(`  ${color('cyan', 'correlation [path]')}      Correlate with learning plan`);
  console.log(`  ${color('cyan', 'peer-review')}             Start 360° peer assessment`);
  console.log(`  ${color('cyan', 'peer-reviews')}            View aggregated peer reviews`);
  console.log();
  console.log(color('bold', 'Data Management:'));
  console.log();
  console.log(`  ${color('cyan', 'validate')}                Validate configuration and data`);
  console.log(`  ${color('cyan', 'repair')}                  Repair data inconsistencies`);
  console.log(`  ${color('cyan', 'backup')}                  Create manual backup`);
  console.log(`  ${color('cyan', 'restore <backup-name>')}   Restore from backup`);
  console.log(`  ${color('cyan', 'list-backups')}            List available backups`);
  console.log();
  console.log(color('bold', 'Export:'));
  console.log();
  console.log(`  ${color('cyan', 'export [format] [path]')}  Export results (json/csv/md)`);
  console.log();
  console.log(color('bold', 'Examples:'));
  console.log();
  console.log('  # Create assessment');
  console.log('  assessment init');
  console.log();
  console.log('  # Start with adaptive testing');
  console.log('  assessment init  # Choose "test" type');
  console.log('  assessment start');
  console.log();
  console.log('  # Track progress');
  console.log('  assessment retake');
  console.log('  assessment compare');
  console.log();
  console.log('  # Export results');
  console.log('  assessment export csv');
  console.log();
}

function main() {
  const command = process.argv[2];
  const arg1 = process.argv[3];
  const arg2 = process.argv[4];
  
  try {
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
      case 'retake':
        retakeAssessment();
        break;
      case 'compare':
        compareAssessments();
        break;
      case 'correlation':
        correlateWithLearningPlan(arg1);
        break;
      case 'generate-plan':
      case 'plan':
        generateLearningPlan();
        break;
      case 'peer-review':
        startPeerReview();
        break;
      case 'peer-reviews':
        showPeerReviews();
        break;
      case 'validate':
        validateAndFix();
        break;
      case 'repair':
        repairData();
        break;
      case 'backup':
        createBackup();
        break;
      case 'restore':
        if (!arg1) {
          console.error(color('red', 'Usage: assessment restore <backup-name>'));
          process.exit(1);
        }
        restoreBackup(arg1);
        break;
      case 'list-backups':
        const backups = listBackups();
        console.log(color('bold', '\n💾 Available Backups:\n'));
        if (backups.length === 0) {
          console.log(color('gray', 'No backups found'));
        } else {
          backups.forEach(b => console.log(`  ${b.name}`));
        }
        console.log();
        break;
      case 'export':
        exportResults(arg1 || 'json', arg2);
        break;
      case 'help':
      case '--help':
      case '-h':
      default:
        showHelp();
    }
  } catch (error) {
    console.error(color('red', `\n❌ Error: ${error.message}\n`));
    if (error instanceof ValidationError) {
      console.log(color('cyan', 'Run `assessment validate` to check configuration'));
    }
    process.exit(1);
  }
}

main();
