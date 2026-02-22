// Random quiz generator for each subject

const mathQuestions = [
  {
    generate: () => {
      const a = Math.floor(Math.random() * 20) + 1
      const b = Math.floor(Math.random() * 20) + 1
      const answer = a + b
      const wrong1 = answer + Math.floor(Math.random() * 10) + 1
      const wrong2 = answer - Math.floor(Math.random() * 10) - 1
      const wrong3 = a + b + Math.floor(Math.random() * 5) + 5
      const options = [answer, wrong1, wrong2, wrong3].sort(() => Math.random() - 0.5)
      return {
        question: `What is ${a} + ${b}?`,
        options: options.map(opt => opt.toString()),
        correct: options.indexOf(answer)
      }
    }
  },
  {
    generate: () => {
      const a = Math.floor(Math.random() * 20) + 1
      const b = Math.floor(Math.random() * a) + 1
      const answer = a - b
      const wrong1 = a + b
      const wrong2 = answer + Math.floor(Math.random() * 10) + 1
      const wrong3 = Math.abs(answer - Math.floor(Math.random() * 10) - 1)
      const options = [answer, wrong1, wrong2, wrong3].sort(() => Math.random() - 0.5)
      return {
        question: `What is ${a} - ${b}?`,
        options: options.map(opt => opt.toString()),
        correct: options.indexOf(answer)
      }
    }
  },
  {
    generate: () => {
      const a = Math.floor(Math.random() * 12) + 1
      const b = Math.floor(Math.random() * 12) + 1
      const answer = a * b
      const wrong1 = a + b
      const wrong2 = answer + Math.floor(Math.random() * 20) + 1
      const wrong3 = (a + 1) * (b + 1)
      const options = [answer, wrong1, wrong2, wrong3].sort(() => Math.random() - 0.5)
      return {
        question: `What is ${a} × ${b}?`,
        options: options.map(opt => opt.toString()),
        correct: options.indexOf(answer)
      }
    }
  },
  {
    generate: () => {
      const b = Math.floor(Math.random() * 10) + 2
      const answer = Math.floor(Math.random() * 10) + 1
      const a = b * answer
      const wrong1 = answer + 1
      const wrong2 = answer - 1 || answer + 2
      const wrong3 = answer + Math.floor(Math.random() * 3) + 2
      const options = [answer, wrong1, wrong2, wrong3].sort(() => Math.random() - 0.5)
      return {
        question: `What is ${a} ÷ ${b}?`,
        options: options.map(opt => opt.toString()),
        correct: options.indexOf(answer)
      }
    }
  },
  {
    generate: () => {
      const num = Math.floor(Math.random() * 20) + 1
      const answer = num * num
      const wrong1 = num * (num + 1)
      const wrong2 = num * 2
      const wrong3 = (num + 1) * (num + 1)
      const options = [answer, wrong1, wrong2, wrong3].sort(() => Math.random() - 0.5)
      return {
        question: `What is ${num}²?`,
        options: options.map(opt => opt.toString()),
        correct: options.indexOf(answer)
      }
    }
  },
  {
    generate: () => {
      const a = Math.floor(Math.random() * 10) + 1
      const b = Math.floor(Math.random() * 10) + 1
      const answer = a + b
      const wrong1 = a - b
      const wrong2 = a * b
      const wrong3 = Math.abs(a - b) + 5
      const options = [answer, wrong1, wrong2, wrong3].sort(() => Math.random() - 0.5)
      return {
        question: `If x = ${a} and y = ${b}, what is x + y?`,
        options: options.map(opt => opt.toString()),
        correct: options.indexOf(answer)
      }
    }
  },
  {
    generate: () => {
      const length = Math.floor(Math.random() * 10) + 5
      const width = Math.floor(Math.random() * 10) + 5
      const answer = length * width
      const wrong1 = length + width
      const wrong2 = 2 * (length + width)
      const wrong3 = length * width + Math.floor(Math.random() * 10)
      const options = [answer, wrong1, wrong2, wrong3].sort(() => Math.random() - 0.5)
      return {
        question: `What is the area of a rectangle with length ${length} and width ${width}?`,
        options: options.map(opt => opt.toString()),
        correct: options.indexOf(answer)
      }
    }
  },
  {
    generate: () => {
      const percent = Math.floor(Math.random() * 50) + 10
      const num = Math.floor(Math.random() * 200) + 100
      const answer = Math.round((percent / 100) * num)
      const wrong1 = percent + num
      const wrong2 = Math.round((percent / 100) * num) + Math.floor(Math.random() * 20)
      const wrong3 = Math.round((percent / 100) * num) - Math.floor(Math.random() * 20) || answer + 5
      const options = [answer, wrong1, wrong2, wrong3].sort(() => Math.random() - 0.5)
      return {
        question: `What is ${percent}% of ${num}?`,
        options: options.map(opt => opt.toString()),
        correct: options.indexOf(answer)
      }
    }
  }
]

const readingQuestions = [
  {
    generate: () => {
      const concepts = [
        { q: 'What is the main purpose of a thesis statement?', a: 'To introduce the main argument', wrong: ['To summarize the entire essay', 'To provide examples', 'To conclude the essay'] },
        { q: 'What does "inference" mean in reading?', a: 'Drawing conclusions from clues', wrong: ['Finding the main idea', 'Defining vocabulary words', 'Reading quickly'] },
        { q: 'What is the difference between "affect" and "effect"?', a: 'Affect is a verb, effect is a noun', wrong: ['They mean the same thing', 'Effect is a verb, affect is a noun', 'They are never used differently'] },
        { q: 'What is a theme in literature?', a: 'The underlying message or lesson', wrong: ['The setting of the story', 'The main character', 'The plot summary'] },
        { q: 'What does "context clues" refer to?', a: 'Hints around a word to understand its meaning', wrong: ['Words that are difficult', 'The dictionary definition', 'The title of the text'] },
        { q: 'What is the purpose of a topic sentence?', a: 'To state the main idea of a paragraph', wrong: ['To conclude the paragraph', 'To provide examples', 'To ask a question'] },
        { q: 'What is the difference between "its" and "it\'s"?', a: 'Its is possessive, it\'s is a contraction', wrong: ['They mean the same thing', 'It\'s is possessive, its is a contraction', 'Both are contractions'] },
        { q: 'What is symbolism in literature?', a: 'When objects represent abstract ideas', wrong: ['Descriptive language', 'Dialogue between characters', 'The plot structure'] }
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
]

const scienceQuestions = [
  {
    generate: () => {
      const concepts = [
        { q: 'What is the smallest unit of matter?', a: 'Atom', wrong: ['Molecule', 'Cell', 'Electron'] },
        { q: 'What process do plants use to make food?', a: 'Photosynthesis', wrong: ['Respiration', 'Digestion', 'Circulation'] },
        { q: 'What is Newton\'s First Law of Motion?', a: 'An object at rest stays at rest', wrong: ['F = ma', 'For every action there is an equal reaction', 'Energy cannot be created or destroyed'] },
        { q: 'What is the chemical symbol for water?', a: 'H₂O', wrong: ['CO₂', 'O₂', 'NaCl'] },
        { q: 'What are the three states of matter?', a: 'Solid, Liquid, Gas', wrong: ['Hot, Cold, Warm', 'Light, Dark, Medium', 'Big, Small, Medium'] },
        { q: 'What is the force that pulls objects toward Earth?', a: 'Gravity', wrong: ['Magnetism', 'Friction', 'Inertia'] },
        { q: 'What gas do plants release during photosynthesis?', a: 'Oxygen', wrong: ['Carbon dioxide', 'Nitrogen', 'Hydrogen'] },
        { q: 'What is the center of an atom called?', a: 'Nucleus', wrong: ['Proton', 'Electron', 'Neutron'] },
        { q: 'What is the speed of light?', a: '300,000 km/s', wrong: ['150,000 km/s', '450,000 km/s', '100,000 km/s'] },
        { q: 'What planet is closest to the Sun?', a: 'Mercury', wrong: ['Venus', 'Earth', 'Mars'] }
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
]

export function generateQuiz(subject, numQuestions = 5) {
  let questionPool = []
  
  if (subject === 'math') {
    questionPool = mathQuestions
  } else if (subject === 'reading') {
    questionPool = readingQuestions
  } else if (subject === 'science') {
    questionPool = scienceQuestions
  }
  
  const questions = []
  for (let i = 0; i < numQuestions; i++) {
    const generator = questionPool[Math.floor(Math.random() * questionPool.length)]
    questions.push(generator.generate())
  }
  
  return questions
}
