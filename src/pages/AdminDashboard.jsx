import "./../styles/dashboard.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaChalkboardTeacher,
  FaUserGraduate,
  FaMapMarkerAlt,
  FaBook,
  FaEdit,
  FaTrash,
  FaChartBar,
} from "react-icons/fa";

import FormModal from "../components/FormModal";

function AdminDashboard() {
  const navigate = useNavigate();

  const [activePage, setActivePage] = useState("students");

  const [lecturers, setLecturers] = useState(
    JSON.parse(localStorage.getItem("lecturers")) || []
  );

  const [students, setStudents] = useState(
    JSON.parse(localStorage.getItem("students")) || []
  );

  const [classrooms, setClassrooms] = useState(
    JSON.parse(localStorage.getItem("classrooms")) || []
  );

  const [search, setSearch] = useState("");
  const [searchClass, setSearchClass] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    localStorage.setItem("lecturers", JSON.stringify(lecturers));
  }, [lecturers]);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("classrooms", JSON.stringify(classrooms));
  }, [classrooms]);

  const filteredLecturers = lecturers.filter((l) =>
    l.name?.toLowerCase().includes(search.toLowerCase())
  );

  const filteredStudents = students.filter((s) =>
    s.name?.toLowerCase().includes(search.toLowerCase())
  );

  const filteredClassrooms = classrooms.filter((c) =>
    c.name?.toLowerCase().includes(searchClass.toLowerCase())
  );

  const handleSave = (data) => {
    if (modalType === "lecturer") {
      const fullName = `${data.firstName} ${data.middleName} ${data.lastName}`;
      if (editData) {
        setLecturers(lecturers.map((l) =>
          l.id === editData.id ? { ...data, name: fullName, id: l.id } : l
        ));
      } else {
        setLecturers([...lecturers, { ...data, name: fullName, id: Date.now() }]);
      }
    }

    if (modalType === "classroom") {
      const newData = {
        ...data,
        lat: parseFloat(data.lat),
        lng: parseFloat(data.lng),
        radius: parseFloat(data.radius),
      };
      if (editData) {
        setClassrooms(classrooms.map((c) =>
          c.id === editData.id ? { ...newData, id: c.id } : c
        ));
      } else {
        setClassrooms([...classrooms, { ...newData, id: Date.now() }]);
      }
    }
  };

  const deleteLecturer = (id) =>
    setLecturers(lecturers.filter((l) => l.id !== id));

  const deleteStudent = (id) =>
    setStudents(students.filter((s) => s.id !== id));

  const deleteClassroom = (id) =>
    setClassrooms(classrooms.filter((c) => c.id !== id));

  // ✅ حساب إجمالي الكورسات
  const totalCourses = lecturers.reduce((sum, l) => {
    const c = JSON.parse(localStorage.getItem(`courses_${l.email}`)) || [];
    return sum + c.length;
  }, 0);

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">QR Attend</h2>

        <ul className="menu">
          <li
            className={activePage === "lecturers" ? "active" : ""}
            onClick={() => setActivePage("lecturers")}
          >
            <FaChalkboardTeacher /> Lecturers
          </li>

          <li
            className={activePage === "students" ? "active" : ""}
            onClick={() => setActivePage("students")}
          >
            <FaUserGraduate /> Students
          </li>

          <li
            className={activePage === "classrooms" ? "active" : ""}
            onClick={() => setActivePage("classrooms")}
          >
            <FaMapMarkerAlt /> Classrooms
          </li>

          {/* ✅ صفحة Reports جديدة */}
          <li
            className={activePage === "reports" ? "active" : ""}
            onClick={() => setActivePage("reports")}
          >
            <FaChartBar /> Reports
          </li>
        </ul>

        <div className="user-box">
          <div className="user-info">
            <div className="avatar">S</div>
            <div>
              <p>System Administrator</p>
              <span>Admin</span>
            </div>
          </div>
          <button className="logout-btn" onClick={() => navigate("/")}>
            Sign Out
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="main">
        <h1>Admin Dashboard</h1>

        {/* Cards */}
        <div className="cards">
          <div className="card">
            <FaChalkboardTeacher />
            <h2>{lecturers.length}</h2>
            <p>Lecturers</p>
          </div>
          <div className="card">
            <FaUserGraduate />
            <h2>{students.length}</h2>
            <p>Students</p>
          </div>
          <div className="card">
            <FaBook />
            <h2>{totalCourses}</h2>
            <p>Courses</p>
          </div>
          <div className="card">
            <FaMapMarkerAlt />
            <h2>{classrooms.length}</h2>
            <p>Classrooms</p>
          </div>
        </div>

        {/* ================= LECTURERS ================= */}
        {activePage === "lecturers" && (
          <div className="table-box">
            <div className="table-header">
              <h2>Manage Lecturers</h2>
              <button className="enroll-btn" onClick={() => { setModalType("lecturer"); setEditData(null); setOpenModal(true); }}>
                + Add Lecturer
              </button>
            </div>

            <input
              className="search"
              placeholder="Filter lecturers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Username</th>
                  <th>Courses</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLecturers.map((l) => {
                  const lCourses = JSON.parse(localStorage.getItem(`courses_${l.email}`)) || [];
                  return (
                    <tr key={l.id}>
                      <td>{l.name}</td>
                      <td>{l.email}</td>
                      <td>{l.username}</td>
                      <td>{lCourses.length} courses</td>
                      <td>
                        <FaEdit onClick={() => { setModalType("lecturer"); setEditData(l); setOpenModal(true); }} />
                        <FaTrash onClick={() => deleteLecturer(l.id)} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* ================= STUDENTS ================= */}
        {activePage === "students" && (
          <div className="table-box">
            <div className="table-header">
              <h2>Manage Students</h2>
            </div>

            <input
              className="search"
              placeholder="Filter students by name, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>SSIN</th>
                  <th>Section</th>
                  <th>Level</th>
                  <th>Department</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((s) => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>{s.email}</td>
                    <td>{s.ssin || "-"}</td>
                    <td>{s.section || "-"}</td>
                    <td>{s.level || "-"}</td>
                    <td>{s.department || "-"}</td>
                    <td>
                      <FaEdit />
                      <FaTrash onClick={() => deleteStudent(s.id)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ================= CLASSROOMS ================= */}
        {activePage === "classrooms" && (
          <div className="table-box">
            <div className="table-header">
              <h2>Manage Classrooms</h2>
              <button className="enroll-btn" onClick={() => { setModalType("classroom"); setEditData(null); setOpenModal(true); }}>
                + Add Classroom
              </button>
            </div>

            <input
              className="search"
              placeholder="Filter classrooms..."
              value={searchClass}
              onChange={(e) => setSearchClass(e.target.value)}
            />

            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Building</th>
                  <th>Coordinates</th>
                  <th>Radius</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredClassrooms.map((c) => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td>{c.building}</td>
                    <td>{c.lat}, {c.lng}</td>
                    <td>{c.radius}m</td>
                    <td>
                      <FaEdit onClick={() => { setModalType("classroom"); setEditData(c); setOpenModal(true); }} />
                      <FaTrash onClick={() => deleteClassroom(c.id)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ================= REPORTS ================= */}
        {activePage === "reports" && (
          <div>
            <div className="table-box" style={{ marginBottom: 20 }}>
              <h2>📊 Attendance Reports — All Lecturers</h2>
              <p style={{ color: "#64748b", marginBottom: 15 }}>
                Overview of all courses and student attendance across the system
              </p>
            </div>

            {lecturers.length === 0 ? (
              <div className="table-box">
                <p style={{ textAlign: "center", color: "#888", padding: 20 }}>
                  No lecturers added yet
                </p>
              </div>
            ) : (
              lecturers.map((lecturer) => {
                const lCourses = JSON.parse(localStorage.getItem(`courses_${lecturer.email}`)) || [];

                return (
                  <div key={lecturer.id} className="table-box" style={{ marginBottom: 20 }}>
                    {/* Lecturer Header */}
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      marginBottom: 15,
                      paddingBottom: 15,
                      borderBottom: "1px solid #e2e8f0"
                    }}>
                      <div style={{
                        width: 40,
                        height: 40,
                        background: "#2563eb",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontWeight: 700,
                      }}>
                        {lecturer.name?.[0]?.toUpperCase()}
                      </div>
                      <div>
                        <h3 style={{ margin: 0 }}>{lecturer.name}</h3>
                        <p style={{ margin: 0, color: "#64748b", fontSize: 13 }}>{lecturer.email}</p>
                      </div>
                      <div style={{ marginLeft: "auto", display: "flex", gap: 15 }}>
                        <span style={{ background: "#eff6ff", color: "#2563eb", padding: "4px 12px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>
                          {lCourses.length} Courses
                        </span>
                        <span style={{ background: "#f0fdf4", color: "#16a34a", padding: "4px 12px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>
                          {lCourses.reduce((sum, c) => {
                            const l = JSON.parse(localStorage.getItem(`lectures_${c.code}`)) || [];
                            return sum + l.length;
                          }, 0)} Lectures
                        </span>
                      </div>
                    </div>

                    {lCourses.length === 0 ? (
                      <p style={{ color: "#888", textAlign: "center", padding: 10 }}>No courses yet</p>
                    ) : (
                      lCourses.map((course, ci) => {
                        const lectures = JSON.parse(localStorage.getItem(`lectures_${course.code}`)) || [];

                        const enrolledStudents = students.filter((student) => {
                          const sc = JSON.parse(localStorage.getItem(`studentCourses_${student.email}`)) || [];
                          return sc.find((c) => c.code === course.code);
                        });

                        return (
                          <div key={ci} style={{ marginBottom: 20 }}>
                            {/* Course Header */}
                            <div style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              background: "#f8fafc",
                              padding: "10px 15px",
                              borderRadius: 10,
                              marginBottom: 10,
                            }}>
                              <div>
                                <span style={{
                                  background: "#dbeafe",
                                  color: "#2563eb",
                                  padding: "3px 10px",
                                  borderRadius: 20,
                                  fontSize: 12,
                                  fontWeight: 700,
                                  marginRight: 10,
                                }}>
                                  {course.code}
                                </span>
                                <strong>{course.name}</strong>
                              </div>
                              <div style={{ display: "flex", gap: 10, fontSize: 13, color: "#64748b" }}>
                                <span>📚 {lectures.length} lectures</span>
                                <span>👥 {enrolledStudents.length} students</span>
                              </div>
                            </div>

                            {enrolledStudents.length === 0 ? (
                              <p style={{ color: "#888", fontSize: 13, paddingLeft: 10 }}>No students enrolled</p>
                            ) : (
                              <table className="table">
                                <thead>
                                  <tr>
                                    <th>Student</th>
                                    <th>Email</th>
                                    <th>Section</th>
                                    <th>Attended</th>
                                    <th>Total</th>
                                    <th>Attendance %</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {enrolledStudents.map((student) => {
                                    const att = JSON.parse(
                                      localStorage.getItem(`attendance_${course.code}_${student.email}`)
                                    ) || [];
                                    const attendedCount = att.length;
                                    const total = lectures.length;
                                    const percent = total === 0 ? 0 : Math.round((attendedCount / total) * 100);

                                    return (
                                      <tr key={student.id}>
                                        <td>{student.name}</td>
                                        <td>{student.email}</td>
                                        <td>{student.section || "-"}</td>
                                        <td>{attendedCount}</td>
                                        <td>{total}</td>
                                        <td>
                                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                            <div style={{
                                              flex: 1, height: 8,
                                              background: "#e5e7eb",
                                              borderRadius: 999, overflow: "hidden"
                                            }}>
                                              <div style={{
                                                width: `${percent}%`, height: "100%",
                                                background: percent >= 75 ? "#22c55e" : percent >= 50 ? "#f59e0b" : "#ef4444",
                                                borderRadius: 999,
                                                transition: "width 0.3s"
                                              }} />
                                            </div>
                                            <span style={{
                                              fontWeight: 700, minWidth: 40,
                                              color: percent >= 75 ? "#16a34a" : percent >= 50 ? "#d97706" : "#dc2626"
                                            }}>
                                              {percent}%
                                            </span>
                                          </div>
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      <FormModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onSave={handleSave}
        type={modalType}
        initialData={editData}
      />
    </div>
  );
}

export default AdminDashboard;