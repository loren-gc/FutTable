import { useState, useEffect } from 'react';
import { doc, onSnapshot, setDoc, runTransaction } from 'firebase/firestore';
import { db } from '../firebase';

const TOURNAMENT_DOC = doc(db, 'tournaments', 'current');

const DEFAULT_STATE = {
  status: 'setup', // 'setup' | 'active'
  teams: [],
  matches: [],
};

export function useTournamentStorage() {
  const [state, setState] = useState(DEFAULT_STATE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      TOURNAMENT_DOC,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          setState({
            status: data.status || 'setup',
            teams: data.teams || [],
            matches: data.matches || [],
          });
        } else {
          setState(DEFAULT_STATE);
        }
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error('Erro ao conectar ao Firebase:', err);
        setError('Não foi possível conectar ao Firebase. Verifique as configurações.');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const startTournament = async (teams, matches) => {
    await setDoc(TOURNAMENT_DOC, {
      status: 'active',
      teams,
      matches,
      updatedAt: Date.now(),
    });
  };

  const updateMatchScore = async (matchId, homeGoals, awayGoals) => {
    await runTransaction(db, async (transaction) => {
      const snapshot = await transaction.get(TOURNAMENT_DOC);
      if (!snapshot.exists()) return;

      const data = snapshot.data();
      const updatedMatches = (data.matches || []).map((m) =>
        m.id === matchId
          ? {
              ...m,
              homeGoals,
              awayGoals,
              played: homeGoals !== null && awayGoals !== null,
            }
          : m
      );

      transaction.update(TOURNAMENT_DOC, {
        matches: updatedMatches,
        updatedAt: Date.now(),
      });
    });
  };

  const clearMatchScore = async (matchId) => {
    await runTransaction(db, async (transaction) => {
      const snapshot = await transaction.get(TOURNAMENT_DOC);
      if (!snapshot.exists()) return;

      const data = snapshot.data();
      const updatedMatches = (data.matches || []).map((m) =>
        m.id === matchId
          ? { ...m, homeGoals: null, awayGoals: null, played: false }
          : m
      );

      transaction.update(TOURNAMENT_DOC, {
        matches: updatedMatches,
        updatedAt: Date.now(),
      });
    });
  };

  const resetTournament = async () => {
    await setDoc(TOURNAMENT_DOC, {
      ...DEFAULT_STATE,
      updatedAt: Date.now(),
    });
  };

  return {
    state,
    loading,
    error,
    startTournament,
    updateMatchScore,
    clearMatchScore,
    resetTournament,
  };
}
