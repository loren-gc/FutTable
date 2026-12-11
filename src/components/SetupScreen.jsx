import React, { useState } from 'react';

const PRESET_COLORS = [
  { hex: '#2563eb', name: 'Azul' },
  { hex: '#dc2626', name: 'Vermelho' },
  { hex: '#16a34a', name: 'Verde' },
  { hex: '#eab308', name: 'Amarelo' },
  { hex: '#9333ea', name: 'Roxo' },
  { hex: '#ea580c', name: 'Laranja' },
  { hex: '#0891b2', name: 'Ciano' },
  { hex: '#db2777', name: 'Rosa' },
  { hex: '#f8fafc', name: 'Branco' },
  { hex: '#0f172a', name: 'Preto' },
  { hex: '#65a30d', name: 'Lima' },
  { hex: '#94a3b8', name: 'Cinza' },
];

function buildInitialTeams(count) {
  return Array.from({ length: count }, (_, idx) => {
    const letter = String.fromCharCode(65 + idx);
    return {
      id: letter,
      name: `Time ${letter}`,
      color: PRESET_COLORS[idx % PRESET_COLORS.length].hex,
    };
  });
}

export default function SetupScreen({ onStart }) {
  const [teamCount, setTeamCount] = useState(4);
  const [teams, setTeams] = useState(() => buildInitialTeams(4));
  const [openTeamId, setOpenTeamId] = useState(null);

  const handleCountChange = (e) => {
    const nextCount = Number(e.target.value);
    setTeamCount(nextCount);
    setOpenTeamId(null);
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
    setOpenTeamId(null);
  };

  const togglePalette = (id) => {
    setOpenTeamId((prev) => (prev === id ? null : id));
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
            <span className="games-summary">
              {teamCount * (teamCount - 1)} jogos (ida e volta)
            </span>
          </div>
        </div>

        <p style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: 12 }}>
          Toque na cor de um time para alterá-la:
        </p>

        <div className="teams-grid">
          {teams.map((team) => {
            const isOpen = openTeamId === team.id;
            return (
              <div key={team.id} className="team-setup-item">
                <div className="team-setup-header">
                  <span style={{ fontWeight: 600 }}>{team.name}</span>
                  <button
                    type="button"
                    className={`color-trigger ${isOpen ? 'active' : ''}`}
                    style={{ backgroundColor: team.color }}
                    onClick={() => togglePalette(team.id)}
                    aria-label={`Alterar cor do ${team.name}`}
                    aria-expanded={isOpen}
                    title="Clique para escolher outra cor"
                  />
                </div>

                {isOpen && (
                  <div
                    className="color-palette"
                    role="radiogroup"
                    aria-label={`Cor do ${team.name}`}
                  >
                    {PRESET_COLORS.map((c) => {
                      const selected = team.color === c.hex;
                      return (
                        <button
                          key={c.hex}
                          type="button"
                          className={`color-swatch ${selected ? 'selected' : ''}`}
                          style={{ backgroundColor: c.hex }}
                          onClick={() => handleColorChange(team.id, c.hex)}
                          aria-label={`${c.name} para ${team.name}`}
                          aria-pressed={selected}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          Iniciar Campeonato
        </button>
      </form>
    </div>
  );
}