import { useState } from 'react'
import './App.css'

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

  //create
  const addStudent = () => {
    if (!name.trim()) return;

    if (editId !== null) {
      //update
      setStudents(students.map((student) =>
        student.id === editId
          ? { ...student, name: name, email: email }
          : student
      ));

      setEditId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        name: name,
        email: email
      };

      setStudents([...students, newStudent]);
    }
    setName("");
    setEmail("");
  };

  //delete
  const deleteStudent = (id) => {
    setStudents(students.filter((student) =>
      student.id !== id
    ));
  };

  //edits 
  const editStudent = (student) => {
    setName(student.name);
    setEmail(student.email)
    setEditId(student.id);
  };

  return (
    <div className="container" >
      <h1>Student Management</h1>

      <div className='form'>
        <input
          type='text'
          placeholder='Enter student name'
          value={name}
          onChange={(e) => setName(e.target.value)} />

        {/* email */}
        <input
          type='email'
          placeholder='Enter student Email'
          value={email}
          onChange={(e) => setEmail(e.target.value)} />
        <button onClick={addStudent}>
          {editId !== null ? "Update" : "Add Student"}
        </button>
      </div>

      <h2>Student List</h2>

      {students.length === 0 ? (
        <p>No students available.</p>
      ) : (
        students.map((student) => (
          <div className='student' key={student.id}>
            <span id='bl'>
              {student.name}
              <br />
              {student.email}
            </span>

            <div id='bl'>
              <button onClick={() => editStudent(student)}>
                Edit
              </button>

              <button
                onClick={() => deleteStudent(student.id)}>
                Delete
              </button>

            </div>
          </div>
        ))
      )}
    </div>
  );
}
export default App;
