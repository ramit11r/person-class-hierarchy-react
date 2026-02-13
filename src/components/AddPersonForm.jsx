import { useState } from "react";
import { Student, Teacher } from "../classes/Person";

function AddPersonForm({ onAdd }) {

  const [type, setType] = useState("Student");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [extra, setExtra] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    let newPerson;

    if (type === "Student") {
      newPerson = new Student(name, age, extra);
    } else {
      newPerson = new Teacher(name, age, extra);
    }

    onAdd(newPerson);

    setName("");
    setAge("");
    setExtra("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option>Student</option>
        <option>Teacher</option>
      </select>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <input
        placeholder={type === "Student" ? "Course" : "Subject"}
        value={extra}
        onChange={(e) => setExtra(e.target.value)}
      />

      <button type="submit">Add</button>

    </form>
  );
}

export default AddPersonForm;
