import { useState } from "react";
import type { Student } from "../types/Student";

type Props = {
  onAddStudent: (student: Student) => void;
  onUpdateStudent: (student: Student) => void;
  onCancelEdit: () => void;
  studentToEdit: Student | null;
};

function StudentForm({
  onAddStudent,
  onUpdateStudent,
  onCancelEdit,
  studentToEdit,
}: Props) {
  const [name, setName] = useState(studentToEdit?.name ?? "");
  const [email, setEmail] = useState(studentToEdit?.email ?? "");
  const [age, setAge] = useState<number | "">(studentToEdit?.age ?? "");
  const [course, setCourse] = useState(studentToEdit?.course ?? "");

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  const validateEmail = (email: string) => {
    const regex = /\S+@\S+\.\S+/;
    return regex.test(email);
  };

  const validateForm = () => {
    const newErrors = {
      name: "",
      email: "",
      age: "",
      course: "",
    };

    if (!name.trim()) {
      newErrors.name = "Nome é obrigatório";
    }

    if (!email.trim()) {
      newErrors.email = "Email é obrigatório";
    } else if (!validateEmail(email)) {
      newErrors.email = "Email inválido";
    }

    if (age === "") {
      newErrors.age = "Idade é obrigatória";
    } else if (age <= 0) {
      newErrors.age = "Idade deve ser maior que zero";
    }

    if (!course.trim()) {
      newErrors.course = "Curso é obrigatório";
    }

    setErrors(newErrors);

    return (
      !newErrors.name &&
      !newErrors.email &&
      !newErrors.age &&
      !newErrors.course
    );
  };

  const handleSubmit = () => {
    const isValid = validateForm();
    if (!isValid) return;

    const newStudent: Student = {
      name,
      email,
      age: Number(age),
      course,
    };

    if (studentToEdit) {
      onUpdateStudent(newStudent);
      setSuccessMessage("Aluno atualizado com sucesso!");
    } else {
      onAddStudent(newStudent);
      setSuccessMessage("Aluno adicionado com sucesso!");
    }

    setName("");
    setEmail("");
    setAge("");
    setCourse("");

    setErrors({
      name: "",
      email: "",
      age: "",
      course: "",
    });

    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);
  };

  const courseOptions = [
    "Administração",
    "ADS",
    "Ciência da Computação",
    "Design",
    "Direito",
    "Engenharia",
    "Marketing",
    "Pedagogia",
    "Sistemas de Informação",
  ];

  return (
    <div className="space-y-3 mb-4">

      {successMessage && (
        <div className="bg-green-100 border border-green-500 p-3 rounded">
          <p className="text-green-700 text-sm font-medium">
            {successMessage}
          </p>
        </div>
      )}

      <div>
        <input
          className="w-full border p-2 rounded"
          placeholder="Nome"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setErrors({ ...errors, name: "" });
          }}
        />
        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name}</p>
        )}
      </div>

      <div>
        <input
          className="w-full border p-2 rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setErrors({ ...errors, email: "" });
          }}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email}</p>
        )}
      </div>

      <div>
        <input
          type="number"
          className="w-full border p-2 rounded"
          placeholder="Idade"
          value={age}
          onChange={(e) => {
            setAge(e.target.value === "" ? "" : Number(e.target.value));
            setErrors({ ...errors, age: "" });
          }}
        />
        {errors.age && (
          <p className="text-red-500 text-sm">{errors.age}</p>
        )}
      </div>

      <div>
        <select
          className="w-full border p-2 rounded"
          value={course}
          onChange={(e) => {
            setCourse(e.target.value);
            setErrors({ ...errors, course: "" });
          }}
        >
          <option value="">Selecione um curso</option>

          {courseOptions.map((courseOption) => (
            <option key={courseOption} value={courseOption}>
              {courseOption}
            </option>
          ))}
        </select>

        {errors.course && (
          <p className="text-red-500 text-sm">{errors.course}</p>
        )}
      </div>

      <button
        className="w-full bg-[#1d1934] text-white p-2 rounded hover:bg-[#2a2450] transition duration-200 cursor-pointer"
        onClick={handleSubmit}
      >
        {studentToEdit ? "Salvar edição" : "Adicionar"}
      </button>

      {studentToEdit && (
        <button
          className="w-full bg-gray-300 text-black p-2 rounded hover:bg-gray-400 transition duration-200 cursor-pointer"
          onClick={onCancelEdit}
        >
          Cancelar edição
        </button>
      )}

    </div>
  );
}

export default StudentForm;