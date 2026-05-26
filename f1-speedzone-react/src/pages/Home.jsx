import { useState } from "react";

import DriverCard from "../components/DriverCard";
import DriverForm from "../components/DriverForm";

import "../styles/Home.css";
import max from "../assets/max.jpg";
import hamilton from "../assets/hamilton.jpg";
import leclerc from "../assets/leclerc.jpg";
import heroImg from "../assets/f1_bolid.jpg";

function Home() {
  const [drivers, setDrivers] = useState([
    {
      id: 1,
      name: "Max Verstappen",
      team: "Red Bull Racing",
      titles: 4,
      image: max
    },
    {
      id: 2,
      name: "Lewis Hamilton",
      team: "Ferrari",
      titles: 7,
      image: hamilton
    },
    {
      id: 3,
      name: "Charles Leclerc",
      team: "Ferrari",
      titles: 0,
      image: leclerc
    },
  ]);

  const [search, setSearch] = useState("");
  const [teamFilter, setTeamFilter] = useState("All");

  const addDriver = (newDriver) => {
    setDrivers([...drivers, newDriver]);
  };

  const filteredDrivers = drivers.filter((driver) => {
    const matchesSearch = driver.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesTeam =
      teamFilter === "All" || driver.team === teamFilter;

    return matchesSearch && matchesTeam;
  });

  return (
    <div className="home">

      {/* HERO */}
      <section id="hero" className="hero" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${heroImg})` }}>
        <h1>F1 SpeedZone</h1>

        <p>
          Pratite najnovije vijesti, vozače, timove i tehnologiju
          Formule 1 kroz modernu React aplikaciju.
        </p>
      </section>

      {/* O NAMA */}
      <section id="about" className="about-section">
        <h2>O nama</h2>

        <p>
          F1 SpeedZone okuplja ljubitelje Formule 1 i pruža pregled
          najpoznatijih vozača, timova i zanimljivosti iz svijeta
          motorsporta.
        </p>
      </section>

      {/* FORMA */}
      <div id="drivers" className="drivers-section">
        <DriverForm addDriver={addDriver} />
      </div>

      {/* SEARCH + FILTER */}
      <div className="controls">
        <input
          type="text"
          placeholder="Pretraži vozača..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={teamFilter}
          onChange={(e) => setTeamFilter(e.target.value)}
        >
          <option value="All">Svi timovi</option>
          <option value="Red Bull Racing">Red Bull Racing</option>
          <option value="Ferrari">Ferrari</option>
          <option value="Mercedes">Mercedes</option>
        </select>
      </div>

      {/* LISTA VOZAČA */}
      <section className="drivers-section">
        <h2 className="drivers-title">F1 Vozači</h2>

        <div className="cards-container">
          {filteredDrivers.map((driver) => (
            <DriverCard
              key={driver.id}
              driver={driver}
            />
          ))}
        </div>
      </section>

      {/* KONTAKT */}
      <section id="contact" className="contact-section">
        <h2>Kontakt</h2>

        <p>Email: info@f1speedzone.com</p>

        <p>Telefon: +387 61 000 000</p>

        <p>Lokacija: Bihać, Bosna i Hercegovina</p>
      </section>

    </div>
  );
}

export default Home;