import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase/config";
import type { Student } from "../types/Student";

const studentsCollection = collection(db, "students");

export const getStudents = async (): Promise<Student[]> => {
  const data = await getDocs(studentsCollection);

  return data.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Student[];
};

export const addStudent = async (student: Student) => {
  await addDoc(studentsCollection, student);
};

export const deleteStudent = async (id: string) => {
  const studentDoc = doc(db, "students", id);
  await deleteDoc(studentDoc);
};

export const updateStudent = async (id: string, student: Student) => {
  const studentDoc = doc(db, "students", id);

  await updateDoc(studentDoc, {
    name: student.name,
    email: student.email,
    age: student.age,
    course: student.course,
  });
};