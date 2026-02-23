import React, { useState, useEffect } from "react";
import { Search, Edit, Trash2, Clock } from "lucide-react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("students");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [searchTerm, setSearchTerm] = useState("");

  /* ================= STUDENTS ================= */
  const [students, setStudents] = useState([
    { id: "S001", name: "สมชาย ใจดี", email: "student@mail.com", major: "IT", year: "1" },
  ]);
  const [studentForm, setStudentForm] = useState({
    id: "",
    name: "",
    email: "",
    major: "",
    year: "",
  });

  /* ================= TEACHERS ================= */
  const [teachers, setTeachers] = useState([
    { id: "T001", name: "อ.มีรนล", email: "teacher@mail.com" },
  ]);
  const [teacherForm, setTeacherForm] = useState({
    id: "",
    name: "",
    email: "",
  });

  /* ================= SUBJECTS ================= */
  const [subjects, setSubjects] = useState([
    { id: "CS101", name: "Programming", credits: "3", teacher: "อ.มีรนล" },
  ]);
  const [subjectForm, setSubjectForm] = useState({
    id: "",
    name: "",
    credits: "",
    teacher: "",
  });

  /* ================= CLOCK ================= */
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) =>
    date.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  const formatDate = (date) =>
    date.toLocaleDateString("th-TH", {
      year: "numeric",
      month: "long",
      day: "numeric",
      weekday: "long",
    });

  /* ================= STUDENT FN ================= */
  const submitStudent = (e) => {
    e.preventDefault();
    if (!studentForm.id) return;
    setStudents([...students, studentForm]);
    setStudentForm({ id: "", name: "", email: "", major: "", year: "" });
  };

  const editStudent = (s) => {
    setStudentForm(s);
    setStudents(students.filter((x) => x.id !== s.id));
  };

  const deleteStudent = (id) => {
    if (confirm("ลบข้อมูลหรือไม่?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  /* ================= TEACHER FN ================= */
  const submitTeacher = (e) => {
    e.preventDefault();
    if (!teacherForm.id) return;
    setTeachers([...teachers, teacherForm]);
    setTeacherForm({ id: "", name: "", email: "" });
  };

  const editTeacher = (t) => {
    setTeacherForm(t);
    setTeachers(teachers.filter((x) => x.id !== t.id));
  };

  const deleteTeacher = (id) => {
    if (confirm("ลบข้อมูลหรือไม่?")) {
      setTeachers(teachers.filter((t) => t.id !== id));
    }
  };

  /* ================= SUBJECT FN ================= */
  const submitSubject = (e) => {
    e.preventDefault();
    if (!subjectForm.id) return;
    setSubjects([...subjects, subjectForm]);
    setSubjectForm({ id: "", name: "", credits: "", teacher: "" });
  };

  const editSubject = (s) => {
    setSubjectForm(s);
    setSubjects(subjects.filter((x) => x.id !== s.id));
  };

  const deleteSubject = (id) => {
    if (confirm("ลบข้อมูลหรือไม่?")) {
      setSubjects(subjects.filter((s) => s.id !== id));
    }
  };

  /* ================= FILTER ================= */
  const filter = (text) => text.toLowerCase().includes(searchTerm.toLowerCase());

  /* ================= UI ================= */
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-600 mb-4">ระบบจัดการข้อมูล</p>
          <div className="flex items-center gap-2 text-blue-600 bg-blue-50 px-4 py-2 rounded-lg w-fit">
            <Clock className="w-5 h-5" />
            {formatDate(currentTime)} | {formatTime(currentTime)}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {["students", "teachers", "subjects"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg ${
                activeTab === tab ? "bg-blue-600 text-white" : "bg-white"
              }`}
            >
              {tab === "students" && "นักศึกษา"}
              {tab === "teachers" && "อาจารย์"}
              {tab === "subjects" && "รายวิชา"}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              className="pl-10 pr-4 py-2 border rounded w-full"
              placeholder="ค้นหา..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* STUDENTS */}
          {activeTab === "students" && (
            <>
              <form onSubmit={submitStudent} className="grid grid-cols-5 gap-2 mb-4">
                {["id", "name", "email", "major", "year"].map((f) => (
                  <input
                    key={f}
                    placeholder={f}
                    value={studentForm[f]}
                    onChange={(e) =>
                      setStudentForm({ ...studentForm, [f]: e.target.value })
                    }
                    className="border px-2 py-1 rounded"
                  />
                ))}
                <button className="col-span-5 bg-blue-600 text-white rounded py-2">
                  บันทึก
                </button>
              </form>

              {students.filter((s) => filter(s.id) || filter(s.name)).map((s) => (
                <div key={s.id} className="flex justify-between border-b py-2">
                  {s.id} - {s.name}
                  <div className="flex gap-2">
                    <Edit onClick={() => editStudent(s)} />
                    <Trash2 onClick={() => deleteStudent(s.id)} />
                  </div>
                </div>
              ))}
            </>
          )}

          {/* TEACHERS */}
          {activeTab === "teachers" && (
            <>
              <form onSubmit={submitTeacher} className="grid grid-cols-3 gap-2 mb-4">
                {["id", "name", "email"].map((f) => (
                  <input
                    key={f}
                    placeholder={f}
                    value={teacherForm[f]}
                    onChange={(e) =>
                      setTeacherForm({ ...teacherForm, [f]: e.target.value })
                    }
                    className="border px-2 py-1 rounded"
                  />
                ))}
                <button className="col-span-3 bg-blue-600 text-white rounded py-2">
                  บันทึก
                </button>
              </form>

              {teachers.filter((t) => filter(t.id) || filter(t.name)).map((t) => (
                <div key={t.id} className="flex justify-between border-b py-2">
                  {t.id} - {t.name}
                  <div className="flex gap-2">
                    <Edit onClick={() => editTeacher(t)} />
                    <Trash2 onClick={() => deleteTeacher(t.id)} />
                  </div>
                </div>
              ))}
            </>
          )}

          {/* SUBJECTS */}
          {activeTab === "subjects" && (
            <>
              <form onSubmit={submitSubject} className="grid grid-cols-4 gap-2 mb-4">
                {["id", "name", "credits", "teacher"].map((f) => (
                  <input
                    key={f}
                    placeholder={f}
                    value={subjectForm[f]}
                    onChange={(e) =>
                      setSubjectForm({ ...subjectForm, [f]: e.target.value })
                    }
                    className="border px-2 py-1 rounded"
                  />
                ))}
                <button className="col-span-4 bg-blue-600 text-white rounded py-2">
                  บันทึก
                </button>
              </form>

              {subjects.filter((s) => filter(s.id) || filter(s.name)).map((s) => (
                <div key={s.id} className="flex justify-between border-b py-2">
                  {s.id} - {s.name}
                  <div className="flex gap-2">
                    <Edit onClick={() => editSubject(s)} />
                    <Trash2 onClick={() => deleteSubject(s.id)} />
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
