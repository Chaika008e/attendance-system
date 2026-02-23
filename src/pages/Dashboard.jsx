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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-gray-500 mt-2 text-lg">ระบบจัดการข้อมูล</p>
            </div>
            <div className="flex items-center gap-3 text-blue-700 bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-3 rounded-xl shadow-sm border border-blue-100">
              <Clock className="w-6 h-6" />
              <div className="text-right">
                <div className="font-semibold text-lg">{formatTime(currentTime)}</div>
                <div className="text-sm text-gray-600">{formatDate(currentTime)}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-3 mb-6">
          {["students", "teachers", "subjects"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 rounded-xl font-semibold transition-all duration-200 ${
                activeTab === tab
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-300 scale-105"
                  : "bg-white text-gray-700 hover:shadow-md hover:scale-102 border border-gray-200"
              }`}
            >
              {tab === "students" && "👨‍🎓 นักศึกษา"}
              {tab === "teachers" && "👨‍🏫 อาจารย์"}
              {tab === "subjects" && "📚 รายวิชา"}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
            <input
              className="pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl w-full focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
              placeholder="🔍 ค้นหา..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* STUDENTS */}
          {activeTab === "students" && (
            <>
              <form onSubmit={submitStudent} className="grid grid-cols-5 gap-3 mb-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200">
                {["id", "name", "email", "major", "year"].map((f) => (
                  <input
                    key={f}
                    placeholder={f.toUpperCase()}
                    value={studentForm[f]}
                    onChange={(e) =>
                      setStudentForm({ ...studentForm, [f]: e.target.value })
                    }
                    className="border-2 border-gray-200 px-4 py-2 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
                  />
                ))}
                <button className="col-span-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg py-3 font-semibold hover:shadow-lg hover:scale-105 transition-all">
                  💾 บันทึก
                </button>
              </form>

              <div className="space-y-2">
                {students.filter((s) => filter(s.id) || filter(s.name)).map((s) => (
                  <div key={s.id} className="flex justify-between items-center border-2 border-gray-100 hover:border-blue-300 rounded-lg p-4 hover:shadow-md transition-all bg-gradient-to-r from-white to-gray-50">
                    <div>
                      <span className="font-semibold text-blue-600">{s.id}</span>
                      <span className="mx-2">•</span>
                      <span className="font-medium">{s.name}</span>
                      <span className="text-gray-500 text-sm ml-4">({s.major} ปี {s.year})</span>
                    </div>
                    <div className="flex gap-3">
                      <Edit 
                        onClick={() => editStudent(s)} 
                        className="w-5 h-5 text-blue-600 cursor-pointer hover:scale-125 transition-all"
                      />
                      <Trash2 
                        onClick={() => deleteStudent(s.id)} 
                        className="w-5 h-5 text-red-500 cursor-pointer hover:scale-125 transition-all"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* TEACHERS */}
          {activeTab === "teachers" && (
            <>
              <form onSubmit={submitTeacher} className="grid grid-cols-3 gap-3 mb-6 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
                {["id", "name", "email"].map((f) => (
                  <input
                    key={f}
                    placeholder={f.toUpperCase()}
                    value={teacherForm[f]}
                    onChange={(e) =>
                      setTeacherForm({ ...teacherForm, [f]: e.target.value })
                    }
                    className="border-2 border-gray-200 px-4 py-2 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all outline-none"
                  />
                ))}
                <button className="col-span-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg py-3 font-semibold hover:shadow-lg hover:scale-105 transition-all">
                  💾 บันทึก
                </button>
              </form>

              <div className="space-y-2">
                {teachers.filter((t) => filter(t.id) || filter(t.name)).map((t) => (
                  <div key={t.id} className="flex justify-between items-center border-2 border-gray-100 hover:border-green-300 rounded-lg p-4 hover:shadow-md transition-all bg-gradient-to-r from-white to-gray-50">
                    <div>
                      <span className="font-semibold text-green-600">{t.id}</span>
                      <span className="mx-2">•</span>
                      <span className="font-medium">{t.name}</span>
                    </div>
                    <div className="flex gap-3">
                      <Edit 
                        onClick={() => editTeacher(t)} 
                        className="w-5 h-5 text-green-600 cursor-pointer hover:scale-125 transition-all"
                      />
                      <Trash2 
                        onClick={() => deleteTeacher(t.id)} 
                        className="w-5 h-5 text-red-500 cursor-pointer hover:scale-125 transition-all"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* SUBJECTS */}
          {activeTab === "subjects" && (
            <>
              <form onSubmit={submitSubject} className="grid grid-cols-4 gap-3 mb-6 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
                {["id", "name", "credits", "teacher"].map((f) => (
                  <input
                    key={f}
                    placeholder={f.toUpperCase()}
                    value={subjectForm[f]}
                    onChange={(e) =>
                      setSubjectForm({ ...subjectForm, [f]: e.target.value })
                    }
                    className="border-2 border-gray-200 px-4 py-2 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
                  />
                ))}
                <button className="col-span-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg py-3 font-semibold hover:shadow-lg hover:scale-105 transition-all">
                  💾 บันทึก
                </button>
              </form>

              <div className="space-y-2">
                {subjects.filter((s) => filter(s.id) || filter(s.name)).map((s) => (
                  <div key={s.id} className="flex justify-between items-center border-2 border-gray-100 hover:border-purple-300 rounded-lg p-4 hover:shadow-md transition-all bg-gradient-to-r from-white to-gray-50">
                    <div>
                      <span className="font-semibold text-purple-600">{s.id}</span>
                      <span className="mx-2">•</span>
                      <span className="font-medium">{s.name}</span>
                      <span className="text-gray-500 text-sm ml-4">({s.credits} หน่วยกิต)</span>
                    </div>
                    <div className="flex gap-3">
                      <Edit 
                        onClick={() => editSubject(s)} 
                        className="w-5 h-5 text-purple-600 cursor-pointer hover:scale-125 transition-all"
                      />
                      <Trash2 
                        onClick={() => deleteSubject(s.id)} 
                        className="w-5 h-5 text-red-500 cursor-pointer hover:scale-125 transition-all"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}