import students from "../data/students.json";

function Students() {
  return (
    <div>
      <h2>Students List</h2>

      {students.map((s) => (
        <div key={s.id}>
          <h3>{s.id} - {s.name}</h3>
          <p>{s.course}</p>
        </div>
      ))}
    </div>
  );
}

export default Students;