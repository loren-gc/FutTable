/*
import React, { useState } from 'react';

export default function FinishModal({ standings, onCancel, onConfirmReset }) {
  const [step, setStep] = useState('confirm'); // 'confirm' | 'winner'

  const leader = standings[0];
  const anyPlayed = standings.some((t) => t.played > 0);

  if (step === 'confirm') {
    return (
      <div className="modal-overlay">
        <div className="modal-content">
          <h2>Encerrar Campeonato</h2>
          <p>Tem certeza de que quer encerrar o campeonato?</p>
          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancelar
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => setStep('winner')}
            >
              Sim, encerrar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Campeonato Encerrado!</h2>

        {anyPlayed && leader ? (
          <div className="winner-box">
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#854d0e' }}>
              CAMPEÃO
            </span>
            <div className="winner-name">
              <span
                className="color-dot"
                style={{ backgroundColor: leader.color, width: 22, height: 22 }}
              />
              <span>{leader.name}</span>
            </div>
            <span style={{ fontSize: '0.9rem', color: '#713f12' }}>
              {leader.points} pts &bull; {leader.wins}V {leader.draws}E {leader.losses}D &bull; SG {leader.goalDiff >= 0 ? `+${leader.goalDiff}` : leader.goalDiff}
            </span>
          </div>
        ) : (
          <p>Nenhuma partida foi registrada neste campeonato.</p>
        )}

        <button
          type="button"
          className="btn btn-primary"
          style={{ width: '100%' }}
          onClick={onConfirmReset}
        >
          Voltar para a Página Inicial
        </button>
      </div>
    </div>
  );
}
*/

import React, { useState } from 'react';

const FINISH_PASSWORD = 'fute2026'; // Altere para a senha do seu campeonato

export default function FinishModal({ standings, onCancel, onConfirmReset }) {
  const [step, setStep] = useState('confirm'); // 'confirm' | 'winner'
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const leader = standings[0];
  const anyPlayed = standings.some((t) => t.played > 0);

  const handleConfirmSubmit = (e) => {
    e.preventDefault();
    if (password.trim() !== FINISH_PASSWORD) {
      setError('Senha incorreta. Tente novamente.');
      return;
    }
    setError('');
    setStep('winner');
  };

  if (step === 'confirm') {
    return (
      <div className="modal-overlay">
        <div className="modal-content">
          <h2>Encerrar Campeonato</h2>
          <p>Tem certeza de que quer encerrar o campeonato?</p>

          <form onSubmit={handleConfirmSubmit}>
            <input
              type="password"
              className="password-input"
              placeholder="Digite a senha para encerrar"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              autoFocus
            />

            {error && <p className="password-error">{error}</p>}

            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onCancel}
              >
                Cancelar
              </button>
              <button type="submit" className="btn btn-danger">
                Sim, encerrar
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Campeonato Encerrado!</h2>

        {anyPlayed && leader ? (
          <div className="winner-box">
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#854d0e' }}>
              CAMPEÃO
            </span>
            <div className="winner-name">
              <span
                className="color-dot"
                style={{ backgroundColor: leader.color, width: 22, height: 22 }}
              />
              <span>{leader.name}</span>
            </div>
            <span style={{ fontSize: '0.9rem', color: '#713f12' }}>
              {leader.points} pts &bull; {leader.wins}V {leader.draws}E {leader.losses}D &bull; SG {leader.goalDiff >= 0 ? `+${leader.goalDiff}` : leader.goalDiff}
            </span>
          </div>
        ) : (
          <p>Nenhuma partida foi registrada neste campeonato.</p>
        )}

        <button
          type="button"
          className="btn btn-primary"
          style={{ width: '100%' }}
          onClick={onConfirmReset}
        >
          Voltar para a Página Inicial
        </button>
      </div>
    </div>
  );
}
