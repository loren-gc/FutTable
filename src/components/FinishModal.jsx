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
