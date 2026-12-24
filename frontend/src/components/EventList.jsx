function EventList({ events = [], onDeleteEvent }) {
  if (events.length === 0) {
    return (
      <div className="event-list">
        <h2>Available Events</h2>
        <p>No events available. Please add a new event.</p>
      </div>
    );
  }

  return (
    <div className="event-list">
      <h2>Available Events</h2>

      <div className="event-cards">
        {events.map((event) => (
          <div className="event-card" key={event._id}>
            <h3>{event.title}</h3>

            <p>{event.description}</p>

            <p>
              <strong>Category:</strong> {event.category}
            </p>

            <p>
              <strong>Venue:</strong> {event.venue}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(event.eventDate).toLocaleDateString()}
            </p>

            <p>
              <strong>Maximum Participants:</strong> {event.maxParticipants}
            </p>

            <button
              onClick={() => onDeleteEvent(event._id)}
              className="delete-btn"
            >
              Delete Event
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EventList;
