function Dashboard({ events = [], registrations = [] }) {
  return (
    <div className="dashboard">
      <h1>Campus Event Registration System</h1>

      <p>Welcome to the Campus Event Management Dashboard.</p>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Events</h3>
          <h2>{events.length}</h2>
        </div>

        <div className="card">
          <h3>Total Registrations</h3>
          <h2>{registrations.length}</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
