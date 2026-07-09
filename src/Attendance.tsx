import { useState } from "react";

function Attendance() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [submittedData, setSubmittedData] = useState<any>(null);

  const submitForm = () => {
    const data = {
      name: name,
      status: status
    };

    setSubmittedData(data);
  };

  return (
    <div className="form-box">
      <h1>Attendance Form</h1>

      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="">Select Attendance</option>
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
      </select>

      <br />

      <button onClick={submitForm}>Submit</button>

      {submittedData && (
        <div className="result">
          <h2>Submitted Data</h2>
          <p>Name: {submittedData.name}</p>
          <p>Attendance: {submittedData.status}</p>
        </div>
      )}
    </div>
  );
}

export default Attendance;