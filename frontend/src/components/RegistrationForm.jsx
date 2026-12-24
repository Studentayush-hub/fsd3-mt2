import { useState } from "react";

function RegistrationForm({ events = [], onRegister }) {
  const [formData, setFormData] = useState({
    studentName: "",
    rollNumber: "",
    email: "",
    department: "",
    eventId: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await onRegister(formData);

      alert("Student registered successfully!");

      // Reset form
      setFormData({
        studentName: "",
        rollNumber: "",
        email: "",
        department: "",
        eventId: "",
      });
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="registration-form-container">
      <h2>Student Event Registration</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="studentName"
          placeholder="Enter Student Name"
          value={formData.studentName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="rollNumber"
          placeholder="Enter Roll Number"
          value={formData.rollNumber}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="department"
          placeholder="Enter Department"
          value={formData.department}
          onChange={handleChange}
          required
        />

        <select
          name="eventId"
          value={formData.eventId}
          onChange={handleChange}
          required
        >
          <option value="">Select an Event</option>

          {events.map((event) => (
            <option key={event._id} value={event._id}>
              {event.title}
            </option>
          ))}
        </select>

        <button type="submit" disabled={events.length === 0}>
          Register Student
        </button>

        {events.length === 0 && (
          <p>Please add an event before registering students.</p>
        )}
      </form>
    </div>
  );
}

export default RegistrationForm;
