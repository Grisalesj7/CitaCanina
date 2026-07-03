import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from "../firebase/config"; // El "../" le dice que suba un nivel de carpeta

export const crearCita = async (cita) => {
  return await addDoc(collection(db, "citas"), cita);
};

export const obtenerCitas = async () => {
  const querySnapshot = await getDocs(collection(db, "citas"));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const borrarCita = async (id) => {
  return await deleteDoc(doc(db, "citas", id)); // Función para borrar
};