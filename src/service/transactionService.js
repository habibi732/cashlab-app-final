import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";
import { db as firebaseDB } from "../firebase";

export async function saveTransaction({ from, to, amount, userName, avatar }) {
  try {
    const data = {
      from,
      to,
      amount,
      userName,
      avatar,
      date: Date.now(), // fecha en ms
    };

    const docRef = await addDoc(collection(firebaseDB, "transactions"), data);
    return docRef.id;
  } catch (error) {
    console.error("Error saving transaction:", error);
    return null;
  }
}

export async function getTransactions(limit = 10) {
  try {
    const q = query(
      collection(firebaseDB, "transactions"),
      orderBy("date", "desc")
    );
    const snapshot = await getDocs(q);

    return snapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() }))
      .slice(0, limit); // solo los primeros `limit`
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return [];
  }
}
