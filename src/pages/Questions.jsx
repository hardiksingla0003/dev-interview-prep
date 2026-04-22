import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, Plus, Search, Upload, X } from "lucide-react";
import {
  CATEGORIES,
  CATEGORY_COLORS,
  DIFFICULTIES,
  DIFFICULTY_COLORS,
  QUESTION_STATUSES,
  STATUS_COLORS,
} from "../utils/constants";
import Pagination from "../components/Pagination";
import useDebounce from "../hooks/useDebounce";
import {
  createQuestion,
  deleteQuestion,
  fetchQuestions,
  saveQuestions,
  updateQuestion,
} from "../api/questionsApi";
import toast from "react-hot-toast";
import Modal from "../components/Modal";
import QuestionForm from "../components/QuestionForm";
import QuestionCard from "../components/QuestionCard";

const ITEMS_PER_PAGE = 6;

const defaultForm = {
  question: "",
  answer: "",
  category: "React",
  difficulty: "Easy",
  status: "Not Started",
  company: "",
};

const Questions = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [addOpen, setAddOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const [form, setForm] = useState(defaultForm);
  const [formError, setFormError] = useState("");

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    document.title = "Questions | Interview Prep";
    fetchQuestions()
      .then((data) => setQuestions(data))
      .catch((err) => toast.error(err.message || "Failed to load questions."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, categoryFilter, difficultyFilter, statusFilter]);

  const filteredQuestions = useMemo(
    () =>
      questions.filter((q) => {
        if (!q) return false;

        const searchValue = (debouncedSearch || "").toLowerCase();
        const matchSearch =
          (q.question ?? "").toLowerCase().includes(searchValue) ||
          (q.company ?? "").toLowerCase().includes(searchValue);
        const matchCat =
          categoryFilter === "All" || q.category === categoryFilter;
        const matchDiff =
          difficultyFilter === "All" || q.difficulty === difficultyFilter;
        const matchStatus = statusFilter === "All" || q.status === statusFilter;
        return matchSearch && matchCat && matchDiff && matchStatus;
      }),
    [
      questions,
      debouncedSearch,
      categoryFilter,
      difficultyFilter,
      statusFilter,
    ],
  );

  const totalPages = Math.ceil(filteredQuestions.length / ITEMS_PER_PAGE);
  const indexOfLast = currentPage * ITEMS_PER_PAGE;
  const indexOfFirst = indexOfLast - ITEMS_PER_PAGE;
  const current = filteredQuestions.slice(indexOfFirst, indexOfLast);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  const handleAdd = () => {
    if (!form.question.trim() || !form.answer.trim()) {
      setFormError("Question and answer are required.");
      return;
    }
    setFormError("");
    setActionLoading(true);
    createQuestion(form)
      .then((created) => {
        setQuestions((prev) => [...prev, created]);
        setForm(defaultForm);
        setAddOpen(false);
        toast.success("Question added!");
      })
      .catch((err) => toast.error(err.message || "Failed to add question"))
      .finally(() => setActionLoading(false));
  };

  const handleEditOpen = useCallback((q) => {
    setSelected(q);
    setForm({ ...q });
    setEditOpen(true);
  }, []);

  const handleViewOpen = useCallback((q) => {
    setSelected(q);
    setViewOpen(true);
  }, []);
  const handleDeleteOpen = useCallback((q) => {
    setSelected(q);
    setDeleteOpen(true);
  }, []);

  const handleSaveEdit = () => {
    if (!form.question.trim() || !form.answer.trim()) {
      setFormError("Question and answer are required.");
      return;
    }
    setFormError("");
    setActionLoading(true);
    updateQuestion({ ...selected, ...form })
      .then((updated) => {
        setQuestions((prev) =>
          prev.map((q) => (q.id === updated.id ? updated : q)),
        );
        setEditOpen(false);
        setSelected(null);
        toast.success("Question updated!");
      })
      .catch((err) => toast.error(err.message || "Failed to update question"))
      .finally(() => setActionLoading(false));
  };

  const handleDelete = () => {
    if (!selected) return;
    setActionLoading(true);

    deleteQuestion(selected.id)
      .then(() => {
        setQuestions((prev) => prev.filter((q) => q.id !== selected.id));
        setDeleteOpen(false);
        setSelected(null);
        toast.success("Question deleted!");
      })
      .catch((err) => toast.error(err.message || "Failed to delete question"))
      .finally(() => setActionLoading(false));
  };

  const handleStatusChange = (q, newStatus) => {
    updateQuestion({ ...q, status: newStatus })
      .then((updated) => {
        setQuestions((prev) =>
          prev.map((q) => (q.id === updated.id ? updated : q)),
        );
        toast.success(`Marked as ${newStatus}`);
      })
      .catch((err) => toast.error(err.message || "Failed to change status"));
  };

  const exportQuestions = () => {
    const json = JSON.stringify(questions, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "my-questions.json";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Questions exported!");
  };

  const importQuestions = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (!Array.isArray(imported)) {
          toast.error("Invalid file format.");
          return;
        }

        const merged = [...questions];
        let addedCount = 0;

        imported.forEach((q) => {
          const exists = merged.find(
            (existing) => existing.question === q.question,
          );
          if (!exists) {
            merged.push({ ...q, id: Date.now() + Math.random() });
            addedCount++;
          }
        });
        saveQuestions(merged);
        setQuestions(merged);
        toast.success(`Imported ${addedCount} new questions!`);
      } catch (err) {
        toast.error(
          err.message || "Failed to parse file. Make sure it's a valid JSON.",
        );
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  };

  const handleChange = (e) => {
    setFormError("");
    setForm((p) => ({
      ...p,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold ">Questions</h1>
        <div className="flex items-center gap-2">
          <input
            type="file"
            className="hidden"
            accept=".json"
            id="import-input"
            onChange={importQuestions}
          />
          <label
            htmlFor="import-input"
            className="flex items-center gap-2 border border-indigo-600 hover:bg-indigo-100 text-indigo-600 dark:hover:bg-gray-700 rounded-lg px-3 py-2 cursor-pointer transition text-sm"
          >
            <Upload size={16} />
            <span className="hidden sm:inline">Import</span>
          </label>
          <button
            onClick={exportQuestions}
            className="flex items-center gap-2 border border-indigo-600 hover:bg-indigo-100 text-indigo-600 dark:hover:bg-gray-700 rounded-lg px-3 py-2 cursor-pointer transition text-sm"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Export</span>
          </button>
          <button
            onClick={() => {
              setForm(defaultForm);
              setAddOpen(true);
            }}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-3 py-2 cursor-pointer transition text-sm"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">Add Question</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search questions or companies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={
              "border pl-10 pr-8 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-lg py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
            }
          />
          <Search
            size={18}
            className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
          />
          {search && (
            <button
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
              onClick={() => setSearch("")}
            >
              <X size={16} />
            </button>
          )}
        </div>

        <select
          className="border dark:bg-gray-800 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          className="border dark:bg-gray-800 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
        >
          <option value="All">All</option>
          {DIFFICULTIES.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        <select
          className="border dark:bg-gray-800 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All</option>

          {QUESTION_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 animate-pulse rounded-xl space-y-3 p-5 shadow"
            >
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
              <div className="flex gap-2">
                <div className="h-5 w-16 bg-gray-200 dark:bg-gray-700 rounded-full" />
                <div className="h-5 w-16 bg-gray-200 dark:bg-gray-700 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      ) : current.length === 0 ? (
        <div className="text-center py-16 text-gray-500 dark:text-gray-400">
          <p className="text-lg font-medium">No questions found</p>
          <p className="text-sm mt-1">
            Try adjusting filters or add a new question
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {current.map((q) => (
            <QuestionCard
              key={q.id}
              q={q}
              handleStatusChange={handleStatusChange}
              handleViewOpen={handleViewOpen}
              handleEditOpen={handleEditOpen}
              handleDeleteOpen={handleDeleteOpen}
            />
          ))}
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={filteredQuestions.length}
        indexOfFirst={indexOfFirst}
        indexOfLast={indexOfLast}
        onPageChange={setCurrentPage}
      />

      <Modal
        isOpen={addOpen}
        onClose={() => {
          setAddOpen(false);
          setFormError("");
        }}
        title={"Add Question"}
      >
        <QuestionForm
          form={form}
          formError={formError}
          handleChange={handleChange}
        >
          <div className="flex justify-end gap-3">
            <button
              className=" text-gray-600 dark:text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition cursor-pointer"
              onClick={() => setAddOpen(false)}
            >
              Cancel
            </button>
            <button
              onClick={handleAdd}
              disabled={actionLoading}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-800 transition cursor-pointer disabled:opacity-50"
            >
              {actionLoading ? "Adding..." : "Add Question"}
            </button>
          </div>
        </QuestionForm>
      </Modal>

      <Modal
        isOpen={editOpen}
        onClose={() => {
          setEditOpen(false);
          setFormError("");
        }}
        title={"Edit Question"}
      >
        <QuestionForm
          form={form}
          formError={formError}
          handleChange={handleChange}
        >
          <div className="flex justify-end gap-3">
            <button
              className=" text-gray-600 dark:text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition cursor-pointer"
              onClick={() => setEditOpen(false)}
            >
              Cancel
            </button>
            <button
              onClick={handleSaveEdit}
              disabled={actionLoading}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-800 transition cursor-pointer disabled:opacity-50"
            >
              {actionLoading ? "Saving..." : "Save changes"}
            </button>
          </div>
        </QuestionForm>
      </Modal>

      <Modal
        isOpen={viewOpen}
        onClose={() => setViewOpen(false)}
        title={"Question Details"}
      >
        {selected && (
          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide">
                Question
              </p>
              <p className="font-medium">{selected.question}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide">
                Answer
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300  leading-relaxed bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                {selected.answer}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${CATEGORY_COLORS[selected.category]}`}
              >
                {selected.category}
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${DIFFICULTY_COLORS[selected.difficulty]}`}
              >
                {selected.difficulty}
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[selected.status]}`}
              >
                {selected.status}
              </span>
              {selected.company && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                  {selected.company}
                </span>
              )}
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title={"Delete question"}
      >
        {selected && (
          <div className="space-y-4">
            <p className="text-sm">
              Are you sure you want to delete this question?
            </p>
            <p className="text-sm font-medium bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
              {selected.question}
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteOpen(false)}
                className="px-4 py-2 rounded-lg hover:bg-gray-100 hover:dark:bg-gray-700  cursor-pointer transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={actionLoading}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition text-white cursor-pointer disabled:opacity-50"
              >
                {actionLoading ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
export default Questions;
