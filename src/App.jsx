import React, { useState, useMemo } from 'react';
import { useTournamentStorage } from './hooks/useTournamentStorage';
import { generateMatches } from './utils/scheduler';
import { calculateStandings } from './utils/standings';
import SetupScreen from './components/SetupScreen';
import StandingsTable from './components/StandingsTable';
import MatchList from './components/MatchList';
import FinishModal from './components/FinishModal';

export default function App() {
  const {
    state,
    loading,
    error,
    startTournament,
    updateMatchScore,
    clearMatchScore,
    resetTournament,
  } = useTournamentStorage();

  const [activeTab, setActiveTab] = useState('standings'); // 'standings' | 'matches'
  const [showFinishModal, setShowFinishModal] = useState(false);

  const standings = useMemo(() => {
    if (state.status !== 'active') return [];
    return calculateStandings(state.teams, state.matches);
  }, [state.status, state.teams, state.matches]);

  const handleStart = async (teams) => {
    const matches = generateMatches(teams);
    await startTournament(teams, matches);
    setActiveTab('standings');
  };

  const handleConfirmReset = async () => {
    setShowFinishModal(false);
    await resetTournament();
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-title">
          <h1>Fut Table</h1>
          {state.status === 'active' && (
            <span className="badge">Em andamento</span>
          )}
        </div>

        {state.status === 'active' && (
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => setShowFinishModal(true)}
          >
            Encerrar Campeonato
          </button>
        )}
      </header>

      {loading ? (
        <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          Carregando campeonato...
        </div>
      ) : error ? (
        <div className="card" style={{ textAlign: 'center', color: '#fca5a5' }}>
          {error}
        </div>
      ) : state.status === 'setup' ? (
        <SetupScreen onStart={handleStart} />
      ) : (
        <>
          <nav className="tabs" aria-label="Seções do campeonato">
            <button
              type="button"
              className={`tab-btn ${activeTab === 'standings' ? 'active' : ''}`}
              onClick={() => setActiveTab('standings')}
            >
              Tabela de Classificação
            </button>
            <button
              type="button"
              className={`tab-btn ${activeTab === 'matches' ? 'active' : ''}`}
              onClick={() => setActiveTab('matches')}
            >
              Sequência de Jogos
            </button>
          </nav>

          {activeTab === 'standings' ? (
            <StandingsTable standings={standings} />
          ) : (
            <MatchList
              teams={state.teams}
              matches={state.matches}
              onSaveScore={updateMatchScore}
              onClearScore={clearMatchScore}
            />
          )}
        </>
      )}

      {showFinishModal && (
        <FinishModal
          standings={standings}
          onCancel={() => setShowFinishModal(false)}
          onConfirmReset={handleConfirmReset}
        />
      )}
    </div>
  );
}
