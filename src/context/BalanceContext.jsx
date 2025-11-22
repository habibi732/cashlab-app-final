import { createContext, useContext, useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

const BalanceContext = createContext();

export function BalanceProvider({ children }) {
  const [balance, setBalance] = useState(null);
  const USER_ID = "lab-user-001"; // ID fijo para tu laboratorio
  const userRef = doc(db, "users", USER_ID);

  // 🔥 1. Cargar balance desde Firebase al iniciar la app
  useEffect(() => {
    async function loadBalance() {
      const snapshot = await getDoc(userRef);

      if (snapshot.exists()) {
        setBalance(snapshot.data().balance);
      } else {
        // Si no existe, crearlo con balance inicial 0
        await setDoc(userRef, { balance: 0 });
        setBalance(0);
      }
    }

    loadBalance();
  }, []);

  // 🔥 2. Función para añadir dinero
  async function addMoney(amount) {
    const newBalance = balance + amount;

    await updateDoc(userRef, { balance: newBalance });
    setBalance(newBalance);
  }

  // 🔥 3. Función para restar dinero
  async function subtractMoney(amount) {
    const newBalance = balance - amount;

    await updateDoc(userRef, { balance: newBalance });
    setBalance(newBalance);
  }

  return (
    <BalanceContext.Provider
      value={{ balance, setBalance, addMoney, subtractMoney }}
    >
      {children}
    </BalanceContext.Provider>
  );
}

export function useBalance() {
  return useContext(BalanceContext);
}
