import { db } from "../firebase";
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";

const contactsRef = collection(db, "contacts");

// Crear contacto
export async function addContact(contact) {
  return await addDoc(contactsRef, contact);
}

// Obtener todos los contactos
export async function getContacts() {
  const snapshot = await getDocs(contactsRef);
  return snapshot.docs.map((docu) => ({ id: docu.id, ...docu.data() }));
}

// Eliminar un contacto
export async function deleteContact(id) {
  return await deleteDoc(doc(db, "contacts", id));
}
