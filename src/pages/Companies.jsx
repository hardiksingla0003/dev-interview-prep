import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createCompany,
  deleteCompany,
  fetchCompanies,
  updateCompany,
} from "../api/companiesApi";
import toast from "react-hot-toast";
import useDebounce from "../hooks/useDebounce";
import { COMPANY_STATUS_COLORS, COMPANY_STATUSES } from "../utils/constants";
import { Building2, Plus, Search, X } from "lucide-react";
import Modal from "../components/Modal";
import CompanyForm from "../components/CompanyForm";

const defaultForm = {
  name: "",
  role: "",
  status: "Applied",
  appliedDate: "",
  notes: "",
};

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const [form, setForm] = useState(defaultForm);
  const [formError, setFormError] = useState("");

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    document.title = "Companies | Interview Prep";

    fetchCompanies()
      .then((data) => setCompanies(data))
      .catch((err) => toast.error(err.message || "Failed to load companies."))
      .finally(() => setLoading(false));
  }, []);

  const filteredCompanies = useMemo(
    () =>
      companies.filter((c) => {
        if (!c) return false;
        const searchValue = (debouncedSearch || "").toLowerCase();
        const matchSearch =
          (c.name ?? "").toLowerCase().includes(searchValue) ||
          (c.role ?? "").toLowerCase().includes(searchValue);
        const matchStatus = statusFilter === "All" || c.status === statusFilter;
        return matchSearch && matchStatus;
      }),
    [companies, debouncedSearch, statusFilter],
  );

  const statusCounts = COMPANY_STATUSES.reduce((acc, s) => {
    acc[s] = companies.filter((c) => c.status === s).length;
    return acc;
  }, {});

  const handleAdd = () => {
    if (!form.name.trim() || !form.role.trim()) {
      setFormError("Company name and role are required.");
      return;
    }
    setFormError("");
    setActionLoading(true);
    createCompany(form)
      .then((created) => {
        setCompanies((prev) => [...prev, created]);
        setAddOpen(false);
        setForm(defaultForm);
        toast.success("Company Added!");
      })
      .catch((err) => toast.error(err.message || "Failed to add company."))
      .finally(() => setActionLoading(false));
  };

  const handleEditOpen = useCallback((c) => {
    setSelected(c);
    setForm({ ...c });
    setEditOpen(true);
  }, []);

  const handleDeleteOpen = useCallback((c) => {
    setSelected(c);
    setDeleteOpen(true);
  }, []);

  const handleSaveEdit = () => {
    if (!form.name.trim() || !form.role.trim()) {
      setFormError("Company name and role are required.");
      return;
    }
    setFormError("");
    setActionLoading(true);
    updateCompany({ ...selected, ...form })
      .then((updated) => {
        setCompanies((prev) =>
          prev.map((c) => (c.id === updated.id ? updated : c)),
        );
        setEditOpen(false);
        setSelected(null);
        toast.success("Company Updated!");
      })
      .catch((err) => toast.error(err.message || "Failed to update company."))
      .finally(() => setActionLoading(false));
  };

  const handleDelete = () => {
    setActionLoading(true);
    deleteCompany(selected.id)
      .then(() => {
        setCompanies((prev) => prev.filter((c) => c.id !== selected.id));
        setDeleteOpen(false);
        setSelected(null);
        toast.success("Company Deleted!");
      })
      .catch((err) => toast.error(err.message || "Failed to Delete company."))
      .finally(() => setActionLoading(false));
  };

  const handleStatusChange = (c, newStatus) => {
    setActionLoading(true);
    updateCompany({ ...c, status: newStatus })
      .then((updated) => {
        setCompanies((prev) =>
          prev.map((comp) => (comp.id === updated.id ? updated : comp)),
        );
        toast.success(`Status updated to ${newStatus}`);
      })
      .catch((err) => toast.error(err.message || "Failed to update status."))
      .finally(() => setActionLoading(false));
  };

  const handleChange = (e) => {
    setFormError("");
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Companies</h1>
        <button
          onClick={() => {
            setForm(defaultForm);
            setAddOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg cursor-pointer transition text-sm"
        >
          <Plus size={16} /> Add Company
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {COMPANY_STATUSES.map((s) => (
          <div
            key={s}
            onClick={() => setStatusFilter(statusFilter === s ? "All" : s)}
            className={`rounded-xl p-4 text-center cursor-pointer transition hover:scale-105 ${statusFilter === s ? "ring-2 ring-indigo-500" : ""} ${COMPANY_STATUS_COLORS[s]}`}
          >
            <p className="text-2xl font-bold">{statusCounts[s]}</p>
            <p className="text-xs font-medium">{s}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search companies or roles..."
            className="border dark:bg-gray-800 text-gray-800 rounded-lg dark:text-gray-200 pl-10 pr-8 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <Search
            className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-400"
            size={18}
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
          value={statusFilter}
          className="border rounded-lg px-3 py-2  dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All</option>
          {COMPANY_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow animate-pulse space-y-3"
            >
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
            </div>
          ))}
        </div>
      ) : filteredCompanies.length === 0 ? (
        <div className="text-center py-16 text-gray-500 dark:text-gray-400">
          <Building2 size={40} className="mx-auto mb-3 opacity-40" />
          <p className="text-lg font-medium">No companies found</p>
          <p className="text-sm mt-1">Add your first company application</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCompanies.map((c) => (
            <div
              key={c.id}
              className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-md transition"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-semibold">{c.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {c.role}
                  </p>
                </div>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${COMPANY_STATUS_COLORS[c.status]}`}
                >
                  {c.status}
                </span>
              </div>

              {c.appliedDate && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  Applied: {c.appliedDate}
                </p>
              )}

              {c.notes && (
                <p className="text-xs text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 p-2 rounded mb-3 line-clamp-2">
                  {c.notes}
                </p>
              )}

              <div className="flex items-center justify-between">
                <select
                  value={c.status}
                  onChange={(e) => handleStatusChange(c, e.target.value)}
                  className="text-xs border rounded px-2 py-1 dark:bg-gray-700 dark:border-gray-600 focus:outline-none cursor-pointer"
                >
                  {COMPANY_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleEditOpen(c)}
                    className="text-xs text-blue-600 hover:underline cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteOpen(c)}
                    className="text-xs text-red-600 hover:underline cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={addOpen}
        onClose={() => {
          setAddOpen(false);
          setFormError("");
        }}
        title="Add Company"
      >
        <CompanyForm
          form={form}
          formError={formError}
          handleChange={handleChange}
        >
          <div className="flex justify-end gap-3">
            <button
              className="hover:dark:bg-gray-700 hover:bg-gray-100 px-4 py-2 rounded-lg cursor-pointer transition"
              onClick={() => {
                setAddOpen(false);
                setFormError("");
              }}
            >
              Cancel
            </button>
            <button
              disabled={actionLoading}
              className=" px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 cursor-pointer text-white transition"
              onClick={handleAdd}
            >
              {actionLoading ? "Adding..." : "Add Company"}
            </button>
          </div>
        </CompanyForm>
      </Modal>

      <Modal
        isOpen={editOpen}
        onClose={() => {
          setEditOpen(false);
          setFormError("");
        }}
        title="Edit Company"
      >
        <CompanyForm
          form={form}
          formError={formError}
          handleChange={handleChange}
        >
          <div className="flex justify-end gap-3">
            <button
              className="hover:dark:bg-gray-700 hover:bg-gray-100 px-4 py-2 rounded-lg cursor-pointer transition"
              onClick={() => {
                setEditOpen(false);
                setFormError("");
              }}
            >
              Cancel
            </button>
            <button
              disabled={actionLoading}
              className=" px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 cursor-pointer text-white transition"
              onClick={handleSaveEdit}
            >
              {actionLoading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </CompanyForm>
      </Modal>

      <Modal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Delete Company"
      >
        {selected && (
          <div className="space-y-4">
            <p className="text-sm">
              Are you sure you want to delete <b>{selected.name}</b>?
            </p>
            <div className="flex justify-end gap-3">
              <button
                className="hover:dark:bg-gray-700 hover:bg-gray-100 px-4 py-2 rounded-lg cursor-pointer transition"
                onClick={() => setDeleteOpen(false)}
              >
                Cancel
              </button>
              <button
                disabled={actionLoading}
                className=" px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 cursor-pointer text-white transition"
                onClick={handleDelete}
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

export default Companies;
