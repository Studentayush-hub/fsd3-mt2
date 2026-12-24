function Navbar({ currentPage, setCurrentPage }) {
  return (
    <nav className="navbar">
      <h2>CampusConnect</h2>

      <div className="nav-links">
        <button onClick={() => setCurrentPage("dashboard")}>Dashboard</button>

        <button onClick={() => setCurrentPage("events")}>Manage Events</button>

        <button onClick={() => setCurrentPage("registrations")}>
          Registrations
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
