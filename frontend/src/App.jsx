
import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Registrations from "./pages/Registrations";

import { getEvents, addEvent, deleteEvent } from "./services/event.service";

import {
  getRegistrations,
  registerStudent,
} from "./services/registration.service";

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  const [loading, setLoading] = useState(true);

  // Fetch events and registrations
  const fetchData = async () => {
    try {
      const [eventData, registrationData] = await Promise.all([
        getEvents(),
        getRegistrations(),
      ]);

      setEvents(eventData);
      setRegistrations(registrationData);
    } catch (error) {
      console.error("Error fetching data:", error);

      alert("Unable to connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  // Load data when application starts
  useEffect(() => {
    fetchData();
  }, []);

  // Add new event
  const handleAddEvent = async (eventData) => {
    await addEvent(eventData);

    await fetchData();
  };

  // Delete event
  const handleDeleteEvent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?",
    );

    if (!confirmDelete) return;

    await deleteEvent(id);

    await fetchData();
  };

  // Register student
  const handleRegister = async (studentData) => {
    await registerStudent(studentData);

    await fetchData();
  };

  // Display selected page
  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard events={events} registrations={registrations} />;

      case "events":
        return (
          <Events
            events={events}
            onAddEvent={handleAddEvent}
            onDeleteEvent={handleDeleteEvent}
          />
        );

      case "registrations":
        return (
          <Registrations
            events={events}
            registrations={registrations}
            onRegister={handleRegister}
          />
        );

      default:
        return <Dashboard events={events} registrations={registrations} />;
    }
  };

  if (loading) {
    return <h2>Loading Campus Event System...</h2>;
  }

  return (
    <div className="app">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <main className="main-content">{renderPage()}</main>

      <footer className="footer">
        <p>
          Campus Event Registration System | Add Your Roll Number and Name Here
        </p>
      </footer>
    </div>
  );
}

export default App;
