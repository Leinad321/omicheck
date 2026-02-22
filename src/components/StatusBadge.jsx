const StatusBadge = ({ status }) => {
  return (
    <span className={`badge ${status}`}>
      {status.toUpperCase()}
    </span>
  );
};

export default StatusBadge;
