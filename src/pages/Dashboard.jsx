import { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import { BookOpen, CheckCircle, Flame, Trophy } from "lucide-react";
import {
  CATEGORIES,
  CATEGORY_COLORS,
  COMPANY_STATUS_COLORS,
  DIFFICULTY_COLORS,
} from "../utils/constants";
import ProgressBar from "../components/ProgressBar";
import { fetchCompanies } from "../api/companiesApi";
import { fetchQuestions } from "../api/questionsApi";
import { updateStreak } from "../api/progressApi";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const Dashboard = () => {
  const [questions, setQuestions] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [progress, setProgress] = useState({ streak: 0, quizHistory: [] });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Dashboard | Interview Prep";
    Promise.all([fetchQuestions(), fetchCompanies()])
      .then(([q, c]) => {
        setCompanies(c);
        setQuestions(q);
        setProgress(updateStreak());
      })
      .catch((err) => {
        setError(err.message || "Failed to load dashboard data.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="space-y-6 animate-pulse">
        <h1 className="text-2xl font-semibold">Dashboard</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 ">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-2xl p-5 space-y-3"
            >
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-8" />
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-8" />
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-20" />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 space-y-4">
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-40" />
            {[...Array(5)].map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-20" />
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded w-full" />
              </div>
            ))}
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 space-y-4">
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-48" />
            <div className="h-67.5 bg-gray-200 dark:bg-gray-700 rounded w-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 space-y-4">
            <div className="h-5 w-40 bg-gray-200 dark:bg-gray-700 rounded" />
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="flex justify-between items-center bg-gray-200 dark:bg-gray-700 p-3 rounded-lg"
              >
                <div className="h-4 w-2/3 bg-gray-300 dark:bg-gray-600 rounded" />
                <div className="flex gap-2">
                  <div className="h-4 w-12 bg-gray-300 dark:bg-gray-600 rounded-full" />
                  <div className="h-4 w-12 bg-gray-300 dark:bg-gray-600 rounded-full" />
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 space-y-4">
            <div className="h-5 w-48 bg-gray-200 dark:bg-gray-700 rounded"></div>
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="flex justify-between items-center bg-gray-200 dark:bg-gray-700 p-3 rounded-lg"
              >
                <div className="space-y-2">
                  <div className="h-4 w-32 bg-gray-300 dark:bg-gray-600 rounded"></div>
                  <div className="h-3 w-24 bg-gray-300 dark:bg-gray-600 rounded"></div>
                </div>
                <div className="h-4 w-16 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );

  if (error)
    return <div className="text-center text-red-500 py-20">{error}</div>;

  const done = questions.filter((q) => q.status === "Done").length;
  const total = questions.length;

  const categoryData = CATEGORIES.map((cat) => ({
    category: cat,
    total: questions.filter((q) => q.category === cat).length,
    done: questions.filter((q) => q.category === cat && q.status === "Done")
      .length,
  })).filter((d) => d.total > 0);

  const avgQuizScore = progress.quizHistory?.length
    ? Math.round(
        progress.quizHistory.reduce(
          (acc, h) => acc + (h.total > 0 ? (h.score / h.total) * 100 : 0),
          0,
        ) / progress.quizHistory.length,
      )
    : 0;

  const recentQuestions = [...questions]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6);

  const chartData = CATEGORIES.map((cat) => ({
    name: cat === "System Design" ? "System" : cat,
    Questions: questions.filter((q) => q.category === cat).length,
  })).filter((d) => d.Questions > 0);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Questions"
          value={total}
          subtitle={`${done} completed`}
          icon={BookOpen}
          color="indigo"
        />
        <StatCard
          title="Completed"
          value={done}
          subtitle={`${total > 0 ? Math.round((done / total) * 100) : 0}% Done`}
          icon={CheckCircle}
          color="green"
        />
        <StatCard
          title="Study Streak"
          value={`${progress.streak} days`}
          subtitle={
            progress.lastStudied
              ? `Last: ${progress.lastStudied}`
              : "Start Today"
          }
          icon={Flame}
          color="yellow"
        />
        <StatCard
          title="Avg Quiz Score"
          value={avgQuizScore ? `${avgQuizScore}%` : "No quizzes"}
          subtitle={`${progress.quizHistory?.length || 0} sessions`}
          icon={Trophy}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Progress by Category</h2>
          <div className="space-y-4">
            {categoryData.map((cat, i) => {
              const colors = [
                "indigo",
                "blue",
                "yellow",
                "pink",
                "green",
                "orange",
              ];
              return (
                <ProgressBar
                  key={cat.category}
                  label={cat.category}
                  value={cat.done}
                  total={cat.total}
                  color={colors[i % colors.length]}
                />
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4">Questions by category</h2>

          <ResponsiveContainer width="100%" height={270}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="Questions" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Questions</h2>
          <div className="space-y-3">
            {recentQuestions.map((q) => (
              <div
                key={q.id}
                className="flex items-start justify-between gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700"
              >
                <p className="text-sm font-medium line-clamp-1 flex-1">
                  {q.question}
                </p>
                <div className="flex gap-2 shrink-0">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${CATEGORY_COLORS[q.category]}`}
                  >
                    {q.category}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${DIFFICULTY_COLORS[q.difficulty]}`}
                  >
                    {q.difficulty}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Company Applications</h2>
          <div className="space-y-3">
            {companies.slice(0, 6).map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700"
              >
                <div>
                  <p className="text-sm font-medium">{c.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {c.role}
                  </p>
                </div>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${COMPANY_STATUS_COLORS[c.status]}`}
                >
                  {c.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
