import {
  CATEGORIES,
  DIFFICULTIES,
  QUESTION_STATUSES,
} from "../utils/constants";

const inputClass =
  "border bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600 rounded-lg w-full px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500";

const QuestionForm = ({ form, formError, handleChange, children }) => {
  return (
    <div className="space-y-3">
      {formError && <p className="text-red-500 text-sm">{formError}</p>}

      <textarea
        rows={3}
        name="question"
        value={form.question}
        onChange={handleChange}
        placeholder="Question *"
        className={inputClass}
      />
      <textarea
        name="answer"
        className={inputClass}
        placeholder="Answer *"
        rows={4}
        value={form.answer}
        onChange={handleChange}
      />

      <div className="grid grid-cols-2 gap-3">
        <select
          name="category"
          className={inputClass}
          value={form.category}
          onChange={handleChange}
        >
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <select
          name="difficulty"
          className={inputClass}
          value={form.difficulty}
          onChange={handleChange}
        >
          {DIFFICULTIES.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>

        <select
          name="status"
          className={inputClass}
          value={form.status}
          onChange={handleChange}
        >
          {QUESTION_STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <input
          name="company"
          placeholder="Company (optional)"
          value={form.company}
          onChange={handleChange}
          className={inputClass}
        />
      </div>
      {children}
    </div>
  );
};

export default QuestionForm;
