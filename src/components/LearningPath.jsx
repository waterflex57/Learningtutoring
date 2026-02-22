import { useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import LessonPractice from './LessonPractice'
import { getLessonHint } from '../utils/lessonHints'
import './LearningPath.css'

function LearningPath({ theme, toggleTheme, setSubject }) {
  const navigate = useNavigate()
  const { subjectName } = useParams()
  const [progress, setProgress] = useState({})
  const [practiceProgress, setPracticeProgress] = useState({})
  const [selectedLesson, setSelectedLesson] = useState(null)
  const [showPractice, setShowPractice] = useState(false)
  const [showHint, setShowHint] = useState(false)

  useEffect(() => {
    setSubject(subjectName)
    // Load progress from localStorage
    const savedProgress = localStorage.getItem(`progress-${subjectName}`)
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress))
    }
    // Load practice progress
    const savedPractice = localStorage.getItem(`practice-${subjectName}`)
    if (savedPractice) {
      setPracticeProgress(JSON.parse(savedPractice))
    }
  }, [subjectName, setSubject])

  const lessonContent = {
    math: {
      1: {
        title: 'Introduction to Algebra',
        content: `
          <h2>What is Algebra?</h2>
          <p>Algebra is a branch of mathematics that uses symbols and letters to represent numbers and quantities in formulas and equations.</p>
          
          <h3>Variables</h3>
          <p>A <strong>variable</strong> is a symbol (usually a letter) that represents a number that can change. Common variables are x, y, a, b, and c.</p>
          <p><strong>Example:</strong> In the equation x + 5 = 10, x is a variable representing a number.</p>
          
          <h3>Expressions</h3>
          <p>An <strong>expression</strong> is a combination of numbers, variables, and operations (like +, -, ×, ÷).</p>
          <p><strong>Examples:</strong></p>
          <ul>
            <li>3x + 2</li>
            <li>y - 5</li>
            <li>2a + 3b - 1</li>
          </ul>
          
          <h3>Equations</h3>
          <p>An <strong>equation</strong> is a mathematical statement that shows two expressions are equal, using an equals sign (=).</p>
          <p><strong>Example:</strong> 2x + 3 = 11 means "2 times x plus 3 equals 11"</p>
          <p>To solve this equation, we find the value of x that makes it true:</p>
          <p>2x + 3 = 11</p>
          <p>2x = 11 - 3</p>
          <p>2x = 8</p>
          <p>x = 4</p>
        `
      },
      2: {
        title: 'Linear Equations',
        content: `
          <h2>Linear Equations</h2>
          <p>A <strong>linear equation</strong> is an equation where the highest power of the variable is 1. When graphed, it forms a straight line.</p>
          
          <h3>Standard Form</h3>
          <p>y = mx + b</p>
          <ul>
            <li><strong>m</strong> = slope (how steep the line is)</li>
            <li><strong>b</strong> = y-intercept (where the line crosses the y-axis)</li>
          </ul>
          
          <h3>Slope</h3>
          <p>Slope measures how steep a line is. It's calculated as "rise over run":</p>
          <p>m = (y₂ - y₁) / (x₂ - x₁)</p>
          <p><strong>Positive slope:</strong> Line goes up from left to right</p>
          <p><strong>Negative slope:</strong> Line goes down from left to right</p>
          <p><strong>Zero slope:</strong> Horizontal line</p>
          <p><strong>Undefined slope:</strong> Vertical line</p>
          
          <h3>Graphing</h3>
          <p>To graph a linear equation:</p>
          <ol>
            <li>Find the y-intercept (b) and plot that point</li>
            <li>Use the slope (m) to find another point</li>
            <li>Draw a line through both points</li>
          </ol>
        `
      },
      3: {
        title: 'Quadratic Functions',
        content: `
          <h2>Quadratic Functions</h2>
          <p>A <strong>quadratic function</strong> is a polynomial function of degree 2. Its general form is:</p>
          <p>y = ax² + bx + c</p>
          <p>where a, b, and c are constants and a ≠ 0.</p>
          
          <h3>Parabolas</h3>
          <p>The graph of a quadratic function is a <strong>parabola</strong> - a U-shaped curve.</p>
          <ul>
            <li>If a > 0, the parabola opens upward (like a U)</li>
            <li>If a < 0, the parabola opens downward (like an upside-down U)</li>
          </ul>
          
          <h3>Factoring</h3>
          <p>Factoring means writing an expression as a product of simpler expressions.</p>
          <p><strong>Example:</strong> x² + 5x + 6 = (x + 2)(x + 3)</p>
          
          <h3>Quadratic Formula</h3>
          <p>To solve ax² + bx + c = 0, use:</p>
          <p>x = (-b ± √(b² - 4ac)) / 2a</p>
          <p>The term b² - 4ac is called the <strong>discriminant</strong>:</p>
          <ul>
            <li>If discriminant > 0: Two real solutions</li>
            <li>If discriminant = 0: One real solution</li>
            <li>If discriminant < 0: Two complex solutions</li>
          </ul>
        `
      },
      4: {
        title: 'Geometry Basics',
        content: `
          <h2>Geometry Basics</h2>
          <p>Geometry is the branch of mathematics that deals with shapes, sizes, positions, and properties of space.</p>
          
          <h3>Angles</h3>
          <ul>
            <li><strong>Acute angle:</strong> Less than 90°</li>
            <li><strong>Right angle:</strong> Exactly 90°</li>
            <li><strong>Obtuse angle:</strong> Between 90° and 180°</li>
            <li><strong>Straight angle:</strong> Exactly 180°</li>
          </ul>
          
          <h3>Basic Shapes</h3>
          <ul>
            <li><strong>Triangle:</strong> 3 sides, 3 angles (sum = 180°)</li>
            <li><strong>Rectangle:</strong> 4 right angles, opposite sides equal</li>
            <li><strong>Square:</strong> 4 equal sides, 4 right angles</li>
            <li><strong>Circle:</strong> All points equidistant from center</li>
          </ul>
          
          <h3>Area and Perimeter</h3>
          <p><strong>Rectangle:</strong> Area = length × width, Perimeter = 2(length + width)</p>
          <p><strong>Square:</strong> Area = side², Perimeter = 4 × side</p>
          <p><strong>Triangle:</strong> Area = ½ × base × height</p>
          <p><strong>Circle:</strong> Area = πr², Circumference = 2πr</p>
        `
      },
      5: {
        title: 'Trigonometry',
        content: `
          <h2>Trigonometry</h2>
          <p>Trigonometry is the study of relationships between angles and sides in triangles.</p>
          
          <h3>Right Triangles</h3>
          <p>In a right triangle (one 90° angle), we have:</p>
          <ul>
            <li><strong>Hypotenuse:</strong> The longest side, opposite the right angle</li>
            <li><strong>Opposite:</strong> The side opposite the angle we're studying</li>
            <li><strong>Adjacent:</strong> The side next to the angle we're studying</li>
          </ul>
          
          <h3>Trigonometric Functions</h3>
          <p><strong>Sine (sin):</strong> sin(θ) = opposite / hypotenuse</p>
          <p><strong>Cosine (cos):</strong> cos(θ) = adjacent / hypotenuse</p>
          <p><strong>Tangent (tan):</strong> tan(θ) = opposite / adjacent</p>
          
          <h3>Common Values</h3>
          <ul>
            <li>sin(30°) = ½</li>
            <li>cos(30°) = √3/2</li>
            <li>sin(45°) = cos(45°) = √2/2</li>
            <li>sin(60°) = √3/2</li>
            <li>cos(60°) = ½</li>
          </ul>
        `
      }
    },
    reading: {
      1: {
        title: 'Reading Comprehension',
        content: `
          <h2>Reading Comprehension Strategies</h2>
          <p>Reading comprehension is the ability to understand and interpret written text.</p>
          
          <h3>Finding Main Ideas</h3>
          <p>The <strong>main idea</strong> is the central point or message of a text. To find it:</p>
          <ul>
            <li>Look at the title and headings</li>
            <li>Read the first and last paragraphs carefully</li>
            <li>Ask yourself: "What is this passage mostly about?"</li>
            <li>Identify the topic sentence in each paragraph</li>
          </ul>
          
          <h3>Supporting Details</h3>
          <p><strong>Supporting details</strong> are facts, examples, and evidence that explain or prove the main idea.</p>
          <p>Look for:</p>
          <ul>
            <li>Examples and illustrations</li>
            <li>Statistics and data</li>
            <li>Quotes and expert opinions</li>
            <li>Descriptions and explanations</li>
          </ul>
          
          <h3>Making Inferences</h3>
          <p>An <strong>inference</strong> is a conclusion you reach based on evidence and reasoning, even though it's not directly stated.</p>
          <p><strong>Steps:</strong></p>
          <ol>
            <li>Look for clues in the text</li>
            <li>Use your background knowledge</li>
            <li>Combine the clues with what you know</li>
            <li>Draw a reasonable conclusion</li>
          </ol>
        `
      },
      2: {
        title: 'Vocabulary Building',
        content: `
          <h2>Building Your Vocabulary</h2>
          <p>A strong vocabulary helps you understand texts better and express yourself more clearly.</p>
          
          <h3>Context Clues</h3>
          <p><strong>Context clues</strong> are hints in the surrounding text that help you figure out the meaning of unfamiliar words.</p>
          <p><strong>Types of context clues:</strong></p>
          <ul>
            <li><strong>Definition:</strong> The word's meaning is explained directly</li>
            <li><strong>Example:</strong> Examples are given to illustrate the word</li>
            <li><strong>Synonym:</strong> A similar word appears nearby</li>
            <li><strong>Antonym:</strong> An opposite word helps clarify meaning</li>
          </ul>
          
          <h3>Word Roots, Prefixes, and Suffixes</h3>
          <p>Understanding word parts helps you figure out new words:</p>
          <ul>
            <li><strong>Root:</strong> The core meaning (e.g., "bio" = life)</li>
            <li><strong>Prefix:</strong> Added to the beginning (e.g., "un-" = not)</li>
            <li><strong>Suffix:</strong> Added to the end (e.g., "-ology" = study of)</li>
          </ul>
          <p><strong>Example:</strong> Biology = bio (life) + ology (study of) = study of life</p>
          
          <h3>Synonyms and Antonyms</h3>
          <p><strong>Synonyms</strong> are words with similar meanings (e.g., big, large, huge)</p>
          <p><strong>Antonyms</strong> are words with opposite meanings (e.g., hot, cold)</p>
          <p>Learning synonyms and antonyms expands your vocabulary and helps you find the right word.</p>
        `
      },
      3: {
        title: 'Literary Analysis',
        content: `
          <h2>Literary Analysis</h2>
          <p>Literary analysis involves examining and interpreting literature to understand its deeper meanings.</p>
          
          <h3>Theme</h3>
          <p>The <strong>theme</strong> is the underlying message or main idea of a story. It's what the author wants readers to learn or understand.</p>
          <p><strong>Common themes:</strong></p>
          <ul>
            <li>Good vs. evil</li>
            <li>Coming of age</li>
            <li>Love and friendship</li>
            <li>Loss and redemption</li>
            <li>Power and corruption</li>
          </ul>
          
          <h3>Character Development</h3>
          <p><strong>Character development</strong> shows how characters change throughout a story.</p>
          <p>Consider:</p>
          <ul>
            <li>What the character is like at the beginning</li>
            <li>What events change them</li>
            <li>What they learn or realize</li>
            <li>How they are different at the end</li>
          </ul>
          
          <h3>Symbolism</h3>
          <p><strong>Symbolism</strong> is when objects, actions, or characters represent abstract ideas.</p>
          <p><strong>Examples:</strong></p>
          <ul>
            <li>A dove might symbolize peace</li>
            <li>Darkness might symbolize fear or evil</li>
            <li>A journey might symbolize personal growth</li>
          </ul>
          <p>Look for repeated images or objects that seem to have deeper meaning.</p>
        `
      },
      4: {
        title: 'Writing Skills',
        content: `
          <h2>Effective Writing</h2>
          <p>Good writing clearly communicates your ideas to your reader.</p>
          
          <h3>Essay Structure</h3>
          <p>A well-structured essay has three main parts:</p>
          <ol>
            <li><strong>Introduction:</strong> Hook the reader, provide background, state your thesis</li>
            <li><strong>Body paragraphs:</strong> Each paragraph supports your thesis with evidence and examples</li>
            <li><strong>Conclusion:</strong> Restate your thesis, summarize main points, leave a lasting impression</li>
          </ol>
          
          <h3>Persuasive Writing</h3>
          <p>In persuasive writing, you try to convince your reader to agree with your position.</p>
          <p><strong>Key elements:</strong></p>
          <ul>
            <li>Clear position statement</li>
            <li>Strong evidence (facts, statistics, examples)</li>
            <li>Logical reasoning</li>
            <li>Counter-arguments addressed</li>
            <li>Emotional appeals (used carefully)</li>
          </ul>
          
          <h3>Narrative Writing</h3>
          <p>Narrative writing tells a story with characters, setting, and plot.</p>
          <p><strong>Structure:</strong></p>
          <ul>
            <li><strong>Exposition:</strong> Introduce characters and setting</li>
            <li><strong>Rising action:</strong> Build tension and conflict</li>
            <li><strong>Climax:</strong> The turning point or most intense moment</li>
            <li><strong>Falling action:</strong> Events after the climax</li>
            <li><strong>Resolution:</strong> How the story ends</li>
          </ul>
        `
      },
      5: {
        title: 'Critical Reading',
        content: `
          <h2>Critical Reading</h2>
          <p>Critical reading means analyzing and evaluating texts, not just understanding them.</p>
          
          <h3>Author's Purpose</h3>
          <p>Authors write for different reasons:</p>
          <ul>
            <li><strong>To inform:</strong> Provide facts and information</li>
            <li><strong>To persuade:</strong> Convince readers to think or act a certain way</li>
            <li><strong>To entertain:</strong> Amuse or engage readers</li>
            <li><strong>To express:</strong> Share feelings or opinions</li>
          </ul>
          <p>Identifying the purpose helps you understand how to read the text.</p>
          
          <h3>Bias and Perspective</h3>
          <p><strong>Bias</strong> is a preference or prejudice that affects how information is presented.</p>
          <p><strong>Perspective</strong> is the author's point of view or position on a topic.</p>
          <p><strong>How to identify:</strong></p>
          <ul>
            <li>Look for loaded words (strong emotional language)</li>
            <li>Check what information is included or omitted</li>
            <li>Consider who the author is and their background</li>
            <li>Compare with other sources</li>
          </ul>
          
          <h3>Argument Analysis</h3>
          <p>When analyzing arguments, evaluate:</p>
          <ul>
            <li><strong>Claim:</strong> What is the main point being argued?</li>
            <li><strong>Evidence:</strong> What facts or examples support the claim?</li>
            <li><strong>Reasoning:</strong> How does the evidence connect to the claim?</li>
            <li><strong>Counter-arguments:</strong> Are opposing views addressed fairly?</li>
            <li><strong>Credibility:</strong> Is the source trustworthy?</li>
          </ul>
        `
      }
    },
    science: {
      1: {
        title: 'Introduction to Matter',
        content: `
          <h2>Matter: The Building Blocks of Everything</h2>
          <p><strong>Matter</strong> is anything that has mass and takes up space. Everything around you is made of matter!</p>
          
          <h3>States of Matter</h3>
          <p>Matter exists in three main states:</p>
          <ul>
            <li><strong>Solid:</strong> Has definite shape and volume. Particles are tightly packed and vibrate in place.</li>
            <li><strong>Liquid:</strong> Has definite volume but no definite shape (takes the shape of its container). Particles are close together but can move past each other.</li>
            <li><strong>Gas:</strong> Has no definite shape or volume. Particles are far apart and move freely.</li>
          </ul>
          <p><strong>Plasma</strong> is a fourth state found in stars and lightning, where matter is extremely hot and ionized.</p>
          
          <h3>Properties of Matter</h3>
          <p><strong>Physical properties</strong> can be observed without changing the substance:</p>
          <ul>
            <li>Color, texture, density, melting point, boiling point</li>
          </ul>
          <p><strong>Chemical properties</strong> describe how matter reacts with other substances:</p>
          <ul>
            <li>Flammability, reactivity, ability to rust</li>
          </ul>
          
          <h3>Changes in Matter</h3>
          <p><strong>Physical changes</strong> alter appearance but not composition (e.g., melting ice, tearing paper)</p>
          <p><strong>Chemical changes</strong> create new substances (e.g., burning wood, rusting iron)</p>
        `
      },
      2: {
        title: 'Forces and Motion',
        content: `
          <h2>Forces and Motion</h2>
          <p>A <strong>force</strong> is a push or pull that can change an object's motion.</p>
          
          <h3>Newton's Laws of Motion</h3>
          <p><strong>First Law (Law of Inertia):</strong></p>
          <p>An object at rest stays at rest, and an object in motion stays in motion at constant velocity, unless acted upon by an unbalanced force.</p>
          
          <p><strong>Second Law:</strong></p>
          <p>F = ma (Force = mass × acceleration)</p>
          <p>The acceleration of an object depends on the force applied and the object's mass.</p>
          
          <p><strong>Third Law (Action-Reaction):</strong></p>
          <p>For every action, there is an equal and opposite reaction.</p>
          <p>When you push on a wall, the wall pushes back with equal force!</p>
          
          <h3>Gravity</h3>
          <p><strong>Gravity</strong> is the force that attracts objects toward each other.</p>
          <p>On Earth, gravity pulls objects downward at about 9.8 m/s².</p>
          <p>Gravity depends on mass and distance: larger masses and closer distances create stronger gravitational forces.</p>
          
          <h3>Friction</h3>
          <p><strong>Friction</strong> is the force that opposes motion between surfaces in contact.</p>
          <p><strong>Types:</strong></p>
          <ul>
            <li><strong>Static friction:</strong> Prevents stationary objects from moving</li>
            <li><strong>Kinetic friction:</strong> Opposes motion of moving objects</li>
          </ul>
          <p>Friction depends on the surfaces in contact and the force pushing them together.</p>
        `
      },
      3: {
        title: 'Cells and Biology',
        content: `
          <h2>The Building Blocks of Life</h2>
          <p><strong>Cells</strong> are the basic units of life. All living things are made of cells!</p>
          
          <h3>Cell Structure</h3>
          <p><strong>Plant and animal cells share:</strong></p>
          <ul>
            <li><strong>Cell membrane:</strong> Controls what enters and exits</li>
            <li><strong>Cytoplasm:</strong> Jelly-like substance where reactions occur</li>
            <li><strong>Nucleus:</strong> Control center containing DNA</li>
            <li><strong>Mitochondria:</strong> Powerhouse that produces energy</li>
          </ul>
          <p><strong>Only plant cells have:</strong></p>
          <ul>
            <li><strong>Cell wall:</strong> Rigid outer layer for support</li>
            <li><strong>Chloroplasts:</strong> Where photosynthesis occurs</li>
          </ul>
          
          <h3>Photosynthesis</h3>
          <p><strong>Photosynthesis</strong> is how plants make food using sunlight.</p>
          <p>Equation: 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂</p>
          <p>Plants take in carbon dioxide and water, use sunlight energy, and produce glucose (sugar) and oxygen.</p>
          <p>This process occurs in chloroplasts, which contain chlorophyll (the green pigment).</p>
          
          <h3>Respiration</h3>
          <p><strong>Cellular respiration</strong> is how cells release energy from food.</p>
          <p>Equation: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy</p>
          <p>Cells break down glucose with oxygen to produce carbon dioxide, water, and energy (ATP).</p>
          <p>This happens in mitochondria.</p>
        `
      },
      4: {
        title: 'Chemical Reactions',
        content: `
          <h2>Chemical Reactions</h2>
          <p>A <strong>chemical reaction</strong> is a process where substances are transformed into new substances.</p>
          
          <h3>Elements and Compounds</h3>
          <p><strong>Elements</strong> are pure substances made of only one type of atom (e.g., oxygen, hydrogen, carbon).</p>
          <p><strong>Compounds</strong> are substances made of two or more different elements chemically combined (e.g., H₂O, CO₂).</p>
          <p>In compounds, elements combine in fixed ratios.</p>
          
          <h3>Types of Chemical Reactions</h3>
          <p><strong>Synthesis:</strong> A + B → AB (combining to make one product)</p>
          <p><strong>Decomposition:</strong> AB → A + B (breaking down into parts)</p>
          <p><strong>Single Replacement:</strong> A + BC → AC + B (one element replaces another)</p>
          <p><strong>Double Replacement:</strong> AB + CD → AD + CB (elements swap partners)</p>
          <p><strong>Combustion:</strong> Fuel + O₂ → CO₂ + H₂O (burning, usually with heat and light)</p>
          
          <h3>Balancing Equations</h3>
          <p>Chemical equations must be balanced - the same number of each type of atom on both sides.</p>
          <p><strong>Example:</strong> H₂ + O₂ → H₂O</p>
          <p>This is unbalanced! We have 2 H and 2 O on left, but 2 H and 1 O on right.</p>
          <p><strong>Balanced:</strong> 2H₂ + O₂ → 2H₂O</p>
          <p>Now we have 4 H and 2 O on both sides!</p>
        `
      },
      5: {
        title: 'Energy and Waves',
        content: `
          <h2>Energy and Waves</h2>
          <p><strong>Energy</strong> is the ability to do work or cause change.</p>
          
          <h3>Forms of Energy</h3>
          <ul>
            <li><strong>Kinetic energy:</strong> Energy of motion (moving car, falling ball)</li>
            <li><strong>Potential energy:</strong> Stored energy (stretched spring, object at height)</li>
            <li><strong>Thermal energy:</strong> Heat energy (from motion of particles)</li>
            <li><strong>Chemical energy:</strong> Stored in bonds (food, batteries)</li>
            <li><strong>Electrical energy:</strong> From moving electrons</li>
            <li><strong>Light energy:</strong> Electromagnetic radiation</li>
          </ul>
          <p><strong>Law of Conservation of Energy:</strong> Energy cannot be created or destroyed, only transformed.</p>
          
          <h3>Wave Properties</h3>
          <p><strong>Waves</strong> transfer energy without transferring matter.</p>
          <ul>
            <li><strong>Amplitude:</strong> Height of the wave (related to energy)</li>
            <li><strong>Wavelength:</strong> Distance between wave crests</li>
            <li><strong>Frequency:</strong> Number of waves per second (measured in Hz)</li>
            <li><strong>Speed:</strong> How fast the wave travels</li>
          </ul>
          
          <h3>Electromagnetic Spectrum</h3>
          <p>All electromagnetic waves travel at the speed of light, but have different frequencies and wavelengths.</p>
          <p>From lowest to highest energy:</p>
          <p>Radio waves → Microwaves → Infrared → Visible light → Ultraviolet → X-rays → Gamma rays</p>
          <p>Visible light is just a small portion we can see: Red, Orange, Yellow, Green, Blue, Indigo, Violet</p>
        `
      }
    }
  }

  const paths = {
    math: [
      { id: 1, title: 'Introduction to Algebra', topics: ['Variables', 'Expressions', 'Equations'], level: 'Beginner' },
      { id: 2, title: 'Solving Simple Equations', topics: ['One-Step Equations', 'Two-Step Equations', 'Checking Solutions'], level: 'Beginner' },
      { id: 3, title: 'Linear Equations', topics: ['Slope', 'Intercepts', 'Graphing'], level: 'Intermediate' },
      { id: 4, title: 'Systems of Equations', topics: ['Substitution', 'Elimination', 'Graphing Systems'], level: 'Intermediate' },
      { id: 5, title: 'Inequalities', topics: ['Solving Inequalities', 'Graphing Inequalities', 'Compound Inequalities'], level: 'Intermediate' },
      { id: 6, title: 'Exponents and Powers', topics: ['Exponent Rules', 'Scientific Notation', 'Power of Powers'], level: 'Intermediate' },
      { id: 7, title: 'Polynomials', topics: ['Adding Polynomials', 'Multiplying Polynomials', 'Factoring'], level: 'Intermediate' },
      { id: 8, title: 'Quadratic Functions', topics: ['Parabolas', 'Factoring', 'Quadratic Formula'], level: 'Advanced' },
      { id: 9, title: 'Quadratic Equations', topics: ['Completing the Square', 'Discriminant', 'Real-World Applications'], level: 'Advanced' },
      { id: 10, title: 'Rational Expressions', topics: ['Simplifying', 'Multiplying', 'Dividing Rationals'], level: 'Advanced' },
      { id: 11, title: 'Radicals and Roots', topics: ['Square Roots', 'Cube Roots', 'Simplifying Radicals'], level: 'Intermediate' },
      { id: 12, title: 'Geometry Basics', topics: ['Angles', 'Shapes', 'Area & Perimeter'], level: 'Beginner' },
      { id: 13, title: 'Triangles and Congruence', topics: ['Triangle Types', 'Congruent Triangles', 'Similar Triangles'], level: 'Intermediate' },
      { id: 14, title: 'Circles and Pi', topics: ['Circumference', 'Area of Circles', 'Arc Length'], level: 'Intermediate' },
      { id: 15, title: 'Volume and Surface Area', topics: ['Prisms', 'Cylinders', 'Spheres'], level: 'Intermediate' },
      { id: 16, title: 'Coordinate Geometry', topics: ['Distance Formula', 'Midpoint Formula', 'Slope'], level: 'Intermediate' },
      { id: 17, title: 'Transformations', topics: ['Translations', 'Rotations', 'Reflections'], level: 'Intermediate' },
      { id: 18, title: 'Trigonometry', topics: ['Sine, Cosine, Tangent', 'Right Triangles'], level: 'Advanced' },
      { id: 19, title: 'Trigonometric Functions', topics: ['Unit Circle', 'Graphing Trig Functions', 'Inverse Trig'], level: 'Advanced' },
      { id: 20, title: 'Statistics and Probability', topics: ['Mean, Median, Mode', 'Probability', 'Data Analysis'], level: 'Intermediate' },
      { id: 21, title: 'Functions', topics: ['Function Notation', 'Domain and Range', 'Function Operations'], level: 'Advanced' },
      { id: 22, title: 'Logarithms', topics: ['Log Rules', 'Natural Logs', 'Solving Log Equations'], level: 'Advanced' }
    ],
    reading: [
      { id: 1, title: 'Reading Comprehension', topics: ['Main Ideas', 'Supporting Details', 'Inference'], level: 'Beginner' },
      { id: 2, title: 'Active Reading Strategies', topics: ['Previewing', 'Questioning', 'Summarizing'], level: 'Beginner' },
      { id: 3, title: 'Finding Main Ideas', topics: ['Topic Sentences', 'Thesis Statements', 'Central Themes'], level: 'Beginner' },
      { id: 4, title: 'Supporting Details', topics: ['Evidence', 'Examples', 'Facts and Statistics'], level: 'Beginner' },
      { id: 5, title: 'Making Inferences', topics: ['Drawing Conclusions', 'Reading Between Lines', 'Implied Information'], level: 'Intermediate' },
      { id: 6, title: 'Vocabulary Building', topics: ['Context Clues', 'Word Roots', 'Synonyms & Antonyms'], level: 'Intermediate' },
      { id: 7, title: 'Word Analysis', topics: ['Prefixes', 'Suffixes', 'Root Words'], level: 'Intermediate' },
      { id: 8, title: 'Advanced Vocabulary', topics: ['Academic Words', 'Domain-Specific Terms', 'Figurative Language'], level: 'Advanced' },
      { id: 9, title: 'Text Structure', topics: ['Chronological', 'Cause and Effect', 'Compare and Contrast'], level: 'Intermediate' },
      { id: 10, title: 'Literary Analysis', topics: ['Theme', 'Character Development', 'Symbolism'], level: 'Advanced' },
      { id: 11, title: 'Character Analysis', topics: ['Character Traits', 'Character Motivation', 'Character Development'], level: 'Intermediate' },
      { id: 12, title: 'Plot and Conflict', topics: ['Plot Structure', 'Types of Conflict', 'Resolution'], level: 'Intermediate' },
      { id: 13, title: 'Setting and Mood', topics: ['Setting Details', 'Atmosphere', 'Tone'], level: 'Intermediate' },
      { id: 14, title: 'Point of View', topics: ['First Person', 'Third Person', 'Narrative Perspective'], level: 'Intermediate' },
      { id: 15, title: 'Figurative Language', topics: ['Metaphors', 'Similes', 'Personification'], level: 'Intermediate' },
      { id: 16, title: 'Writing Skills', topics: ['Essay Structure', 'Persuasive Writing', 'Narrative Writing'], level: 'Intermediate' },
      { id: 17, title: 'Essay Writing', topics: ['Introduction', 'Body Paragraphs', 'Conclusion'], level: 'Intermediate' },
      { id: 18, title: 'Persuasive Writing', topics: ['Arguments', 'Counterarguments', 'Rhetorical Appeals'], level: 'Advanced' },
      { id: 19, title: 'Narrative Writing', topics: ['Story Elements', 'Dialogue', 'Descriptive Details'], level: 'Intermediate' },
      { id: 20, title: 'Critical Reading', topics: ['Author\'s Purpose', 'Bias & Perspective', 'Argument Analysis'], level: 'Advanced' },
      { id: 21, title: 'Evaluating Sources', topics: ['Credibility', 'Bias Detection', 'Fact vs Opinion'], level: 'Advanced' },
      { id: 22, title: 'Analyzing Arguments', topics: ['Claims', 'Evidence', 'Logical Fallacies'], level: 'Advanced' },
      { id: 23, title: 'Poetry Analysis', topics: ['Poetic Devices', 'Rhyme and Meter', 'Poetic Forms'], level: 'Advanced' },
      { id: 24, title: 'Research Skills', topics: ['Finding Sources', 'Taking Notes', 'Citing Sources'], level: 'Advanced' }
    ],
    science: [
      { id: 1, title: 'Introduction to Matter', topics: ['States of Matter', 'Properties', 'Changes'], level: 'Beginner' },
      { id: 2, title: 'Atoms and Elements', topics: ['Atomic Structure', 'Periodic Table', 'Elements'], level: 'Intermediate' },
      { id: 3, title: 'Compounds and Mixtures', topics: ['Chemical Bonds', 'Mixtures', 'Solutions'], level: 'Intermediate' },
      { id: 4, title: 'Physical and Chemical Changes', topics: ['Physical Properties', 'Chemical Properties', 'Reactions'], level: 'Beginner' },
      { id: 5, title: 'Forces and Motion', topics: ['Newton\'s Laws', 'Gravity', 'Friction'], level: 'Intermediate' },
      { id: 6, title: 'Speed and Acceleration', topics: ['Velocity', 'Acceleration', 'Motion Graphs'], level: 'Intermediate' },
      { id: 7, title: 'Energy', topics: ['Kinetic Energy', 'Potential Energy', 'Energy Transfer'], level: 'Intermediate' },
      { id: 8, title: 'Work and Power', topics: ['Work Formula', 'Power', 'Simple Machines'], level: 'Intermediate' },
      { id: 9, title: 'Waves and Sound', topics: ['Wave Properties', 'Sound Waves', 'Frequency'], level: 'Intermediate' },
      { id: 10, title: 'Light and Optics', topics: ['Reflection', 'Refraction', 'Lenses'], level: 'Intermediate' },
      { id: 11, title: 'Electricity and Magnetism', topics: ['Electric Current', 'Circuits', 'Magnetic Fields'], level: 'Intermediate' },
      { id: 12, title: 'Cells and Biology', topics: ['Cell Structure', 'Photosynthesis', 'Respiration'], level: 'Beginner' },
      { id: 13, title: 'Cell Division', topics: ['Mitosis', 'Meiosis', 'Cell Cycle'], level: 'Intermediate' },
      { id: 14, title: 'Genetics', topics: ['DNA', 'Genes', 'Heredity'], level: 'Intermediate' },
      { id: 15, title: 'Evolution', topics: ['Natural Selection', 'Adaptation', 'Species'], level: 'Intermediate' },
      { id: 16, title: 'Ecosystems', topics: ['Food Webs', 'Energy Flow', 'Biodiversity'], level: 'Intermediate' },
      { id: 17, title: 'Chemical Reactions', topics: ['Elements & Compounds', 'Reaction Types', 'Balancing Equations'], level: 'Intermediate' },
      { id: 18, title: 'Acids and Bases', topics: ['pH Scale', 'Acid Properties', 'Base Properties'], level: 'Intermediate' },
      { id: 19, title: 'Energy and Waves', topics: ['Forms of Energy', 'Wave Properties', 'Electromagnetic Spectrum'], level: 'Advanced' },
      { id: 20, title: 'Thermodynamics', topics: ['Heat Transfer', 'Temperature', 'Entropy'], level: 'Advanced' },
      { id: 21, title: 'Earth Science', topics: ['Rocks and Minerals', 'Weathering', 'Erosion'], level: 'Beginner' },
      { id: 22, title: 'Weather and Climate', topics: ['Atmosphere', 'Weather Patterns', 'Climate Zones'], level: 'Intermediate' },
      { id: 23, title: 'Astronomy', topics: ['Solar System', 'Stars', 'Galaxies'], level: 'Intermediate' },
      { id: 24, title: 'Environmental Science', topics: ['Ecosystems', 'Pollution', 'Conservation'], level: 'Intermediate' }
    ]
  }

  const currentPath = paths[subjectName] || paths.math
  const existingContent = lessonContent[subjectName] || {}
  
  // Generate content for lessons that don't have it yet
  const generateLessonContent = (lesson) => {
    if (existingContent[lesson.id]) {
      return existingContent[lesson.id]
    }
    
    // Default content template for lessons without specific content
    return {
      title: lesson.title,
      content: `
        <h2>${lesson.title}</h2>
        <p>This lesson covers important concepts in ${lesson.title.toLowerCase()}.</p>
        <h3>Key Topics</h3>
        <ul>
          ${lesson.topics.map(topic => `<li><strong>${topic}:</strong> Essential concept in this area</li>`).join('')}
        </ul>
        <h3>Learning Objectives</h3>
        <p>By the end of this lesson, you will be able to:</p>
        <ul>
          <li>Understand the fundamental concepts of ${lesson.title.toLowerCase()}</li>
          <li>Apply these concepts to solve problems</li>
          <li>Recognize ${lesson.title.toLowerCase()} in real-world situations</li>
        </ul>
        <h3>Practice</h3>
        <p>Try working through examples and practice problems related to ${lesson.topics.join(', ')} to reinforce your understanding.</p>
      `
    }
  }
  
  const content = {}
  currentPath.forEach(lesson => {
    content[lesson.id] = generateLessonContent(lesson)
  })

  const isLessonLocked = (lessonIndex) => {
    if (lessonIndex === 0) return false // First lesson is always unlocked
    const previousLesson = currentPath[lessonIndex - 1]
    const prevPracticeCount = practiceProgress[previousLesson.id] || 0
    return prevPracticeCount < 5
  }
  
  const getPracticeCount = (lessonId) => {
    return practiceProgress[lessonId] || 0
  }
  
  const isLessonComplete = (lessonId) => {
    return getPracticeCount(lessonId) >= 5
  }

  const incrementPractice = (lessonId) => {
    const currentCount = practiceProgress[lessonId] || 0
    if (currentCount < 5) {
      const newPracticeProgress = {
        ...practiceProgress,
        [lessonId]: currentCount + 1
      }
      setPracticeProgress(newPracticeProgress)
      localStorage.setItem(`practice-${subjectName}`, JSON.stringify(newPracticeProgress))
      
      // Auto-complete lesson when 5 problems are solved
      if (currentCount + 1 >= 5) {
        const newProgress = {
          ...progress,
          [lessonId]: true
        }
        setProgress(newProgress)
        localStorage.setItem(`progress-${subjectName}`, JSON.stringify(newProgress))
        alert(`Congratulations! You've completed ${currentCount + 1}/5 practice problems. This lesson is now complete!`)
      }
    }
  }
  
  const toggleComplete = (id) => {
    // Only allow manual completion if practice is complete
    if (getPracticeCount(id) >= 5) {
      const newProgress = {
        ...progress,
        [id]: !progress[id]
      }
      setProgress(newProgress)
      localStorage.setItem(`progress-${subjectName}`, JSON.stringify(newProgress))
    }
  }

  const handleLessonClick = (id, lessonIndex) => {
    if (isLessonLocked(lessonIndex)) {
      const prevPracticeCount = getPracticeCount(currentPath[lessonIndex - 1].id)
      alert(`Complete 5 practice problems in the previous lesson "${currentPath[lessonIndex - 1].title}" to unlock this lesson! (${prevPracticeCount}/5 completed)`)
      return
    }
    setSelectedLesson(selectedLesson === id ? null : id)
    setShowPractice(false)
  }

  const getCompletionPercentage = () => {
    const completed = currentPath.filter(item => isLessonComplete(item.id)).length
    return Math.round((completed / currentPath.length) * 100)
  }

  return (
    <div className="learning-path-page">
      <header className="header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate(`/subject/${subjectName}`)}>
            ← Back to {subjectName.charAt(0).toUpperCase() + subjectName.slice(1)}
          </button>
        </div>
        <div className="header-actions">
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
        </div>
      </header>

      <div className="container">
        <h1 className="page-title">Learning Path</h1>
        <div className="progress-section">
          <div className="progress-bar-container">
            <div 
              className="progress-bar" 
              style={{ width: `${getCompletionPercentage()}%` }}
            ></div>
          </div>
          <p className="progress-text">{getCompletionPercentage()}% Complete</p>
        </div>

        <div className="path-items">
          {currentPath.map((item, index) => {
            const isLocked = isLessonLocked(index)
            return (
            <div key={item.id} className={`path-item ${isLessonComplete(item.id) ? 'completed' : ''} ${selectedLesson === item.id ? 'expanded' : ''} ${isLocked ? 'locked' : ''}`}>
              <div className="path-item-header">
                <div className="path-item-number">
                  {isLocked ? '🔒' : index + 1}
                </div>
                <div 
                  className="path-item-content"
                  onClick={() => handleLessonClick(item.id, index)}
                  style={{ cursor: isLocked ? 'not-allowed' : 'pointer', flex: 1, opacity: isLocked ? 0.6 : 1 }}
                >
                  <h3>{item.title}{isLocked && ' 🔒'}</h3>
                  <span className="path-item-level">{item.level}</span>
                </div>
                <div className="lesson-status">
                  <div className="practice-count-badge">
                    {getPracticeCount(item.id)}/5
                  </div>
                  <button
                    className={`complete-btn ${isLessonComplete(item.id) ? 'completed' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation()
                      if (!isLessonComplete(item.id)) {
                        alert(`Complete 5 practice problems to finish this lesson! (${getPracticeCount(item.id)}/5 completed)`)
                      }
                    }}
                    title={isLessonComplete(item.id) ? 'Lesson Complete' : `Complete 5 practice problems (${getPracticeCount(item.id)}/5)`}
                  >
                    {isLessonComplete(item.id) ? '✓' : '○'}
                  </button>
                </div>
              </div>
              <div className="path-item-topics">
                {item.topics.map((topic, i) => (
                  <span key={i} className="topic-tag">{topic}</span>
                ))}
              </div>
              {selectedLesson === item.id && content[item.id] && !isLocked && (
                <div className="lesson-content">
                  <div 
                    className="lesson-text"
                    dangerouslySetInnerHTML={{ __html: content[item.id].content }}
                  />
                  <div className="lesson-actions">
                    <button 
                      className="btn btn-secondary"
                      onClick={() => setShowHint(!showHint)}
                    >
                      {showHint ? '❓ Hide Hint' : '💡 Show Hint'}
                    </button>
                    {showHint && (
                      <div className="lesson-hint">
                        <strong>💡 Hint:</strong> {getLessonHint(subjectName, item.id)}
                      </div>
                    )}
                    <button 
                      className="btn btn-secondary"
                      onClick={() => setShowPractice(!showPractice)}
                    >
                      {showPractice ? 'Hide Practice' : 'Show Practice Problems'}
                    </button>
                    {isLessonComplete(item.id) && (
                      <div className="lesson-complete-indicator">
                        ✅ Lesson Complete ({getPracticeCount(item.id)}/5 problems solved)
                      </div>
                    )}
                  </div>
                  {showPractice && (
                    <LessonPractice
                      lessonId={item.id}
                      subjectName={subjectName}
                      lessonTitle={item.title}
                      lessonTopics={item.topics}
                      onProblemComplete={() => incrementPractice(item.id)}
                      practiceCount={getPracticeCount(item.id)}
                    />
                  )}
                </div>
              )}
            </div>
          )})}
        </div>
      </div>
    </div>
  )
}

export default LearningPath
