import { useState } from "react";

function Feedback() {
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");
  const [submittedData, setSubmittedData] = useState<any>(null);

  const submitForm = () => {
    const data = {
      name: name,
      feedback: feedback
    };

    setSubmittedData(data);
  };

  return (
    <div className="form-box">
      <h1>Feedback Form</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />

      <textarea
        placeholder="Enter your feedback"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
      />

      <br />

      <button onClick={submitForm}>Submit</button>

      {submittedData && (
        <div className="result">
          <h2>Submitted Data</h2>
          <p>Name: {submittedData.name}</p>
          <p>Feedback: {submittedData.feedback}</p>
        </div>
      )}
    </div>
  );
}

export default Feedback;