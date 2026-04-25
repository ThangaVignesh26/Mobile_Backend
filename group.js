import { db, auth } from './firebase-config.js';

import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Create group
export async function createGroup(name, members) {
  await addDoc(collection(db, "groups"), {
    groupName: name,
    members: members,
    createdBy: auth.currentUser.uid
  });
}

// Load groups
export async function loadGroups() {
  const snapshot = await getDocs(collection(db, "groups"));
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}