import { Link } from "react-router-dom";
import StatusBadge from "../components/statusBadge";

const Home = ({ waterPoints }) => {
  return (
    <div>
      <h1>State Water Monitoring Portal</h1>

      <div className="grid">
        {waterPoints.map((point) => (
          <div key={point.id} className="card">
            <h3>{point.name}</h3>
            <StatusBadge status={point.status} />
            <Link to={`/report/${point.id}`}>
              <button>Report Issue</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
