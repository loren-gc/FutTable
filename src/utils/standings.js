/**
 * Calcula a tabela de classificação a partir dos times e partidas finalizadas.
 * Vitória = +3 pts | Empate = +1 pt | Derrota = 0 pts
 */
export function calculateStandings(teams, matches) {
  const table = {};

  for (const team of teams) {
    table[team.id] = {
      id: team.id,
      name: team.name,
      color: team.color,
      played: 0,
      wins: 0,
      draws: 0,
      losses: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      goalDiff: 0,
      points: 0,
    };
  }

  for (const match of matches) {
    if (!match.played || match.homeGoals === null || match.awayGoals === null) {
      continue;
    }

    const home = table[match.homeId];
    const away = table[match.awayId];
    if (!home || !away) continue;

    const hg = Number(match.homeGoals);
    const ag = Number(match.awayGoals);

    home.played += 1;
    away.played += 1;

    home.goalsFor += hg;
    home.goalsAgainst += ag;
    away.goalsFor += ag;
    away.goalsAgainst += hg;

    if (hg > ag) {
      home.wins += 1;
      home.points += 3;
      away.losses += 1;
    } else if (hg < ag) {
      away.wins += 1;
      away.points += 3;
      home.losses += 1;
    } else {
      home.draws += 1;
      away.draws += 1;
      home.points += 1;
      away.points += 1;
    }
  }

  const rows = Object.values(table).map((row) => ({
    ...row,
    goalDiff: row.goalsFor - row.goalsAgainst,
  }));

  rows.sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.wins !== a.wins) return b.wins - a.wins;
    if (b.goalDiff !== a.goalDiff) return b.goalDiff - a.goalDiff;
    if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
    return a.name.localeCompare(b.name);
  });

  return rows;
}
