import { createGroup, loadGroups } from './group.js';
import { addExpense, loadExpenses, calculateBalances } from './expense.js';

import { auth } from './firebase-config.js';
import { signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "index.html";
  }
});

window.logout = async () => {
  await signOut(auth);
  alert("Logged out!");
  window.location.href = "index.html";
};
// CREATE GROUP
window.createGroup = async () => {
  const name = document.getElementById("groupName").value;
  const members = document.getElementById("members").value.split(",");

  await createGroup(name, members);
  loadGroupUI();
};

// LOAD GROUPS
async function loadGroupUI() {
  const groups = await loadGroups();
  const list = document.getElementById("groupList");
  list.innerHTML = "";

  groups.forEach(g => {
    const li = document.createElement("li");
    li.innerText = `${g.groupName} (ID: ${g.id})`;
    list.appendChild(li);
  });
}

// ADD EXPENSE
window.addExpense = async () => {
  const title = document.getElementById("title").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const groupId = document.getElementById("groupId").value;
  const people = document.getElementById("people").value.split(",");

  await addExpense(title, amount, groupId, people);

  loadExpenseUI();
};

// LOAD EXPENSES + BALANCES
async function loadExpenseUI() {
  const expenses = await loadExpenses();
  const list = document.getElementById("expenseList");
  list.innerHTML = "";

  // Show expenses
  expenses.forEach(e => {
    const li = document.createElement("li");
    li.innerText = `${e.title} - ₹${e.amount}`;
    list.appendChild(li);
  });

  // Show balances
  const balances = calculateBalances(expenses);

  const title = document.createElement("h3");
  title.innerText = "Balances";
  list.appendChild(title);

  for (let user in balances) {
    const li = document.createElement("li");

    if (balances[user] > 0) {
      li.innerText = `${user} gets ₹${balances[user]}`;
    } else {
      li.innerText = `${user} owes ₹${Math.abs(balances[user])}`;
    }

    list.appendChild(li);
  }
}

// INIT
loadGroupUI();
loadExpenseUI();