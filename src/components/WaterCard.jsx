function WaterCard({ name, status }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
      <h3>{name}</h3>
      <p>Status: {status}</p> {/* This is safe, do NOT put status as an attribute on div */}
    </div>
  );
}

export default WaterCard;
