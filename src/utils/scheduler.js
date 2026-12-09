/**
 * Gera a sequência de jogos de ida e volta usando o Método do Círculo (Round-Robin).
 * - Para N par (ex: 4 times): A x B, C x D na rodada 1; nenhum time joga 2 vezes seguidas.
 * - Para N ímpar (ex: 3 times): usa um BYE virtual para evitar que um time jogue 3 vezes seguidas.
 */
export function generateMatches(teams) {
  const list = teams.map((t) => t.id);
  const hasBye = list.length % 2 !== 0;

  if (hasBye) {
    list.push('BYE');
  }

  const n = list.length;
  const roundsCount = n - 1;
  const half = n / 2;
  const firstTurn = [];

  const rotating = list.slice(1);
  const fixed = list[0];

  for (let roundIdx = 0; roundIdx < roundsCount; roundIdx++) {
    const current = [fixed, ...rotating];

    for (let i = 0; i < half; i++) {
      const home = current[i];
      const away = current[n - 1 - i];

      if (home !== 'BYE' && away !== 'BYE') {
        // Alterna mando a cada rodada para equilibrar jogos em casa/fora
        const flip = roundIdx % 2 === 1 && i === 0;
        firstTurn.push({
          round: roundIdx + 1,
          turn: 'ida',
          homeId: flip ? away : home,
          awayId: flip ? home : away,
        });
      }
    }

    // Rotaciona no sentido horário mantendo o primeiro elemento fixo
    const last = rotating.pop();
    rotating.unshift(last);
  }

  // Segundo turno (volta): inverte mandante e visitante
  const secondTurn = firstTurn.map((match, index) => ({
    round: match.round + roundsCount,
    turn: 'volta',
    homeId: match.awayId,
    awayId: match.homeId,
    orderOffset: index,
  }));

  const allMatches = [...firstTurn, ...secondTurn].map((m, idx) => ({
    id: idx + 1,
    round: m.round,
    turn: m.turn,
    homeId: m.homeId,
    awayId: m.awayId,
    homeGoals: null,
    awayGoals: null,
    played: false,
  }));

  return allMatches;
}
