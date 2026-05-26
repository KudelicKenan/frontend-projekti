import { useState } from "react";

import "../styles/DriverForm.css";

function DriverForm({ addDriver }) {
  const [name, setName] = useState("");
  const [team, setTeam] = useState("");
  const [titles, setTitles] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !team) {
      alert("Unesite ime vozača i tim.");
      return;
    }

    const newDriver = {
      id: Date.now(),
      name: name,
      team: team,
      titles: Number(titles) || 0,
      image: `https://picsum.photos/400/300?random=${Date.now()}`
    };

    addDriver(newDriver);

    setName("");
    setTeam("");
    setTitles("");
  };

  return (
    <form
      className="driver-form"
      onSubmit={handleSubmit}
    >
      <h2>Dodaj novog vozača</h2>

      <input
        type="text"
        placeholder="Ime vozača"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Tim"
        value={team}
        onChange={(e) => setTeam(e.target.value)}
      />

      <input
        type="number"
        placeholder="Broj titula"
        value={titles}
        onChange={(e) => setTitles(e.target.value)}
      />

      <button type="submit">
        Dodaj vozača
      </button>
    </form>
  );
}

export default DriverForm;