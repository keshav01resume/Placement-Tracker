// Seed data to make the dashboard look alive on first run
export const subjects = [
  { key: "DSA", total: 300 },
  { key: "Aptitude", total: 100 },
  { key: "DBMS", total: 60 },
  { key: "OS", total: 50 },
  { key: "CN", total: 40 },
];

export const weeklySolved = [
  { week: "W1", solved: 18 },
  { week: "W2", solved: 26 },
  { week: "W3", solved: 22 },
  { week: "W4", solved: 35 },
  { week: "W5", solved: 28 },
  { week: "W6", solved: 40 },
  { week: "W7", solved: 33 },
  { week: "W8", solved: 44 },
];

export const companies = [
  { id: 1, name: "Google", role: "SWE", status: "Applied" },
  { id: 2, name: "Amazon", role: "SDE-1", status: "Online Assessment" },
  { id: 3, name: "Microsoft", role: "Software Engineer", status: "Interview Scheduled" },
  { id: 4, name: "Flipkart", role: "SDE Intern", status: "Wishlist" },
  { id: 5, name: "PhonePe", role: "Frontend Engineer", status: "Applied" },
];

export const schedule = [
  { id: 1, title: "Google OA", date: "2025-09-20", notes: "Revise graphs + DP" },
  { id: 2, title: "Amazon Phone Screen", date: "2025-09-27", notes: "System design basics" },
  { id: 3, title: "Microsoft Interview", date: "2025-10-02", notes: "Projects + DSA" },
];

export const notes = [
  { id: 1, title: "DBMS", content: "Indexes, Normalization (1NF-3NF), Transactions (ACID), Joins." },
  { id: 2, title: "OS", content: "Processes vs Threads, Scheduling (RR, SJF), Deadlocks, Semaphores." },
  { id: 3, title: "CN", content: "TCP vs UDP, OSI layers, DNS, HTTP/HTTPS." }
];

export const achievements = [
  { id: 1, label: "Contest Streak 4 weeks", date: "2025-08-15" },
  { id: 2, label: "Solved 300 DSA", date: "2025-09-01" },
  { id: 3, label: "Top 1% in CodeKaze", date: "2024-03-21" }
];
