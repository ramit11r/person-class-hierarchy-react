import { useState } from "react";
import PersonCard from "./components/PersonCard";
import AddPersonForm from "./components/AddPersonForm";
import { Student, Teacher } from "./classes/Person";

function App() {

  const [people, setPeople] = useState([
    new Student("Ramit", 20, "Computer Science"),
    new Teacher("Sharma Sir", 45, "Mathematics"),
    new Student("Ananya", 21, "AI & ML")
  ]);

  const addPerson = (person) => {
    setPeople([...people, person]);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>

      <h1 style={{ textAlign: "center" }}>
        Person Class Hierarchy Demo
      </h1>

      <AddPersonForm onAdd={addPerson} />

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center"
      }}>
        {people.map((p, index) => (
          <PersonCard key={index} person={p} />
        ))}
      </div>

    </div>
  );
}

export default App;
