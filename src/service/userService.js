import { db } from "../firebase";
import { doc, getDoc, setDoc, collection, getDocs } from "firebase/firestore";

const MAX_AVATAR = 70;

// Obtener todos los avatares usados actualmente
async function getUsedAvatars() {
  const snapshot = await getDocs(collection(db, "users"));
  const used = snapshot.docs.map(d => {
    const url = d.data().avatar || "";
    const match = url.match(/img=(\d+)/);
    return match ? parseInt(match[1], 10) : null;
  });
  return used.filter(Boolean);
}

// Crear usuario si no existe
export async function getOrCreateUser(cashtag) {
  const cleanTag = cashtag.replace("$", "").toLowerCase();
  const ref = doc(db, "users", cleanTag);
  const snap = await getDoc(ref);

  if (snap.exists()) return snap.data(); // Usuario ya existe

  // Elegir un avatar no usado
  const used = await getUsedAvatars();
  let avatarNum = 1;
  for (let i = 1; i <= MAX_AVATAR; i++) {
    if (!used.includes(i)) {
      avatarNum = i;
      break;
    }
  }

  const newUser = {
    cashtag: cleanTag,
    name: cleanTag.charAt(0).toUpperCase() + cleanTag.slice(1),
    avatar: `https://i.pravatar.cc/150?img=${avatarNum}`,
    createdAt: Date.now(),
  };

  await setDoc(ref, newUser);
  return newUser;
}
