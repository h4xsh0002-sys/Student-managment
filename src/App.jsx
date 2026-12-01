
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  
  const [students, setStudents] = useState(() => {
    try {
      const savedData = localStorage.getItem("students");
      return savedData ? JSON.parse(savedData) : [];
    } catch {
      return [];
    }
  });

  
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [showDeleted, setShowDeleted] = useState(false);

  // CREATE AND UPDATE
  const addStudent = () => {
    if (!name.trim() || !email.trim()) {
      alert("Please fill all fields!");
      return;
    }

    if (editId !== null) {
      // UPDATE
      setStudents((prev) =>
        prev.map((student) =>
          student.id === editId
            ? {
                ...student,
                name: name.trim(),
                email: email.trim(),
                updatedAt: new Date().toISOString()
              }
            : student
        )
      );

      setEditId(null);
    } else {
      // CREATE
      const newStudent = {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        createdAt: new Date().toISOString(),
        updatedAt: null,
        deletedAt: null
      };

      setStudents((prev) => [...prev, newStudent]);
    }

    setName("");
    setEmail("");
  };

  // EDIT STUDENT
  const editStudent = (student) => {
    setName(student.name);
    setEmail(student.email);
    setEditId(student.id);
  };

  // CANCEL EDIT
  const cancelEdit = () => {
    setName("");
    setEmail("");
    setEditId(null);
  };

  // SOFT DELETE
  const deleteStudent = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === id
            ? {
                ...student,
                deletedAt: new Date().toISOString()
              }
            : student
        )
      );

      if (editId === id) {
        cancelEdit();
      }
    }
  };

  // RESTORE STUDENT
  const restoreStudent = (id) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id
          ? { ...student, deletedAt: null }
          : student
      )
    );
  };

  // PERMANENT DELETE
  const permanentDelete = (id) => {
    const confirmDelete = window.confirm(
      "Permanently delete this student?"
    );

    if (confirmDelete) {
      setStudents((prev) =>
        prev.filter((student) => student.id !== id)
      );
    }
  };

  // SEARCH STUDENTS
  const filteredStudents = students.filter((student) => {
    const isDeleted = student.deletedAt !== null;

    if (showDeleted !== isDeleted) return false;

    return (
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase())
    );
  });

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "Never";

    return new Date(date).toLocaleString();
  };

  // ACTIVE STUDENT COUNT
  const activeCount = students.filter(
    (student) => student.deletedAt === null
  ).length;

  const deletedCount = students.length - activeCount;

  return (
    <div className="container">

      <h1>Student Management System</h1>

      {/* COUNTER */}
      <div className="counter">
        <p>Total Students: <strong>{activeCount}</strong></p>
        <p>Deleted Students: <strong>{deletedCount}</strong></p>
      </div>

      {/* FORM */}
      {!showDeleted && (
        <div className="form">
          <input
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Enter student email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button onClick={addStudent}>
            {editId !== null ? "Update Student" : "Add Student"}
          </button>

          {editId !== null && (
            <button className="cancel" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </div>
      )}

      {/* NAVIGATION */}
      <div className="navigation">
        <button
          className={!showDeleted ? "active" : ""}
          onClick={() => {
            setShowDeleted(false);
            cancelEdit();
            setSearch("");
          }}
        >
          Active Students
        </button>

        <button
          className={showDeleted ? "active" : ""}
          onClick={() => {
            setShowDeleted(true);
            cancelEdit();
            setSearch("");
          }}
        >
          Deleted Students
        </button>
      </div>

      {/* SEARCH */}
      <input
        className="search"
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* STUDENT LIST */}
      <h2>
        {showDeleted ? "Deleted Students" : "Student List"}
      </h2>

      {filteredStudents.length === 0 ? (
        <p>No students found.</p>
      ) : (
        filteredStudents.map((student) => (
          <div className="student" key={student.id}>

            <div className="student-info">
              <h3>{student.name}</h3>
              <p>{student.email}</p>

              <small>
                Created: {formatDate(student.createdAt)}
              </small>

              <small>
                Updated: {formatDate(student.updatedAt)}
              </small>

              {student.deletedAt && (
                <small>
                  Deleted: {formatDate(student.deletedAt)}
                </small>
              )}
            </div>

            <div className="actions">

              {!showDeleted ? (
                <>
                  <button
                    onClick={() => editStudent(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete"
                    onClick={() => deleteStudent(student.id)}
                  >
                    Delete
                  </button>
                </>
              ) : (
                <>
                  <button
                    className="restore"
                    onClick={() => restoreStudent(student.id)}
                  >
                    Restore
                  </button>

                  <button
                    className="delete"
                    onClick={() => permanentDelete(student.id)}
                  >
                    Permanent Delete
                  </button>
                </>
              )}

            </div>
          </div>
        ))
      )}

    </div>
  );
}

export default App;
