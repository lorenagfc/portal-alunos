import { useEffect, useState } from "react";
import type { Student } from "../types/Student";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";
import {
  addStudent,
  deleteStudent,
  getStudents,
  updateStudent,
} from "../services/studentService";

function Home() {
  const [students, setStudents] = useState<Student[]>([]);
  const [studentToEdit, setStudentToEdit] = useState<Student | null>(null);

  const fetchStudents = async () => {
    const studentsData = await getStudents();

    const sortedStudents = [...studentsData].sort((a, b) =>
        a.name.localeCompare(b.name)
    );

    setStudents(sortedStudents);
  };

  useEffect(() => {
    const loadStudents = async () => {
      const studentsData = await getStudents();
      setStudents(studentsData);
    };

    loadStudents();
  }, []);

  const handleAddStudent = async (student: Student) => {
    await addStudent(student);
    fetchStudents();
  };

  const handleDeleteStudent = async (id: string) => {
    const confirmDelete = window.confirm(
      "Tem certeza que deseja deletar esse aluno?"
    );

    if (!confirmDelete) return;

    await deleteStudent(id);
    fetchStudents();
  };

  const handleEditStudent = (student: Student) => {
    setStudentToEdit(student);
  };

  const handleCancelEdit = () => {
    setStudentToEdit(null);
  };

  const handleUpdateStudent = async (updatedStudent: Student) => {
    if (!studentToEdit?.id) return;

    await updateStudent(studentToEdit.id, updatedStudent);
    setStudentToEdit(null);
    fetchStudents();
  };

  return (
    <div className="min-h-screen bg-[#ffc629] flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-xl">
        <h1 className="text-2xl font-bold mb-4 text-center text-[#1d1934]">
          Portal de Gestão de Alunos
        </h1>

        <StudentForm
          key={studentToEdit?.id ?? "new"}
          onAddStudent={handleAddStudent}
          onUpdateStudent={handleUpdateStudent}
          studentToEdit={studentToEdit}
          onCancelEdit={handleCancelEdit}
        />

        <StudentList
          students={students}
          onDeleteStudent={handleDeleteStudent}
          onEditStudent={handleEditStudent}
          studentToEdit={studentToEdit}
        />
      </div>
    </div>
  );
}

export default Home;