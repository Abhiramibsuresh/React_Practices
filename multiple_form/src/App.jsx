import { useState } from "react";
import "./App.css";

function App() {
  // Store form data
  const [studentName, setStudentName] = useState("");
  const [courseName, setCourseName] = useState("");
  const [rating, setRating] = useState("");
  const [feedback, setFeedback] = useState("");

  // Store submitted feedback
  const [submittedFeedback, setSubmittedFeedback] = useState(null);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const feedbackData = {
      studentName,
      courseName,
      rating,
      feedback,
    };

    setSubmittedFeedback(feedbackData);
  };

  return (
    <div className="page-container">
      <div className="feedback-card">
        <div className="card-header">
          <h1>Student Feedback Form</h1>
          <p>Your feedback helps us improve our courses.</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Student Name */}
          <div className="form-group">
            <label htmlFor="studentName">Student Name</label>

            <input
              type="text"
              id="studentName"
              placeholder="Enter your name"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              required
            />
          </div>

          {/* Course Name */}
          <div className="form-group">
            <label htmlFor="courseName">Course Name</label>

            <input
              type="text"
              id="courseName"
              placeholder="Enter course name"
              value={courseName}
              onChange={(e) => setCourseName(e.target.value)}
              required
            />
          </div>

          {/* Rating */}
          <div className="form-group">
            <label htmlFor="rating">Rating (1–5)</label>

            <select
              id="rating"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              required
            >
              <option value="">Select rating</option>
              <option value="1">1 - Poor</option>
              <option value="2">2 - Fair</option>
              <option value="3">3 - Good</option>
              <option value="4">4 - Very Good</option>
              <option value="5">5 - Excellent</option>
            </select>
          </div>

          {/* Feedback */}
          <div className="form-group">
            <label htmlFor="feedback">Feedback</label>

            <textarea
              id="feedback"
              placeholder="Write your feedback here..."
              rows="5"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              required
            />
          </div>

          {/* Submit Button */}
          <button type="submit" className="submit-btn">
            Submit Feedback
          </button>
        </form>
      </div>

      {/* Display submitted feedback */}
      {submittedFeedback && (
        <div className="result-card">
          <h2>Feedback Submitted Successfully! 🎉</h2>

          <div className="result-item">
            <strong>Student Name:</strong>
            <span>{submittedFeedback.studentName}</span>
          </div>

          <div className="result-item">
            <strong>Course Name:</strong>
            <span>{submittedFeedback.courseName}</span>
          </div>

          <div className="result-item">
            <strong>Rating:</strong>
            <span>{submittedFeedback.rating} / 5 ⭐</span>
          </div>

          <div className="result-item feedback-result">
            <strong>Feedback:</strong>
            <p>{submittedFeedback.feedback}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;