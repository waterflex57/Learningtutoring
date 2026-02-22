// Utility to get completed lessons and their questions for games

import { generateLessonQuestion } from './lessonQuestions'

export function getCompletedLessons(username) {
  // Define path lengths for each subject
  const pathLengths = {
    math: 22,
    reading: 24,
    science: 24
  }
  
  const completedLessons = {
    math: [],
    reading: [],
    science: []
  }

  // Process each subject
  const subjectList = ['math', 'reading', 'science']
  
  for (const subject of subjectList) {
    try {
      const savedPractice = localStorage.getItem(`practice-${subject}`)
      
      if (!savedPractice) {
        continue
      }
      
      let practice
      try {
        practice = JSON.parse(savedPractice)
      } catch (parseError) {
        console.error(`[DEBUG] Error parsing practice data for ${subject}:`, parseError)
        continue
      }
      
      if (!practice || typeof practice !== 'object' || Array.isArray(practice)) {
        console.error(`[DEBUG] Invalid practice data for ${subject}:`, practice)
        continue
      }
      
      // Get the maximum lesson ID for this subject
      const maxLessonId = pathLengths[subject]
      
      // Check all keys in practice object
      const practiceKeys = Object.keys(practice)
      console.log(`[DEBUG] Processing ${practiceKeys.length} practice entries for ${subject}`)
      
      for (const key of practiceKeys) {
        try {
          const practiceCount = practice[key]
          
          // Skip if not a valid number
          if (typeof practiceCount !== 'number' || isNaN(practiceCount)) {
            continue
          }
          
          // Convert key to number (handles both string and number keys)
          let lessonId
          if (typeof key === 'string') {
            lessonId = parseInt(key, 10)
          } else {
            lessonId = Number(key)
          }
          
          // Validate lesson ID
          if (isNaN(lessonId) || lessonId < 1 || lessonId > maxLessonId) {
            console.log(`[DEBUG] Skipping invalid lesson ID ${key} (parsed as ${lessonId}) for ${subject}`)
            continue
          }
          
          // Check if completed (practiceCount >= 5)
          if (practiceCount >= 5) {
            if (!completedLessons[subject].includes(lessonId)) {
              completedLessons[subject].push(lessonId)
              console.log(`[DEBUG] Added lesson ${lessonId} to completed lessons for ${subject} (count: ${practiceCount})`)
            }
          }
        } catch (keyError) {
          console.error(`[DEBUG] Error processing key ${key} for ${subject}:`, keyError)
        }
      }
      
      // Also check numeric keys directly as fallback
      for (let lessonId = 1; lessonId <= maxLessonId; lessonId++) {
        try {
          const practiceCount = practice[lessonId] ?? practice[String(lessonId)] ?? 0
          if (typeof practiceCount === 'number' && practiceCount >= 5 && !completedLessons[subject].includes(lessonId)) {
            completedLessons[subject].push(lessonId)
            console.log(`[DEBUG] Added lesson ${lessonId} via fallback check for ${subject} (count: ${practiceCount})`)
          }
        } catch (lessonError) {
          console.error(`[DEBUG] Error checking lesson ${lessonId} for ${subject}:`, lessonError)
        }
      }
      
      // Remove duplicates and sort
      completedLessons[subject] = [...new Set(completedLessons[subject])].sort((a, b) => a - b)
      console.log(`[DEBUG] Final completed lessons for ${subject}:`, completedLessons[subject])
      
    } catch (subjectError) {
      console.error(`[DEBUG] Error processing subject ${subject}:`, subjectError)
    }
  }

  return completedLessons
}

export function getLessonQuestionsForGame(username, subject, numQuestions = 10) {
  const completedLessons = getCompletedLessons(username)
  const completedLessonIds = completedLessons[subject] || []
  
  console.log(`[DEBUG] Checking completed lessons for ${subject}:`, completedLessonIds)
  console.log(`[DEBUG] All completed lessons:`, completedLessons)
  
  if (completedLessonIds.length === 0) {
    // Debug: show what's actually in localStorage
    const practiceData = localStorage.getItem(`practice-${subject}`)
    if (practiceData) {
      try {
        const practice = JSON.parse(practiceData)
        console.log(`[DEBUG] Practice data found for ${subject}:`, practice)
        const allCounts = Object.entries(practice).map(([key, count]) => ({ lessonId: key, count, isNumber: !isNaN(key) }))
        console.log(`[DEBUG] All practice counts for ${subject}:`, allCounts)
        const completed = allCounts.filter(({ count }) => count >= 5)
        console.log(`[DEBUG] Lessons with count >= 5:`, completed)
      } catch (e) {
        console.error('[DEBUG] Error parsing practice data:', e)
      }
    } else {
      console.log(`[DEBUG] No practice data found for ${subject} in localStorage`)
    }
    return []
  }

  const questions = []
  const lessonTitles = {
    math: {
      1: 'Introduction to Algebra', 2: 'Solving Simple Equations', 3: 'Linear Equations',
      4: 'Systems of Equations', 5: 'Inequalities', 6: 'Exponents and Powers',
      7: 'Polynomials', 8: 'Quadratic Functions', 9: 'Quadratic Equations',
      10: 'Rational Expressions', 11: 'Radicals and Roots', 12: 'Geometry Basics',
      13: 'Triangles and Congruence', 14: 'Circles and Pi', 15: 'Volume and Surface Area',
      16: 'Coordinate Geometry', 17: 'Transformations', 18: 'Trigonometry',
      19: 'Trigonometric Functions', 20: 'Statistics and Probability',
      21: 'Functions', 22: 'Logarithms'
    },
    reading: {
      1: 'Reading Comprehension', 2: 'Active Reading Strategies', 3: 'Finding Main Ideas',
      4: 'Supporting Details', 5: 'Making Inferences', 6: 'Vocabulary Building',
      7: 'Using a Dictionary', 8: 'Synonyms and Antonyms', 9: "Author's Purpose",
      10: 'Sequence and Order', 11: 'Cause and Effect', 12: 'Compare and Contrast',
      13: 'Character Analysis', 14: 'Setting and Mood', 15: 'Plot Structure',
      16: 'Theme and Symbolism', 17: 'Literary Devices', 18: 'Foreshadowing',
      19: 'Primary and Secondary Sources', 20: 'Fact vs. Opinion',
      21: 'Thesis Statements', 22: 'Transitions', 23: 'Evaluating Sources',
      24: 'Persuasive Techniques'
    },
     science: {
      1: 'Scientific Method', 2: 'Hypothesis and Experiments', 3: 'Variables and Controls',
      4: 'Atoms and Elements', 5: 'Periodic Table', 6: 'Chemical Bonds',
      7: 'Photosynthesis', 8: 'Cellular Respiration', 9: 'Chemical Reactions',
      10: 'Balancing Equations', 11: 'Energy Forms', 12: 'Waves',
      13: 'Motion and Forces', 14: "Newton's Laws", 15: 'Gravity',
      16: 'Mass vs. Weight', 17: 'States of Matter', 18: 'Acids and Bases',
      19: 'Energy and Waves', 20: 'Thermodynamics', 21: 'Earth Science',
      22: 'Weather and Climate', 23: 'Astronomy', 24: 'Environmental Science'
    }
  }

  const topicsMap = {
    math: {
      1: ['Variables', 'Expressions', 'Equations'],
      2: ['One-Step Equations', 'Two-Step Equations'],
      3: ['Slope', 'Intercepts', 'Graphing'],
      4: ['Systems', 'Substitution', 'Elimination'],
      5: ['Inequalities', 'Solving', 'Graphing'],
      6: ['Exponents', 'Powers', 'Rules'],
      7: ['Polynomials', 'Operations', 'Factoring'],
      8: ['Quadratic Functions', 'Parabolas', 'Vertex'],
      9: ['Quadratic Equations', 'Factoring', 'Formula'],
      10: ['Rational Expressions', 'Simplifying', 'Operations'],
      11: ['Radicals', 'Roots', 'Simplifying'],
      12: ['Geometry', 'Shapes', 'Area'],
      13: ['Triangles', 'Congruence', 'Similarity'],
      14: ['Circles', 'Pi', 'Circumference'],
      15: ['Volume', 'Surface Area', '3D Shapes'],
      16: ['Coordinate Geometry', 'Distance', 'Midpoint'],
      17: ['Transformations', 'Translation', 'Rotation'],
      18: ['Trigonometry', 'Sine', 'Cosine'],
      19: ['Trig Functions', 'Graphing', 'Unit Circle'],
      20: ['Statistics', 'Probability', 'Data'],
      21: ['Functions', 'Domain', 'Range'],
      22: ['Logarithms', 'Log Rules', 'Applications']
    },
    reading: {
      1: ['Main Ideas', 'Supporting Details', 'Inference'],
      2: ['Previewing', 'Questioning', 'Summarizing'],
      3: ['Finding Main Ideas', 'Topic Sentences', 'Themes'],
      4: ['Supporting Details', 'Evidence', 'Examples'],
      5: ['Making Inferences', 'Conclusions', 'Analysis'],
      6: ['Vocabulary', 'Context Clues', 'Word Meaning'],
      7: ['Dictionary Use', 'Definitions', 'Pronunciation'],
      8: ['Synonyms', 'Antonyms', 'Word Relationships'],
      9: ['Author Purpose', 'Intent', 'Persuasion'],
      10: ['Sequence', 'Order', 'Chronology'],
      11: ['Cause and Effect', 'Relationships', 'Consequences'],
      12: ['Compare and Contrast', 'Similarities', 'Differences'],
      13: ['Character Analysis', 'Traits', 'Development'],
      14: ['Setting', 'Mood', 'Atmosphere'],
      15: ['Plot Structure', 'Events', 'Resolution'],
      16: ['Theme', 'Symbolism', 'Meaning'],
      17: ['Literary Devices', 'Techniques', 'Style'],
      18: ['Foreshadowing', 'Predictions', 'Clues'],
      19: ['Primary Sources', 'Secondary Sources', 'Research'],
      20: ['Fact vs Opinion', 'Evidence', 'Bias'],
      21: ['Thesis Statements', 'Main Arguments', 'Claims'],
      22: ['Transitions', 'Connections', 'Flow'],
      23: ['Evaluating Sources', 'Credibility', 'Reliability'],
      24: ['Persuasive Techniques', 'Appeals', 'Arguments']
    },
    science: {
      1: ['Scientific Method', 'Observation', 'Hypothesis'],
      2: ['Experiments', 'Variables', 'Controls'],
      3: ['Variables', 'Controls', 'Constants'],
      4: ['Atoms', 'Elements', 'Structure'],
      5: ['Periodic Table', 'Elements', 'Properties'],
      6: ['Chemical Bonds', 'Molecules', 'Compounds'],
      7: ['Photosynthesis', 'Plants', 'Energy'],
      8: ['Cellular Respiration', 'Energy', 'ATP'],
      9: ['Chemical Reactions', 'Equations', 'Balancing'],
      10: ['Balancing Equations', 'Conservation', 'Matter'],
      11: ['Energy Forms', 'Transformation', 'Conservation'],
      12: ['Waves', 'Properties', 'Types'],
      13: ['Motion', 'Forces', 'Newton'],
      14: ['Newtons Laws', 'Motion', 'Forces'],
      15: ['Gravity', 'Mass', 'Weight'],
      16: ['Mass', 'Weight', 'Gravity'],
      17: ['States of Matter', 'Solids', 'Liquids'],
      18: ['Acids', 'Bases', 'pH'],
      19: ['Energy', 'Waves', 'Electromagnetic'],
      20: ['Thermodynamics', 'Heat', 'Temperature'],
      21: ['Earth Science', 'Geology', 'Rocks'],
      22: ['Weather', 'Climate', 'Atmosphere'],
      23: ['Astronomy', 'Space', 'Solar System'],
      24: ['Ecosystems', 'Environment', 'Conservation']
    }
  }

  // Generate questions from completed lessons
  let attempts = 0
  const maxAttempts = numQuestions * 3 // Try up to 3x to get enough questions
  
  // Safety check - ensure completedLessonIds is valid
  if (!Array.isArray(completedLessonIds) || completedLessonIds.length === 0) {
    console.error(`[DEBUG] Invalid completedLessonIds for ${subject}:`, completedLessonIds)
    return []
  }

  while (questions.length < numQuestions && attempts < maxAttempts) {
    attempts++
    
    // Safety check - ensure we have valid lesson IDs
    if (!completedLessonIds || completedLessonIds.length === 0) {
      console.error(`[DEBUG] No valid lesson IDs available for ${subject}`)
      break
    }
    
    const randomIndex = Math.floor(Math.random() * completedLessonIds.length)
    const randomLessonId = completedLessonIds[randomIndex]
    
    // Validate lesson ID
    if (randomLessonId === undefined || randomLessonId === null || isNaN(randomLessonId)) {
      console.error(`[DEBUG] Invalid lesson ID selected: ${randomLessonId}`)
      continue
    }
    
    const lessonTitle = lessonTitles[subject]?.[randomLessonId] || `Lesson ${randomLessonId}`
    const lessonTopics = topicsMap[subject]?.[randomLessonId] || ['Key Concepts', 'Understanding', 'Application']
    
    try {
      const question = generateLessonQuestion(subject, randomLessonId, lessonTitle, lessonTopics)
      if (question && question.question && question.options && Array.isArray(question.options) && question.options.length > 0) {
        // Validate the question has all required fields
        if (typeof question.correct === 'number' && question.correct >= 0 && question.correct < question.options.length) {
          questions.push({
            ...question,
            lessonId: randomLessonId,
            lessonTitle
          })
        } else {
          console.error(`[DEBUG] Invalid question generated for lesson ${randomLessonId}:`, question)
          // Use fallback
          questions.push({
            question: `Review question about ${lessonTitle}: What is a key concept in this lesson?`,
            options: ['Understanding the main ideas', 'Memorizing facts only', 'Skipping practice', 'Avoiding questions'],
            correct: 0,
            lessonId: randomLessonId,
            lessonTitle
          })
        }
      } else {
        console.error(`[DEBUG] Failed to generate question for lesson ${randomLessonId}. Got:`, question)
        // Use fallback
        questions.push({
          question: `Review question about ${lessonTitle}: What is a key concept in this lesson?`,
          options: ['Understanding the main ideas', 'Memorizing facts only', 'Skipping practice', 'Avoiding questions'],
          correct: 0,
          lessonId: randomLessonId,
          lessonTitle
        })
      }
    } catch (error) {
      console.error(`[DEBUG] Error generating question for lesson ${randomLessonId}:`, error)
      // Try to generate a basic fallback question
      try {
        const fallbackQuestion = {
          question: `Review question about ${lessonTitle}: What is a key concept in this lesson?`,
          options: ['Understanding the main ideas', 'Memorizing facts only', 'Skipping practice', 'Avoiding questions'],
          correct: 0,
          lessonId: randomLessonId,
          lessonTitle
        }
        questions.push(fallbackQuestion)
      } catch (fallbackError) {
        console.error('[DEBUG] Even fallback question generation failed:', fallbackError)
      }
    }
  }

  console.log(`[DEBUG] Generated ${questions.length} questions out of ${numQuestions} requested`)
  
  return questions
}

