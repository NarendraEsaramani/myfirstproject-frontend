import React, { useState } from "react";

const FEEDBACK_URL = "https://myfirstproject-backend.onrender.com/api/feedback";

function Feedback() {
  const [feedback, setFeedback] = useState("");
  const [success, setSuccess] = useState(false);

  const sendFeedback = () => {
    if (feedback.trim() !== "") {
      fetch(FEEDBACK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: feedback })
      })
      .then(res => res.json())
      .then(data => {
        setSuccess(true);
        setFeedback("");
        setTimeout(() => setSuccess(false), 3000);
      })
      .catch(err => console.error(err));
    }
  };

  return (
    <div className="card">
      <h2>Feedback</h2>
      <textarea
        value={feedback}
        onChange={e => setFeedback(e.target.value)}
        placeholder="Your feedback..."
        rows="4"
        style={{ width: "100%", marginBottom: "10px" }}
      />
      <button onClick={sendFeedback}>Send Feedback</button>
      {success && <p style={{ color: "green" }}>Feedback sent!</p>}
    </div>
  );
}

export default Feedback;
