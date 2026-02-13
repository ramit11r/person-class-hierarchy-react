function PersonCard({ person }) {
  const role = person.getRole();

  const colors = {
    Student: "#e3f2fd",
    Teacher: "#fff3e0",
    Person: "#f5f5f5"
  };

  return (
    <div style={{
      backgroundColor: colors[role],
      border: "1px solid #ccc",
      padding: "20px",
      margin: "15px",
      borderRadius: "12px",
      width: "260px",
      boxShadow: "2px 4px 10px rgba(0,0,0,0.1)",
      color: "#222"   // ✅ THIS FIXES VISIBILITY
    }}>
      <h2 style={{ marginBottom: "10px" }}>{role}</h2>
      <p>{person.getDetails()}</p>
    </div>
  );
}

export default PersonCard;
