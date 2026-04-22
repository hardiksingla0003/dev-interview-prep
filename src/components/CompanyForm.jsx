import { COMPANY_STATUSES } from "../utils/constants";

const inputClass =
  "border bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600 rounded-lg w-full px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500";

const CompanyForm = ({ form, formError, handleChange, children }) => {
  return (
    <div className="space-y-3">
      {formError && <p className="text-sm text-red-500">{formError}</p>}
      <input
        type="text"
        name="name"
        placeholder="Company Name *"
        value={form.name}
        onChange={handleChange}
        className={inputClass}
      />
      <input
        type="text"
        name="role"
        placeholder="Role / Position *"
        value={form.role}
        onChange={handleChange}
        className={inputClass}
      />
      <div className="grid grid-cols-2 gap-3">
        <select
          name="status"
          className={inputClass}
          onChange={handleChange}
          value={form.status}
        >
          {COMPANY_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <input
          name="appliedDate"
          type="date"
          value={form.appliedDate}
          className={inputClass}
          onChange={handleChange}
        />
      </div>

      <textarea
        name="notes"
        rows={3}
        placeholder="Notes (optional)"
        value={form.notes}
        className={inputClass}
        onChange={handleChange}
      />
      {children}
    </div>
  );
};

export default CompanyForm;
