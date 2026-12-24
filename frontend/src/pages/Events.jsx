import EventForm from "../components/EventForm.jsx";
import EventList from "../components/EventList";

function Events({ events = [], onAddEvent, onDeleteEvent }) {
  return (
    <div className="page-container">
      <h1>Manage Campus Events</h1>

      <EventForm onAddEvent={onAddEvent} />

      <EventList events={events} onDeleteEvent={onDeleteEvent} />
    </div>
  );
}

export default Events;
