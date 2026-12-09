import React, { useState } from 'react';

const PRESET_COLORS = [
  '#2563eb', // Azul
  '#dc2626', // Vermelho
  '#16a34a', // Verde
  '#eab308', // Amarelo
  '#9333ea', // Roxo
  '#ea580c', // Laranja
  '#0891b2', // Ciano
  '#db2777', // Rosa
  '#475569', // Cinza
  '#0f172a', // Preto
  '#65a30d', // Lima
  '#b45309', // Marrom
];

function buildInitialTeams(count) {
  return Array.from({ length: count }, (_, idx) => {
    const letter = String.fromCharCode(65 + idx);
    return {
      id: letter,
      name: `Time ${letter}`,
      color: PRESET_COLORS[idx % PRESET_COLORS.length],
    };
  });
}

export default function SetupScreen({ onStart }) {
  const [teamCount, setTeamCount] = useState(4);
  const [teams, setTeams] = useState(() => buildInitialTeams(4));

  const handleCountChange = (e) => {
    const nextCount = Number(e.target.value);
    setTeamCount(nextCount);
    setTeams((prev) => {
      const next = buildInitialTeams(nextCount);
      return next.map((team, idx) =>
        prev[idx] ? { ...team, color: prev[idx].color } : team
      );
    });
  };

  const handleColorChange = (id, newColor) => {
    setTeams((prev) =>
      prev.map((team) => (team.id === id ? { ...team, color: newColor } : team))
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onStart(teams);
  };

  return (
    <div className="card">
      <form onSubmit={handleSubmit}>
        <div className="setup-controls">
          <label htmlFor="team-count">Quantos times vão jogar neste sábado?</label>
          <div className="count-selector">
            <select
              id="team-count"
              value={teamCount}
              onChange={handleCountChange}
            >
              {Array.from({ length: 11 }, (_, i) => i + 2).map((num) => (
                <option key={num} value={num}>
                  {num} times
                </option>
              ))}
            </select>
            <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Total de {teamCount * (teamCount - 1)} jogos (ida e volta)
            </span>
          </div>
        </div>

        <p style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: 12 }}>
          Escolha a cor de cada time:
        </p>

        <div className="teams-grid">
          {teams.map((team) => (
            <div key={team.id} className="team-setup-item">
              <div className="team-setup-label">
                <span
                  className="color-dot"
                  style={{ backgroundColor: team.color }}
                />
                <span>{team.name}</span>
              </div>
              <input
                type="color"
                className="color-input"
                value={team.color}
                onChange={(e) => handleColorChange(team.id, e.target.value)}
                aria-label={`Cor do ${team.name}`}
              />
            </div>
          ))}
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          Iniciar Campeonato
        </button>
      </form>
    </div>
  );
}
