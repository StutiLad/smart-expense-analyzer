// 1. Primitive values
const userName = "Stuti";
const baseCurrency = "INR";
let monthlyBudget = 15000;

// 2. Array of Objects (same shape as JSON documents in MongoDB!)
const expenses = [
  {
    id: 1,
    title: "Groceries",
    category: "Food",
    amount: 1800,
    date: "2026-12-01",
  },
  {
    id: 2,
    title: "Gym Membership",
    category: "Fitness",
    amount: 2500,
    date: "2026-12-02",
  },
  {
    id: 3,
    title: "Coffee & Snacks",
    category: "Food",
    amount: 350,
    date: "2026-12-03",
  },
  {
    id: 4,
    title: "Internet Bill",
    category: "Utilities",
    amount: 999,
    date: "2026-12-04",
  },
  {
    id: 5,
    title: "Running Shoes",
    category: "Fitness",
    amount: 3200,
    date: "2026-12-05",
  },
];

// 3. Mutating a const array is allowed (we aren't reassigning the variable)
expenses.push({
  id: 6,
  title: "Movie Night",
  category: "Entertainment",
  amount: 600,
  date: "2026-12-05",
});

console.log(`Expense Tracker for ${userName} (${baseCurrency})`);
console.log(`Monthly Budget: ${monthlyBudget}`);
console.log(`Total Transactions Logged: ${expenses.length}`);
