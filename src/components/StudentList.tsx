import type { Student } from "../types/Student";

type Props = {
  students: Student[];
  onDeleteStudent: (id: string) => void;
  onEditStudent: (student: Student) => void;
  studentToEdit: Student | null;
};

function StudentList({
  students,
  onDeleteStudent,
  onEditStudent,
  studentToEdit,
}: Props) {
  return (
    <ul className="space-y-2">
      {students.map((student) => {
        const isEditing = studentToEdit?.id === student.id;

        return (
          <li
            key={student.id}
            className={`flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center p-3 rounded border transition ${
              isEditing
                ? "bg-yellow-100 border-yellow-500"
                : "bg-gray-50 border-gray-200"
            }`}
          >
            <div>
              <p className="font-semibold">
                {student.name}
                {isEditing && (
                  <span className="ml-2 text-sm text-yellow-700 font-medium">
                    (Editando)
                  </span>
                )}
              </p>

              <p className="text-sm text-gray-600">
                {student.email} • {student.age} anos • {student.course}
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
              <button
                className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500 transition duration-200 cursor-pointer"
                onClick={() => onEditStudent(student)}
              >
                Editar
              </button>

              <button
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition duration-200 cursor-pointer"
                onClick={() => student.id && onDeleteStudent(student.id)}
              >
                Deletar
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default StudentList;