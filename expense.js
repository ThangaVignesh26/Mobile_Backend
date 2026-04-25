import { db, auth } from './firebase-config.js';

import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// ✅ ADD EXPENSE (FINAL CLEAN VERSION)
export async function addExpense(title, amount, groupId, people) {
  const cleanPeople = people.map(p => p.trim()).filter(p => p !== "");

  // Ensure current user is included
  if (!cleanPeople.includes(auth.currentUser.email)) {
    cleanPeople.push(auth.currentUser.email);
  }

  const splitAmount = amount / cleanPeople.length;

  await addDoc(collection(db, "expenses"), {
    title,
    amount,
    groupId,
    paidBy: auth.currentUser.email,   // ✅ use email (NOT UID)
    people: cleanPeople,              // ✅ store participants
    splitAmount,
    timestamp: Date.now()
  });
  console.log("NEW FUNCTION RUNNING", people);
}


// ✅ LOAD EXPENSES
export async function loadExpenses() {
  const snapshot = await getDocs(collection(db, "expenses"));
  return snapshot.docs.map(doc => doc.data());
}


// ✅ CALCULATE BALANCES (SAFE + CORRECT)
export function calculateBalances(expenses) {
  let balances = {};

  expenses.forEach(exp => {

    // Skip invalid / old data
    if (!exp.people || !exp.paidBy) return;

    const paidBy = exp.paidBy;
    const split = exp.splitAmount;

    exp.people.forEach(person => {
      if (person !== paidBy) {
        balances[person] = (balances[person] || 0) - split;
        balances[paidBy] = (balances[paidBy] || 0) + split;
      }
    });
  });

  return balances;
}