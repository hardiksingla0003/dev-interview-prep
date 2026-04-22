import {
  CATEGORY_COLORS,
  DIFFICULTY_COLORS,
  QUESTION_STATUSES,
  STATUS_COLORS,
} from "../utils/constants";

const QuestionCard = ({
  q,
  handleStatusChange,
  handleViewOpen,
  handleEditOpen,
  handleDeleteOpen,
}) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-md transition group">
      <div className="flex items-start justify-between gap-3 mb-3">
        <p className="font-medium text-sm leading-relaxed line-clamp-2 flex-1">
          {q.question}
        </p>
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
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
        <span
          className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[q.status]}`}
        >
          {q.status}
        </span>
        {q.company && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
            {q.company}
          </span>
        )}
      </div>
      <div className="flex items-center justify-between">
        <select
          value={q.status}
          onChange={(e) => handleStatusChange(q, e.target.value)}
          className="text-xs border px-2 py-1 rounded dark:bg-gray-700 dark:border-gray-600 focus:outline-none cursor-pointer"
        >
          {QUESTION_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <div className="flex gap-3">
          <button
            onClick={() => handleViewOpen(q)}
            className="text-xs text-indigo-600 cursor-pointer hover:underline"
          >
            View
          </button>
          <button
            onClick={() => handleEditOpen(q)}
            className="text-xs text-blue-600 cursor-pointer hover:underline"
          >
            Edit
          </button>
          <button
            onClick={() => handleDeleteOpen(q)}
            className="text-xs text-red-600 cursor-pointer hover:underline"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
