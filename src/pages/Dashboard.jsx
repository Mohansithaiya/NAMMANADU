function Dashboard() {
  return (

    <div>

      <h1
        style={{
          color: "#ffd700",
          fontSize: "3.5rem",
          marginBottom: "10px",
        }}
      >
        Citizen Dashboard
      </h1>

      <p
        style={{
          color: "#cccccc",
          marginBottom: "40px",
        }}
      >
        Welcome to NAMMANADU Smart Governance Platform.
      </p>

      {/* DASHBOARD CARDS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "25px",
        }}
      >

        <div style={cardStyle}>
          <h2>Active Complaints</h2>
          <h1>12</h1>
        </div>

        <div style={cardStyle}>
          <h2>Emergency Requests</h2>
          <h1>3</h1>
        </div>

        <div style={cardStyle}>
          <h2>Government Schemes</h2>
          <h1>28</h1>
        </div>

        <div style={cardStyle}>
          <h2>AI Assistance</h2>
          <h1>24/7</h1>
        </div>

      </div>

    </div>

  );
}

const cardStyle = {
  background: "rgba(255,255,255,0.05)",
  padding: "30px",
  borderRadius: "22px",
  border: "1px solid rgba(255,255,255,0.08)",
};

export default Dashboard;