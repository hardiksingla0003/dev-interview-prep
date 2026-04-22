import { useEffect, useState } from "react";
import { fetchQuestions } from "../api/questionsApi";
import toast from "react-hot-toast";
import { saveQuizResult } from "../api/progressApi";
import {
  CATEGORIES,
  CATEGORY_COLORS,
  DIFFICULTIES,
  DIFFICULTY_COLORS,
} from "../utils/constants";
import { Brain, ChevronRight, Eye, RotateCcw, Trophy } from "lucide-react";

const Quiz = () => {
  const [allQuestions, setAllQuestions] = useState([]);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [results, setResults] = useState([]);
  const [quizDone, setQuizDone] = useState(false);
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [quizSize, setQuizSize] = useState(10);

  useEffect(() => {
    document.title = "Quiz | Interview Prep";
  }, []);

  useEffect(() => {
    fetchQuestions()
      .then((q) => setAllQuestions(q))
      .catch((err) => toast.error(err.message || "Failed to load questions."))
      .finally(() => setLoading(false));
  }, []);

  const startQuiz = () => {
    let pool = allQuestions.filter((q) => {
      const matchCat =
        categoryFilter === "All" || q.category === categoryFilter;
      const matchDiff =
        difficultyFilter === "All" || q.difficulty === difficultyFilter;
      return matchCat && matchDiff;
    });

    if (pool.length === 0) {
      toast.error("No questions match your filters!");
      return;
    }

    const shuffled = [...pool]
      .sort(() => Math.random() - 0.5)
      .slice(0, quizSize);

    setQuizQuestions(shuffled);
    setCurrentIndex(0);
    setShowAnswer(false);
    setResults([]);
    setQuizDone(false);
    setStarted(true);
  };

  const handleResult = (passed) => {
    const newResults = [
      ...results,
      { question: quizQuestions[currentIndex], passed },
    ];
    setResults(newResults);

    if (currentIndex + 1 >= quizQuestions.length) {
      const score = newResults.filter((r) => r.passed).length;
      saveQuizResult(score, quizQuestions.length);
      setQuizDone(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setShowAnswer(false);
    }
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setShowAnswer(false);
    setResults([]);
    setQuizDone(false);
    setStarted(false);
  };

  if (loading)
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold">Quiz Mode</h1>
        <div className="max-w-2xl mx-auto space-y-6 ">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8  text-center animate-pulse">
            <div className="h-16 w-16 bg-white/20 rounded-full mx-auto mb-4" />
            <div className="h-6 bg-white/20 rounded w-1/2 mx-auto mb-3" />
            <div className="h-4 bg-white/20 rounded w-3/4 mx-auto" />
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-8 space-y-6 animate-pulse">
            <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="text-center space-y-2">
                  <div className="h-8 bg-gray-200 dark:bg-gray-600 rounded w-12 mx-auto" />
                  <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-16 mx-auto" />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-20" />
                  <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-lg w-full" />
                </div>
              ))}
            </div>
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-lg w-full" />
          </div>
        </div>
      </div>
    );

  if (!started)
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold">Quiz Mode</h1>

        <div className="max-w-2xl mx-auto space-y-6">
          <div className="bg-indigo-600 rounded-2xl p-8 text-white text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain size={32} />
            </div>
            <h2 className="text-2xl font-bold mb-2">Test Your Knowledge</h2>
            <p className="text-indigo-200 text-sm">
              Quiz yourself on interview questions and track your progress
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-8 space-y-6">
            <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <div className="text-center">
                <p className="text-2xl font-bold text-indigo-600">
                  {allQuestions.length}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Total
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">
                  {allQuestions.filter((q) => q.status === "Done").length}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Mastered
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-600">
                  {
                    allQuestions.filter((q) => q.status === "Not Started")
                      .length
                  }
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Not Started
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">
                  Category
                </label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="border rounded-lg px-3 py-2 w-full dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="All">All</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">
                  Difficulty
                </label>
                <select
                  value={difficultyFilter}
                  onChange={(e) => setDifficultyFilter(e.target.value)}
                  className="border rounded-lg px-3 py-2 w-full dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="All">All</option>

                  {DIFFICULTIES.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">
                  Questions
                </label>
                <select
                  value={quizSize}
                  onChange={(e) => setQuizSize(Number(e.target.value))}
                  className="border rounded-lg px-3 py-2 w-full dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {[5, 10, 15, 20].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button
              onClick={startQuiz}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium cursor-pointer transition flex items-center justify-center gap-2"
            >
              Start Quiz <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    );

  if (quizDone) {
    const score = results.filter((r) => r.passed).length;
    const percent = Math.round((score / quizQuestions.length) * 100);

    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold">Quiz Results</h1>
        <div className="max-w-lg bg-white dark:bg-gray-800 rounded-2xl shadow p-8 text-center space-y-4">
          <div className="w-20 h-20 rounded-full flex items-center justify-center bg-indigo-100 dark:bg-indigo-900 mx-auto">
            <Trophy
              size={36}
              className="text-indigo-600 dark:text-indigo-300"
            />
          </div>
          <h2 className="text-3xl font-bold">{percent}%</h2>
          <p className="text-gray-500 dark:text-gray-400">
            {score} out of {quizQuestions.length} correct
          </p>
          <div className="bg-gray-200 dark:bg-gray-700 w-full rounded-full h-3">
            <div
              className="bg-indigo-600 rounded-full h-3 transition-all duration-700"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="text-sm font-medium">
            {percent >= 80
              ? "🎉 Excellent work!"
              : percent >= 60
                ? "👍 Good job! Keep practicing."
                : "📚 Keep studying — you'll get there!"}
          </p>
          <button
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg cursor-pointer transition gap-2 flex items-center justify-center"
            onClick={resetQuiz}
          >
            <RotateCcw size={16} /> Try Again
          </button>
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold">Review</h3>
          {results.map((r, i) => (
            <div
              key={i}
              className={`bg-white dark:bg-gray-800 rounded-xl p-4 shadow border-l-4 ${r.passed ? "border-green-500 " : "border-red-500"}`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium">{r.question.question}</p>
                <span
                  className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${r.passed ? "bg-green-100 text-green-700 dark:bg-green-700 dark:text-green-300" : "bg-red-100 text-red-700 dark:bg-red-700 dark:text-red-300"}`}
                >
                  {r.passed ? "Pass" : "Fail"}
                </span>
              </div>
              {!r.passed && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 bg-gray-50 dark:bg-gray-700 p-2 rounded">
                  {r.question.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const current = quizQuestions[currentIndex];
  const progress = (currentIndex / quizQuestions.length) * 100;
  return (
    <div className="space-y-6 ">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Quiz Mode</h1>
        <button
          onClick={resetQuiz}
          className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw size={14} /> Quit
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
          <span>
            Question {currentIndex + 1} of {quizQuestions.length}
          </span>
          <span>{results.filter((r) => r.passed).length} correct</span>
        </div>
        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
          <div
            className="h-2 bg-indigo-600 rounded-full transition duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${CATEGORY_COLORS[current.category]}`}
          >
            {current.category}
          </span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${DIFFICULTY_COLORS[current.difficulty]}`}
          >
            {current.difficulty}
          </span>
          {current.company && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
              {current.company}
            </span>
          )}
        </div>
        <p className="text-lg font-medium leading-relaxed">
          {current.question}
        </p>
        {!showAnswer ? (
          <button
            className="flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-700 cursor-pointer transition"
            onClick={() => setShowAnswer(true)}
          >
            <Eye size={16} /> Reveal Answer
          </button>
        ) : (
          <div className="space-y-4">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">
                Answer
              </p>
              <p className="text-sm leading-relaxed">{current.answer}</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => handleResult(false)}
                className="flex-1 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-800 rounded-lg py-2 cursor-pointer font-medium transition"
              >
                ✗ Didn't Know
              </button>
              <button
                onClick={() => handleResult(true)}
                className="flex-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-800 rounded-lg py-2 cursor-pointer font-medium transition"
              >
                ✓ Got It!
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
