import React, { useState, useEffect } from 'react';

function MatchCard({ match, teamMap, onSave, onClear }) {
  const home = teamMap[match.homeId];
  const away = teamMap[match.awayId];

  const [homeInput, setHomeInput] = useState(
    match.homeGoals !== null ? String(match.homeGoals) : '0'
  );
  const [awayInput, setAwayInput] = useState(
    match.awayGoals !== null ? String(match.awayGoals) : '0'
  );

  useEffect(() => {
    setHomeInput(match.homeGoals !== null ? String(match.homeGoals) : '0');
    setAwayInput(match.awayGoals !== null ? String(match.awayGoals) : '0');
  }, [match.homeGoals, match.awayGoals]);

  const handleSave = (e) => {
    e.preventDefault();
    const hg = Math.max(0, parseInt(homeInput, 10) || 0);
    const ag = Math.max(0, parseInt(awayInput, 10) || 0);
    setHomeInput(String(hg));
    setAwayInput(String(ag));
    onSave(match.id, hg, ag);
  };

  const handleClear = () => {
    setHomeInput('0');
    setAwayInput('0');
    onClear(match.id);
  };

  const isDirty =
    match.played &&
    (String(match.homeGoals) !== homeInput || String(match.awayGoals) !== awayInput);

  return (
    <form
      onSubmit={handleSave}
      className={`match-card ${match.played ? 'played' : ''}`}
    >
      <div className="match-meta">
        <span>Jogo #{match.id} &bull; Rodada {match.round}</span>
        <span>{match.played ? 'Finalizado' : 'Pendente'}</span>
      </div>

      <div className="match-row">
        <div className="match-team home">
          <span>{home?.name}</span>
          <span className="color-dot" style={{ backgroundColor: home?.color }} />
        </div>

        <div className="score-inputs">
          <input
            type="number"
            min="0"
            inputMode="numeric"
            className="score-input"
            value={homeInput}
            onChange={(e) => setHomeInput(e.target.value)}
            placeholder="0"
            aria-label={`Gols ${home?.name}`}
          />
          <span style={{ fontWeight: 700, color: 'var(--text-muted)' }}>x</span>
          <input
            type="number"
            min="0"
            inputMode="numeric"
            className="score-input"
            value={awayInput}
            onChange={(e) => setAwayInput(e.target.value)}
            placeholder="0"
            aria-label={`Gols ${away?.name}`}
          />
        </div>

        <div className="match-team away">
          <span className="color-dot" style={{ backgroundColor: away?.color }} />
          <span>{away?.name}</span>
        </div>
      </div>

      <div className="match-actions">
        {match.played && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleClear}
          >
            Limpar
          </button>
        )}
        <button
          type="submit"
          className="btn btn-primary btn-sm"
        >
          {match.played ? (isDirty ? 'Atualizar Placar' : 'Salvo') : 'Salvar Placar'}
        </button>
      </div>
    </form>
  );
}

export default function MatchList({ teams, matches, onSaveScore, onClearScore }) {
  const [filter, setFilter] = useState('all'); // 'all' | 'pending' | 'played'

  const teamMap = Object.fromEntries(teams.map((t) => [t.id, t]));

  const filteredMatches = matches.filter((m) => {
    if (filter === 'pending') return !m.played;
    if (filter === 'played') return m.played;
    return true;
  });

  const idaMatches = filteredMatches.filter((m) => m.turn === 'ida');
  const voltaMatches = filteredMatches.filter((m) => m.turn === 'volta');
  const playedCount = matches.filter((m) => m.played).length;

  return (
    <div>
      <div className="matches-toolbar">
        <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          {playedCount} de {matches.length} jogos concluídos
        </span>
        <div className="filter-group">
          <button
            type="button"
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Todos
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pendentes
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'played' ? 'active' : ''}`}
            onClick={() => setFilter('played')}
          >
            Finalizados
          </button>
        </div>
      </div>

      {idaMatches.length > 0 && (
        <div className="turn-section">
          <h2 className="turn-title">1º Turno (Ida)</h2>
          <div className="match-list">
            {idaMatches.map((match) => (
              <MatchCard
                key={match.id}
                match={match}
                teamMap={teamMap}
                onSave={onSaveScore}
                onClear={onClearScore}
              />
            ))}
          </div>
        </div>
      )}

      {voltaMatches.length > 0 && (
        <div className="turn-section">
          <h2 className="turn-title">2º Turno (Volta)</h2>
          <div className="match-list">
            {voltaMatches.map((match) => (
              <MatchCard
                key={match.id}
                match={match}
                teamMap={teamMap}
                onSave={onSaveScore}
                onClear={onClearScore}
              />
            ))}
          </div>
        </div>
      )}

      {filteredMatches.length === 0 && (
        <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          Nenhum jogo encontrado para esse filtro.
        </div>
      )}
    </div>
  );
}
