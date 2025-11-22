import { db } from "../firebase";
import { collection, addDoc, getDocs, query, orderBy, limit } from "firebase/firestore";

const searchesRef = collection(db, "recentSearches");

// Guardar búsqueda
export async function addSearch(term) {
  return await addDoc(searchesRef, {
    term,
    createdAt: new Date(),
  });
}

// Obtener últimas 10
export async function getRecentSearches() {
  const q = query(searchesRef, orderBy("createdAt", "desc"), limit(10));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docu) => ({ id: docu.id, ...docu.data() }));
}
