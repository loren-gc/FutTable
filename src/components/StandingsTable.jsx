import React from 'react';

export default function StandingsTable({ standings }) {
  return (
    <div className="card">
      <div className="table-wrapper">
        <table className="standings-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Time</th>
              <th title="Pontos">PTS</th>
              <th title="Jogos">J</th>
              <th title="Vitórias">V</th>
              <th title="Empates">E</th>
              <th title="Derrotas">D</th>
              <th title="Gols Pró">GP</th>
              <th title="Gols Contra">GC</th>
              <th title="Saldo de Gols">SG</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((row, idx) => (
              <tr key={row.id} className={idx === 0 && row.played > 0 ? 'leader-row' : ''}>
                <td>{idx + 1}º</td>
                <td>
                  <div className="team-cell">
                    <span
                      className="color-dot"
                      style={{ backgroundColor: row.color }}
                    />
                    <span>{row.name}</span>
                  </div>
                </td>
                <td className="pts-cell">{row.points}</td>
                <td>{row.played}</td>
                <td>{row.wins}</td>
                <td>{row.draws}</td>
                <td>{row.losses}</td>
                <td>{row.goalsFor}</td>
                <td>{row.goalsAgainst}</td>
                <td>{row.goalDiff > 0 ? `+${row.goalDiff}` : row.goalDiff}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="legend">
        Critérios: Pontos (V = +3, E = +1, D = 0) &rarr; Vitórias &rarr; Saldo de Gols (SG) &rarr; Gols Pró (GP).
      </p>
    </div>
  );
}
