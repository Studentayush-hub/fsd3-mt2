import RegistrationForm from "../components/RegistrationForm";

function Registrations({ events = [], registrations = [], onRegister }) {
  return (
    <div className="page-container">
      <h1>Student Registrations</h1>

      <RegistrationForm events={events} onRegister={onRegister} />

      <h2>Registered Students</h2>

      {registrations.length === 0 ? (
        <p>No students registered yet.</p>
      ) : (
        <div className="registration-table-container">
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Roll Number</th>
                <th>Email</th>
                <th>Department</th>
                <th>Event</th>
              </tr>
            </thead>

            <tbody>
              {registrations.map((registration) => (
                <tr key={registration._id}>
                  <td>{registration.studentName}</td>
                  <td>{registration.rollNumber}</td>
                  <td>{registration.email}</td>
                  <td>{registration.department}</td>
                  <td>{registration.eventId?.title || "Event unavailable"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Registrations;
