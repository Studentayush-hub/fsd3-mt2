import { useState } from "react";

function EventForm({ onAddEvent }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    venue: "",
    eventDate: "",
    maxParticipants: "",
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
      await onAddEvent({
        ...formData,
        maxParticipants: Number(formData.maxParticipants),
      });

      alert("Event added successfully!");

      // Clear the form
      setFormData({
        title: "",
        description: "",
        category: "",
        venue: "",
        eventDate: "",
        maxParticipants: "",
      });
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="event-form-container">
      <h2>Add New Event</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Event Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Event Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="Workshop">Workshop</option>
          <option value="Seminar">Seminar</option>
          <option value="Hackathon">Hackathon</option>
          <option value="Competition">Competition</option>
        </select>

        <input
          type="text"
          name="venue"
          placeholder="Event Venue"
          value={formData.venue}
          onChange={handleChange}
          required
        />

        <label>Event Date</label>

        <input
          type="date"
          name="eventDate"
          value={formData.eventDate}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="maxParticipants"
          placeholder="Maximum Participants"
          value={formData.maxParticipants}
          onChange={handleChange}
          min="1"
          required
        />

        <button type="submit">Add Event</button>
      </form>
    </div>
  );
}

export default EventForm;
