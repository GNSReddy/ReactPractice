import { useState } from "react";

function Sports() {
  const [name, setName] = useState("");
  const [sport, setSport] = useState("");
  const [submittedData, setSubmittedData] = useState<any>(null);

  const submitForm = () => {
    const data = {
      name: name,
      sport: sport
    };

    setSubmittedData(data);
  };

  return (
    <div className="form-box">
      <h1>Sports Enrollment</h1>

      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />

      <select
        value={sport}
        onChange={(e) => setSport(e.target.value)}
      >
        <option value="">Select Sport</option>
        <option value="Cricket">Cricket</option>
        <option value="Football">Football</option>
        <option value="Basketball">Basketball</option>
        <option value="Volleyball">Volleyball</option>
      </select>

      <br />

      <button onClick={submitForm}>Submit</button>

      {submittedData && (
        <div className="result">
          <h2>Submitted Data</h2>
          <p>Name: {submittedData.name}</p>
          <p>Sport: {submittedData.sport}</p>
        </div>
      )}
    </div>
  );
}

export default Sports;