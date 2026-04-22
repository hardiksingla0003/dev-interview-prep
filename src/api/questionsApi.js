const QUESTIONS_KEY = "interview_questions";

const defaultQuestions = [
  {
    id: 1,
    question: "What is a closure in JavaScript?",
    answer:
      "A closure is a function that has access to variables from its outer (enclosing) scope even after the outer function has returned. It 'closes over' the variables it needs.",
    category: "JavaScript",
    difficulty: "Medium",
    status: "Done",
    company: "Google",
    createdAt: "2024-01-01",
  },
  {
    id: 2,
    question: "Explain the virtual DOM in React.",
    answer:
      "The virtual DOM is a lightweight copy of the actual DOM. React uses it to determine what changes need to be made by comparing the new virtual DOM with the previous one (diffing), then updates only the changed parts in the real DOM.",
    category: "React",
    difficulty: "Medium",
    status: "In Progress",
    company: "Meta",
    createdAt: "2024-01-02",
  },
  {
    id: 3,
    question: "What is the difference between == and === in JavaScript?",
    answer:
      "== performs type coercion before comparison (loose equality), while === checks both value and type without coercion (strict equality). Always prefer === to avoid unexpected behavior.",
    category: "JavaScript",
    difficulty: "Easy",
    status: "Done",
    company: "Amazon",
    createdAt: "2024-01-03",
  },
  {
    id: 4,
    question: "Explain the box model in CSS.",
    answer:
      "The CSS box model consists of: content, padding, border, and margin. By default, width/height applies to content only. With box-sizing: border-box, width/height includes padding and border.",
    category: "CSS",
    difficulty: "Easy",
    status: "Done",
    company: "",
    createdAt: "2024-01-04",
  },
  {
    id: 5,
    question: "What is the time complexity of binary search?",
    answer:
      "O(log n) — binary search halves the search space with each comparison, making it very efficient for sorted arrays.",
    category: "DSA",
    difficulty: "Easy",
    status: "In Progress",
    company: "Google",
    createdAt: "2024-01-05",
  },
  {
    id: 6,
    question: "What are React hooks?",
    answer:
      "Hooks are functions that let you use state and other React features in functional components. Common hooks: useState (state), useEffect (side effects), useContext (context), useCallback (memoized callbacks), useMemo (memoized values).",
    category: "React",
    difficulty: "Medium",
    status: "Not Started",
    company: "Netflix",
    createdAt: "2024-01-06",
  },
  {
    id: 7,
    question: "Explain event delegation in JavaScript.",
    answer:
      "Event delegation is a technique where you attach a single event listener to a parent element instead of multiple listeners on child elements. Events bubble up from child to parent, so the parent can handle events for all children.",
    category: "JavaScript",
    difficulty: "Medium",
    status: "Not Started",
    company: "Apple",
    createdAt: "2024-01-07",
  },
  {
    id: 8,
    question: "Tell me about yourself.",
    answer:
      "Prepare a 2-3 minute pitch covering: who you are, your technical background, key projects, and why you're interested in this role. Keep it professional and relevant.",
    category: "HR",
    difficulty: "Easy",
    status: "In Progress",
    company: "",
    createdAt: "2024-01-08",
  },
  {
    id: 9,
    question: "What is a linked list?",
    answer:
      "A linked list is a linear data structure where elements (nodes) are stored in non-contiguous memory locations. Each node contains data and a pointer to the next node. Types: singly, doubly, circular.",
    category: "DSA",
    difficulty: "Easy",
    status: "Done",
    company: "Microsoft",
    createdAt: "2024-01-09",
  },
  {
    id: 10,
    question: "What is CSS flexbox?",
    answer:
      "Flexbox is a one-dimensional layout system for arranging items in rows or columns. Key properties: display:flex, flex-direction, justify-content (main axis), align-items (cross axis), flex-wrap.",
    category: "CSS",
    difficulty: "Easy",
    status: "Not Started",
    company: "",
    createdAt: "2024-01-10",
  },
  {
    id: 11,
    question: "Explain system design for a URL shortener.",
    answer:
      "Key components: API gateway, URL generation service (hashing or ID-based), database (key-value store like Redis for caching, SQL for persistence), CDN for redirects. Consider: scalability, collision handling, analytics.",
    category: "System Design",
    difficulty: "Hard",
    status: "Not Started",
    company: "Amazon",
    createdAt: "2024-01-11",
  },
  {
    id: 12,
    question: "What is useEffect in React?",
    answer:
      "useEffect runs side effects in functional components. It runs after every render by default. The dependency array controls when it runs: [] = once on mount, [dep] = when dep changes, no array = every render.",
    category: "React",
    difficulty: "Medium",
    status: "Done",
    company: "Meta",
    createdAt: "2024-01-12",
  },
];

const getQuestions = () => {
  try {
    const stored = localStorage.getItem(QUESTIONS_KEY);
    if (stored) return JSON.parse(stored).filter(Boolean);
    localStorage.setItem(QUESTIONS_KEY, JSON.stringify(defaultQuestions));
    return defaultQuestions;
  } catch {
    return defaultQuestions;
  }
};

export const saveQuestions = (questions) => {
  localStorage.setItem(QUESTIONS_KEY, JSON.stringify(questions));
};

export const fetchQuestions = () =>
  new Promise((resolve) =>
    setTimeout(() => {
      resolve(getQuestions());
    }, 300),
  );

export const createQuestion = (question) =>
  new Promise((resolve) =>
    setTimeout(() => {
      const questions = getQuestions();
      const newQ = {
        ...question,
        id: Date.now(),
        createdAt: new Date().toISOString().split("T")[0],
      };
      saveQuestions([...questions, newQ]);
      resolve(newQ);
    }, 300),
  );

export const updateQuestion = (updatedQuestion) =>
  new Promise((resolve) => {
    setTimeout(() => {
      const questions = getQuestions();
      saveQuestions(
        questions.map((q) =>
          q.id === updatedQuestion.id ? updatedQuestion : q,
        ),
      );
      resolve(updatedQuestion);
    }, 300);
  });

export const deleteQuestion = (id) =>
  new Promise((resolve) => {
    setTimeout(() => {
      const questions = getQuestions();
      saveQuestions(questions.filter((q) => q.id !== id));
      resolve(id);
    }, 300);
  });
