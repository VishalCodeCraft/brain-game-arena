const fs = require('fs');
const path = require('path');

const grades = [1, 2, 3, 4, 5, 6, 7, 8];

const dataDir = path.join(__dirname, '..', 'public', 'data');
const questionsDir = path.join(dataDir, 'questions');

// Ensure directories exist
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(questionsDir)) fs.mkdirSync(questionsDir, { recursive: true });

// Games Definition per grade
const allGames = {
  "memory-match": { id: "memory-match", title: "Memory Match", description: "Match the pairs!", icon: "brain", color: "from-primary to-accent", xpReward: 100 },
  "alphabet-hunt": { id: "alphabet-hunt", title: "Alphabet Hunt", description: "Find the missing letter.", icon: "puzzle", color: "from-chart-1 to-chart-2", xpReward: 100 },
  "number-catch": { id: "number-catch", title: "Number Catch", description: "Catch the falling numbers.", icon: "calculator", color: "from-chart-3 to-chart-4", xpReward: 100 },
  "math-speed": { id: "math-speed", title: "Math Speed Challenge", description: "Solve quick math problems.", icon: "calculator", color: "from-chart-1 to-chart-2", xpReward: 150 },
  "pattern-recognition": { id: "pattern-recognition", title: "Pattern Recognition", description: "Find the missing piece.", icon: "puzzle", color: "from-chart-4 to-chart-5", xpReward: 120 }
};

const getSubjectsForGrade = (grade) => {
  if (grade === 1) {
    return [
      { id: "numbers", name: "Numbers 1-100", icon: "calculator", color: "from-chart-1 to-chart-2" },
      { id: "alphabets", name: "English Alphabets", icon: "book", color: "from-chart-3 to-chart-4" },
      { id: "hindi", name: "Hindi Varnamala", icon: "book", color: "from-chart-5 to-primary" }
    ];
  } else if (grade === 2 || grade === 3) {
    return [
      { id: "math", name: "Basic Math", icon: "calculator", color: "from-chart-1 to-chart-2" },
      { id: "english", name: "Grammar & Words", icon: "book", color: "from-chart-3 to-chart-4" },
      { id: "logic", name: "Simple Puzzles", icon: "puzzle", color: "from-chart-5 to-primary" }
    ];
  } else {
    return [
      { id: "math", name: "Mathematics", icon: "calculator", color: "from-chart-1 to-chart-2" },
      { id: "science", name: "Science", icon: "microscope", color: "from-chart-3 to-chart-4" },
      { id: "logic", name: "Logical Reasoning", icon: "puzzle", color: "from-chart-5 to-primary" }
    ];
  }
};

const getGamesForGrade = (grade) => {
  if (grade === 1) return [allGames["memory-match"], allGames["alphabet-hunt"], allGames["number-catch"]];
  return [allGames["memory-match"], allGames["math-speed"], allGames["pattern-recognition"]];
};

// Generate specific questions
function generateGrade1Questions(subject, count) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    if (subject === 'numbers') {
      const a = Math.floor(Math.random() * 20) + 1;
      let options = [a + 1, a + 2, a, a - 1].sort(() => Math.random() - 0.5);
      questions.push({
        id: `g1-num-${i}`,
        question: `What comes after ${a - 1}?`,
        options: options.map(String),
        correctAnswer: String(a),
        explanation: `${a} comes after ${a - 1}.`
      });
    } else if (subject === 'alphabets') {
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const idx = Math.floor(Math.random() * (chars.length - 1));
      let options = [chars[idx + 1], chars[idx + 2] || 'A', chars[idx], chars[idx - 1] || 'Z'].sort(() => Math.random() - 0.5);
      questions.push({
        id: `g1-alpha-${i}`,
        question: `What letter comes after ${chars[idx]}?`,
        options: options,
        correctAnswer: chars[idx + 1],
        explanation: `${chars[idx + 1]} comes after ${chars[idx]} in the alphabet.`
      });
    } else if (subject === 'hindi') {
      const hindiChars = ["अ", "आ", "इ", "ई", "उ", "ऊ", "ऋ", "ए", "ऐ", "ओ", "औ", "अं", "अः", "क", "ख", "ग", "घ", "ङ", "च", "छ", "ज", "झ", "ञ", "ट", "ठ", "ड", "ढ", "ण", "त", "थ", "द", "ध", "न", "प", "फ", "ब", "भ", "म", "य", "र", "ल", "व", "श", "ष", "स", "ह", "क्ष", "त्र", "ज्ञ"];
      const idx = Math.floor(Math.random() * (hindiChars.length - 1));
      let options = [hindiChars[idx + 1], hindiChars[idx + 2] || 'अ', hindiChars[idx], hindiChars[idx - 1] || 'क'].sort(() => Math.random() - 0.5);
      questions.push({
        id: `g1-hindi-${i}`,
        question: `What comes after ${hindiChars[idx]}?`,
        options: options,
        correctAnswer: hindiChars[idx + 1],
        explanation: `${hindiChars[idx + 1]} follows ${hindiChars[idx]}.`
      });
    }
  }
  return questions;
}

function generateMathQuestions(grade, count) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    const isAddition = Math.random() > 0.5;
    // Simplify for grade 2 and 3
    const maxNum = (grade === 2 || grade === 3) ? 15 : grade * 10;
    const a = Math.floor(Math.random() * maxNum) + 1;
    const b = Math.floor(Math.random() * maxNum) + 1;
    const answer = isAddition ? a + b : Math.abs(a - b);
    const op = isAddition ? '+' : '-';
    let options = [answer, answer + 1, Math.max(0, answer - 1), answer + 2].sort(() => Math.random() - 0.5);
    questions.push({
      id: `math-g${grade}-${i}`,
      question: `What is ${isAddition || a >= b ? a : b} ${op} ${isAddition || a >= b ? b : a}?`,
      options: options.map(String),
      correctAnswer: String(answer),
      explanation: `The answer is ${answer}.`
    });
  }
  return questions;
}

function generateEnglishQuestions(grade, count) {
  const questions = [];
  const words = [
    { w: "Cat", c: "A small furry pet that purrs." },
    { w: "Dog", c: "Man's best friend that barks." },
    { w: "Sun", c: "The bright yellow star in the sky." },
    { w: "Run", c: "To move very fast on your feet." },
    { w: "Jump", c: "To leap into the air." },
    { w: "Apple", c: "A red or green crunchy fruit." },
    { w: "Book", c: "Pages with words and stories to read." },
    { w: "Tree", c: "A tall plant with a trunk and leaves." },
    { w: "Car", c: "A vehicle with four wheels you drive." },
    { w: "House", c: "A building where people live." },
    { w: "Bird", c: "An animal with wings that flies." },
    { w: "Fish", c: "An animal that swims underwater." },
    { w: "Happy", c: "Feeling joy and smiling." },
    { w: "Sad", c: "Feeling down or crying." },
    { w: "Fast", c: "Moving very quickly." },
    { w: "Slow", c: "Moving very carefully and not fast." },
    { w: "Big", c: "Large in size." },
    { w: "Small", c: "Tiny or little in size." },
    { w: "Hot", c: "Having a high temperature, like fire." },
    { w: "Cold", c: "Having a low temperature, like ice." },
    { w: "Eat", c: "To put food in your mouth and swallow." },
    { w: "Drink", c: "To swallow water or juice." },
    { w: "Sleep", c: "To rest with your eyes closed at night." },
    { w: "Play", c: "To have fun with toys or games." },
    { w: "Read", c: "To look at words and understand them." },
    { w: "Write", c: "To make words with a pencil or pen." },
    { w: "Sing", c: "To make musical sounds with your voice." },
    { w: "Dance", c: "To move your body to music." },
    { w: "Friend", c: "Someone you like and play with." },
    { w: "Family", c: "People related to you, like parents." }
  ];
  for (let i = 0; i < count; i++) {
    const wordObj = words[i % words.length];
    const distractors = words.filter(w => w.w !== wordObj.w).sort(() => Math.random() - 0.5).slice(0, 3).map(w => w.w);
    let options = [wordObj.w, ...distractors].sort(() => Math.random() - 0.5);
    questions.push({
      id: `eng-g${grade}-${i}`,
      question: `Which word means: "${wordObj.c}"?`,
      options: options,
      correctAnswer: wordObj.w,
      explanation: `${wordObj.w} means ${wordObj.c}`
    });
  }
  return questions;
}

function generateScienceQuestions(grade, count) {
  const questions = [];
  const topics = [
    { q: 'Which planet is closest to the Sun?', a: 'Mercury', wrong: ['Venus', 'Earth', 'Mars'] },
    { q: 'What do plants need to grow?', a: 'Sunlight and Water', wrong: ['Soda', 'Darkness', 'Fire'] },
    { q: 'What is H2O?', a: 'Water', wrong: ['Oxygen', 'Helium', 'Gold'] },
    { q: 'What part of the plant absorbs water?', a: 'Roots', wrong: ['Leaves', 'Stem', 'Flower'] },
    { q: 'Which animal is a mammal?', a: 'Dog', wrong: ['Shark', 'Snake', 'Parrot'] },
    { q: 'What is the largest planet in our solar system?', a: 'Jupiter', wrong: ['Saturn', 'Earth', 'Mars'] },
    { q: 'What gives plants their green color?', a: 'Chlorophyll', wrong: ['Oxygen', 'Water', 'Soil'] },
    { q: 'Which of these is a source of light?', a: 'Sun', wrong: ['Moon', 'Mirror', 'Glass'] },
    { q: 'What do bees collect from flowers?', a: 'Nectar', wrong: ['Water', 'Leaves', 'Roots'] },
    { q: 'How many legs does an insect have?', a: '6', wrong: ['4', '8', '10'] },
    { q: 'What force keeps us on the ground?', a: 'Gravity', wrong: ['Magnetism', 'Friction', 'Magic'] },
    { q: 'What do caterpillars turn into?', a: 'Butterflies', wrong: ['Bees', 'Worms', 'Spiders'] },
    { q: 'Which of these is a liquid?', a: 'Milk', wrong: ['Ice', 'Rock', 'Wood'] },
    { q: 'What organ pumps blood in our body?', a: 'Heart', wrong: ['Brain', 'Lungs', 'Stomach'] },
    { q: 'What do we breathe in to survive?', a: 'Oxygen', wrong: ['Carbon Dioxide', 'Helium', 'Nitrogen'] },
    { q: 'What freezes into ice?', a: 'Water', wrong: ['Juice', 'Milk', 'Oil'] },
    { q: 'What type of animal is a frog?', a: 'Amphibian', wrong: ['Reptile', 'Bird', 'Mammal'] },
    { q: 'Which planet is known as the Red Planet?', a: 'Mars', wrong: ['Jupiter', 'Venus', 'Saturn'] },
    { q: 'What is the boiling point of water?', a: '100°C', wrong: ['50°C', '0°C', '200°C'] },
    { q: 'What covers most of the Earth?', a: 'Water', wrong: ['Land', 'Sand', 'Ice'] },
    { q: 'What part of the body is used for seeing?', a: 'Eyes', wrong: ['Ears', 'Nose', 'Mouth'] },
    { q: 'What do birds use to fly?', a: 'Wings', wrong: ['Legs', 'Fins', 'Tails'] },
    { q: 'Which of these melts in the sun?', a: 'Ice Cream', wrong: ['Rock', 'Metal', 'Wood'] },
    { q: 'What is the center of our solar system?', a: 'Sun', wrong: ['Earth', 'Moon', 'Jupiter'] },
    { q: 'What helps a fish breathe underwater?', a: 'Gills', wrong: ['Lungs', 'Fins', 'Scales'] },
    { q: 'What comes after a rainstorm?', a: 'Rainbow', wrong: ['Snow', 'Tornado', 'Earthquake'] },
    { q: 'What pushes and pulls iron objects?', a: 'Magnet', wrong: ['Battery', 'String', 'Tape'] },
    { q: 'Which of these is a healthy snack?', a: 'Apple', wrong: ['Candy', 'Chips', 'Soda'] },
    { q: 'What do you use to measure temperature?', a: 'Thermometer', wrong: ['Ruler', 'Scale', 'Clock'] },
    { q: 'What protects our brain?', a: 'Skull', wrong: ['Skin', 'Hair', 'Muscles'] }
  ];
  for (let i = 0; i < count; i++) {
    const template = topics[i % topics.length];
    const options = [template.a, ...template.wrong].sort(() => Math.random() - 0.5);
    questions.push({
      id: `sci-g${grade}-${i}`,
      question: `(Level ${grade}) ${template.q}`,
      options: options,
      correctAnswer: template.a,
      explanation: `${template.a} is the correct answer.`
    });
  }
  return questions;
}

function generateLogicQuestions(grade, count) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    const seqStart = Math.floor(Math.random() * 5) + 1;
    const step = Math.floor(Math.random() * 3) + 1;
    const ans = seqStart + step * 3;
    let options = [ans, ans + step, ans - step, ans + 1].sort(() => Math.random() - 0.5);
    questions.push({
      id: `log-g${grade}-${i}`,
      question: `Find next: ${seqStart}, ${seqStart + step}, ${seqStart + step * 2}, ?`,
      options: options.map(String),
      correctAnswer: String(ans),
      explanation: `Increases by ${step}.`
    });
  }
  return questions;
}

grades.forEach(grade => {
  const subjects = getSubjectsForGrade(grade);
  fs.writeFileSync(path.join(dataDir, `subjects-g${grade}.json`), JSON.stringify(subjects, null, 2));
  
  const games = getGamesForGrade(grade);
  fs.writeFileSync(path.join(dataDir, `games-g${grade}.json`), JSON.stringify(games, null, 2));

  subjects.forEach(subject => {
    let qs = [];
    if (grade === 1) {
      qs = generateGrade1Questions(subject.id, 200);
    } else {
      if (subject.id.includes('math')) qs = generateMathQuestions(grade, 200);
      else if (subject.id.includes('english')) qs = generateEnglishQuestions(grade, 200);
      else if (subject.id.includes('science')) qs = generateScienceQuestions(grade, 200);
      else qs = generateLogicQuestions(grade, 200);
    }
    fs.writeFileSync(path.join(questionsDir, `${subject.id}-g${grade}.json`), JSON.stringify(qs, null, 2));
  });
  console.log(`Generated data for Grade ${grade}`);
});

console.log("All dynamic grade data generated successfully.");
