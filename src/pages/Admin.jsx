const Admin = ({ waterPoints, setWaterPoints }) => {

  const updateStatus = (id, newStatus) => {
    const updated = waterPoints.map(p =>
      p.id === id ? { ...p, status: newStatus } : p
    );
    setWaterPoints(updated);
  };

  return (
    <div>
      <h1>Admin Dashboard</h1>

      {waterPoints.map(point => (
        <div key={point.id} className="card">
          <h3>{point.name}</h3>
          <p>Status: {point.status}</p>

          <button onClick={() => updateStatus(point.id, "working")}>
            Mark Working
          </button>

          <button onClick={() => updateStatus(point.id, "broken")}>
            Mark Broken
          </button>
        </div>
      ))}
    </div>
  );
};

export default Admin;
