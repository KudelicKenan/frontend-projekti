import "../styles/DriverCard.css";

function DriverCard({ driver }) {
  return (
    <div className="driver-card">
      <img
        src={driver.image}
        alt={driver.name}
      />

      <div className="driver-card-content">
        <h3>{driver.name}</h3>

        <p>
          <strong>Tim:</strong> {driver.team}
        </p>

        <p>
          <strong>Titule:</strong> {driver.titles}
        </p>
      </div>
    </div>
  );
}

export default DriverCard;