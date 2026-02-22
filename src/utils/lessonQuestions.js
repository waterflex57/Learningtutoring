// Lesson-specific question generators

const mathLessonQuestions = {
  1: { // Introduction to Algebra
    generate: () => {
      const a = Math.floor(Math.random() * 10) + 1
      const b = Math.floor(Math.random() * 10) + 1
      const x = a + b
      const wrong1 = a - b
      const wrong2 = a * b
      const wrong3 = Math.abs(a - b) + 5
      const options = [x, wrong1, wrong2, wrong3].sort(() => Math.random() - 0.5)
      return {
        question: `If x = ${a} + ${b}, what is the value of x?`,
        options: options.map(opt => opt.toString()),
        correct: options.indexOf(x)
      }
    }
  },
  2: { // Solving Simple Equations
    generate: () => {
      const a = Math.floor(Math.random() * 10) + 1
      const b = Math.floor(Math.random() * 20) + 5
      const x = b - a
      const wrong1 = b + a
      const wrong2 = a
      const wrong3 = b
      const options = [x, wrong1, wrong2, wrong3].sort(() => Math.random() - 0.5)
      return {
        question: `Solve for x: x + ${a} = ${b}`,
        options: options.map(opt => opt.toString()),
        correct: options.indexOf(x)
      }
    }
  },
  3: { // Linear Equations
    generate: () => {
      const slope = Math.floor(Math.random() * 5) + 1
      const yInt = Math.floor(Math.random() * 10) - 5
      const options = [`y = ${slope}x + ${yInt}`, `y = ${slope}x`, `y = ${yInt}x + ${slope}`, `x = ${slope}y + ${yInt}`].sort(() => Math.random() - 0.5)
      return {
        question: `Which equation has a slope of ${slope} and y-intercept of ${yInt}?`,
        options: options,
        correct: options.indexOf(`y = ${slope}x + ${yInt}`)
      }
    }
  },
  12: { // Geometry Basics
    generate: () => {
      const length = Math.floor(Math.random() * 10) + 5
      const width = Math.floor(Math.random() * 10) + 5
      const area = length * width
      const perimeter = 2 * (length + width)
      const wrong1 = perimeter
      const wrong2 = length + width
      const wrong3 = area + 10
      const options = [area, wrong1, wrong2, wrong3].sort(() => Math.random() - 0.5)
      return {
        question: `What is the area of a rectangle with length ${length} and width ${width}?`,
        options: options.map(opt => opt.toString()),
        correct: options.indexOf(area)
      }
    }
  },
  13: { // Triangles
    generate: () => {
      const concepts = [
        { q: 'How many degrees are in the angles of a triangle?', a: '180°', wrong: ['90°', '360°', '270°'] },
        { q: 'What type of triangle has all sides equal?', a: 'Equilateral', wrong: ['Isosceles', 'Scalene', 'Right'] },
        { q: 'What type of triangle has one 90° angle?', a: 'Right triangle', wrong: ['Acute triangle', 'Obtuse triangle', 'Equilateral triangle'] }
      ]
      const item = concepts[Math.floor(Math.random() * concepts.length)]
      const options = [item.a, ...item.wrong].sort(() => Math.random() - 0.5)
      return {
        question: item.q,
        options: options,
        correct: options.indexOf(item.a)
      }
    }
  },
  6: { // Exponents and Powers
    generate: () => {
      const base = Math.floor(Math.random() * 5) + 2
      const exp = Math.floor(Math.random() * 4) + 2
      const answer = Math.pow(base, exp)
      const wrong1 = base * exp
      const wrong2 = base + exp
      const wrong3 = Math.pow(base, exp + 1)
      const options = [answer, wrong1, wrong2, wrong3].sort(() => Math.random() - 0.5)
      return {
        question: `What is ${base}^${exp}?`,
        options: options.map(opt => opt.toString()),
        correct: options.indexOf(answer)
      }
    }
  }
}

const readingLessonQuestions = {
  1: { // Main Idea and Details
    generate: () => {
      const concepts = [
        { q: 'What is the main idea of a text?', a: 'The central point or message', wrong: ['The first sentence', 'The title', 'The longest paragraph'] },
        { q: 'What are supporting details?', a: 'Information that explains the main idea', wrong: ['The title', 'The conclusion', 'Unrelated facts'] },
        { q: 'Where is the main idea usually found?', a: 'In the topic sentence or introduction', wrong: ['Only at the end', 'In the middle', 'Never stated directly'] }
      ]
      const item = concepts[Math.floor(Math.random() * concepts.length)]
      const options = [item.a, ...item.wrong].sort(() => Math.random() - 0.5)
      return {
        question: item.q,
        options: options,
        correct: options.indexOf(item.a)
      }
    }
  },
  2: { // Reading Comprehension
    generate: () => {
      const concepts = [
        { q: 'What does "comprehension" mean?', a: 'Understanding what you read', wrong: ['Reading quickly', 'Memorizing words', 'Writing summaries'] },
        { q: 'What should you do when you don\'t understand a passage?', a: 'Reread and look for context clues', wrong: ['Skip it', 'Guess', 'Only read the first sentence'] },
        { q: 'What helps you understand a text better?', a: 'Asking questions as you read', wrong: ['Reading only once', 'Ignoring difficult words', 'Skipping examples'] }
      ]
      const item = concepts[Math.floor(Math.random() * concepts.length)]
      const options = [item.a, ...item.wrong].sort(() => Math.random() - 0.5)
      return {
        question: item.q,
        options: options,
        correct: options.indexOf(item.a)
      }
    }
  },
  6: { // Vocabulary Building
    generate: () => {
      const concepts = [
        { q: 'What are context clues?', a: 'Hints around a word to understand its meaning', wrong: ['Dictionary definitions', 'Words that are difficult', 'Words in the title'] },
        { q: 'How can you figure out an unknown word?', a: 'Look at surrounding words and sentences', wrong: ['Skip it', 'Guess randomly', 'Only use a dictionary'] },
        { q: 'What are synonyms?', a: 'Words with similar meanings', wrong: ['Words with opposite meanings', 'Words that sound alike', 'Words with no meaning'] }
      ]
      const item = concepts[Math.floor(Math.random() * concepts.length)]
      const options = [item.a, ...item.wrong].sort(() => Math.random() - 0.5)
      return {
        question: item.q,
        options: options,
        correct: options.indexOf(item.a)
      }
    }
  },
  10: { // Literary Analysis
    generate: () => {
      const concepts = [
        { q: 'What is a theme in literature?', a: 'The underlying message or lesson', wrong: ['The setting', 'The main character', 'The plot summary'] },
        { q: 'What is characterization?', a: 'How the author describes characters', wrong: ['The plot', 'The setting', 'The title'] },
        { q: 'What is symbolism?', a: 'When objects represent abstract ideas', wrong: ['Descriptive language', 'Dialogue', 'Plot structure'] }
      ]
      const item = concepts[Math.floor(Math.random() * concepts.length)]
      const options = [item.a, ...item.wrong].sort(() => Math.random() - 0.5)
      return {
        question: item.q,
        options: options,
        correct: options.indexOf(item.a)
      }
    }
  }
}

const scienceLessonQuestions = {
  1: { // Introduction to Matter
    generate: () => {
      const concepts = [
        { q: 'What are the three states of matter?', a: 'Solid, Liquid, Gas', wrong: ['Hot, Cold, Warm', 'Light, Dark, Medium', 'Big, Small, Medium'] },
        { q: 'Which state of matter has a fixed volume and shape?', a: 'Solid', wrong: ['Liquid', 'Gas', 'Plasma'] },
        { q: 'What happens when matter changes state?', a: 'It gains or loses energy', wrong: ['It changes color', 'It becomes a different element', 'Nothing happens'] }
      ]
      const item = concepts[Math.floor(Math.random() * concepts.length)]
      const options = [item.a, ...item.wrong].sort(() => Math.random() - 0.5)
      return {
        question: item.q,
        options: options,
        correct: options.indexOf(item.a)
      }
    }
  },
  2: { // Atoms and Elements
    generate: () => {
      const concepts = [
        { q: 'What is the smallest unit of matter?', a: 'Atom', wrong: ['Molecule', 'Cell', 'Electron'] },
        { q: 'What is the center of an atom called?', a: 'Nucleus', wrong: ['Proton', 'Electron', 'Neutron'] },
        { q: 'What are atoms made of?', a: 'Protons, neutrons, and electrons', wrong: ['Only protons', 'Only electrons', 'Molecules'] }
      ]
      const item = concepts[Math.floor(Math.random() * concepts.length)]
      const options = [item.a, ...item.wrong].sort(() => Math.random() - 0.5)
      return {
        question: item.q,
        options: options,
        correct: options.indexOf(item.a)
      }
    }
  },
  5: { // Forces and Motion
    generate: () => {
      const concepts = [
        { q: 'What is Newton\'s First Law of Motion?', a: 'An object at rest stays at rest', wrong: ['F = ma', 'For every action there is an equal reaction', 'Energy cannot be created'] },
        { q: 'What force pulls objects toward Earth?', a: 'Gravity', wrong: ['Magnetism', 'Friction', 'Inertia'] },
        { q: 'What is inertia?', a: 'Resistance to change in motion', wrong: ['Speed', 'Force', 'Energy'] }
      ]
      const item = concepts[Math.floor(Math.random() * concepts.length)]
      const options = [item.a, ...item.wrong].sort(() => Math.random() - 0.5)
      return {
        question: item.q,
        options: options,
        correct: options.indexOf(item.a)
      }
    }
  },
  12: { // Cells and Biology
    generate: () => {
      const concepts = [
        { q: 'What process do plants use to make food?', a: 'Photosynthesis', wrong: ['Respiration', 'Digestion', 'Circulation'] },
        { q: 'What gas do plants release during photosynthesis?', a: 'Oxygen', wrong: ['Carbon dioxide', 'Nitrogen', 'Hydrogen'] },
        { q: 'What is the basic unit of life?', a: 'Cell', wrong: ['Atom', 'Molecule', 'Organ'] }
      ]
      const item = concepts[Math.floor(Math.random() * concepts.length)]
      const options = [item.a, ...item.wrong].sort(() => Math.random() - 0.5)
      return {
        question: item.q,
        options: options,
        correct: options.indexOf(item.a)
      }
    }
  }
}

// Generate a generic question based on lesson topic if no specific generator exists
function generateGenericQuestion(subject, lessonId, lessonTitle, topics) {
  // Ensure topics is always an array with at least one element
  const safeTopics = Array.isArray(topics) && topics.length > 0 ? topics : ['Key Concepts', 'Understanding', 'Application']
  const safeTitle = lessonTitle || `Lesson ${lessonId}`
  
  if (subject === 'math') {
    const a = Math.floor(Math.random() * 20) + 1
    const b = Math.floor(Math.random() * 20) + 1
    const answer = a + b
    const wrong1 = answer + Math.floor(Math.random() * 10) + 1
    const wrong2 = Math.max(1, answer - Math.floor(Math.random() * 10) - 1)
    const wrong3 = a * b
    const options = [answer, wrong1, wrong2, wrong3].sort(() => Math.random() - 0.5)
    const correctIndex = options.indexOf(answer)
    return {
      question: `Practice problem: What is ${a} + ${b}?`,
      options: options.map(opt => opt.toString()),
      correct: correctIndex >= 0 ? correctIndex : 0
    }
  } else if (subject === 'reading') {
    const concepts = [
      { q: `What is a key concept in ${safeTitle}?`, a: safeTopics[0], wrong: ['Memorization only', 'Speed reading', 'Skipping details'] },
      { q: `Which skill is important for ${safeTitle}?`, a: 'Critical thinking', wrong: ['Reading quickly only', 'Avoiding questions', 'Guessing answers'] },
      { q: `What should you focus on in ${safeTitle}?`, a: safeTopics[0], wrong: ['Only the title', 'Just the length', 'First sentence only'] }
    ]
    const item = concepts[Math.floor(Math.random() * concepts.length)]
    const options = [item.a, ...item.wrong].sort(() => Math.random() - 0.5)
    const correctIndex = options.indexOf(item.a)
    return {
      question: item.q,
      options: options,
      correct: correctIndex >= 0 ? correctIndex : 0
    }
  } else { // science
    const concepts = [
      { q: `What is important to understand about ${safeTitle}?`, a: 'The scientific principles', wrong: ['Only memorization', 'Just the names', 'Avoiding experiments'] },
      { q: `Which concept relates to ${safeTitle}?`, a: safeTopics[0], wrong: ['Random guessing', 'Avoiding questions', 'Ignoring evidence'] },
      { q: `What should you study in ${safeTitle}?`, a: safeTopics[0], wrong: ['Only definitions', 'Just dates', 'Avoiding examples'] }
    ]
    const item = concepts[Math.floor(Math.random() * concepts.length)]
    const options = [item.a, ...item.wrong].sort(() => Math.random() - 0.5)
    const correctIndex = options.indexOf(item.a)
    return {
      question: item.q,
      options: options,
      correct: correctIndex >= 0 ? correctIndex : 0
    }
  }
}

export function generateLessonQuestion(subject, lessonId, lessonTitle, topics) {
  let questionGenerator
  
  if (subject === 'math') {
    questionGenerator = mathLessonQuestions[lessonId]
  } else if (subject === 'reading') {
    questionGenerator = readingLessonQuestions[lessonId]
  } else if (subject === 'science') {
    questionGenerator = scienceLessonQuestions[lessonId]
  }
  
  if (questionGenerator && questionGenerator.generate) {
    return questionGenerator.generate()
  }
  
  // Fallback to generic question if no specific generator exists
  return generateGenericQuestion(subject, lessonId, lessonTitle, topics)
}

