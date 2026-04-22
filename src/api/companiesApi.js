const COMPANIES_KEY = "interview_companies";
const defaultCompanies = [
  {
    id: 1,
    name: "Google",
    role: "Frontend Developer",
    status: "Interview",
    appliedDate: "2024-01-10",
    notes: "Phone screen done, onsite scheduled.",
  },
  {
    id: 2,
    name: "Meta",
    role: "React Developer",
    status: "Applied",
    appliedDate: "2024-01-15",
    notes: "Applied via referral.",
  },
  {
    id: 3,
    name: "Amazon",
    role: "UI Engineer",
    status: "Rejected",
    appliedDate: "2024-01-05",
    notes: "Failed DSA round.",
  },
  {
    id: 4,
    name: "Netflix",
    role: "Senior Frontend",
    status: "Offered",
    appliedDate: "2023-12-20",
    notes: "Offer received! Deciding.",
  },
  {
    id: 5,
    name: "Microsoft",
    role: "Software Engineer",
    status: "Applied",
    appliedDate: "2024-01-18",
    notes: "",
  },
];

const getCompanies = () => {
  try {
    const stored = localStorage.getItem(COMPANIES_KEY);
    if (stored) return JSON.parse(stored);
    localStorage.setItem(COMPANIES_KEY, JSON.stringify(defaultCompanies));
    return defaultCompanies;
  } catch {
    return defaultCompanies;
  }
};

const saveCompanies = (companies) => {
  localStorage.setItem(COMPANIES_KEY, JSON.stringify(companies));
};

export const fetchCompanies = () =>
  new Promise((resolve) => setTimeout(() => resolve(getCompanies()), 300));

export const createCompany = (data) =>
  new Promise((resolve) => {
    setTimeout(() => {
      const companies = getCompanies();
      const newC = { ...data, id: Date.now() };
      const updated = [...companies, newC];
      saveCompanies(updated);
      resolve(newC);
    }, 300);
  });

export const updateCompany = (updated) =>
  new Promise((resolve) => {
    setTimeout(() => {
      const companies = getCompanies();
      const updatedCompanies = companies.map((c) =>
        c.id === updated.id ? updated : c,
      );
      saveCompanies(updatedCompanies);
      resolve(updated);
    }, 300);
  });

export const deleteCompany = (id) =>
  new Promise((resolve) => {
    setTimeout(() => {
      const companies = getCompanies();
      const updatedCompanies = companies.filter((c) => c.id !== id);
      saveCompanies(updatedCompanies);
      resolve(id);
    }, 300);
  });
