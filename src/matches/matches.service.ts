import { Injectable } from '@nestjs/common';

@Injectable()
export class MatchesService {

  private matches = [
    {
      id: 1,
      tournamentId: 1,
      homeTeam: "Team A",
      awayTeam: "Team B",
      score: "0-0"
    }
  ];

  // 📌 partidos por torneo
  getByTournament(id: string) {
    return this.matches.filter(
      m => m.tournamentId == Number(id)
    );
  }

  // 📌 partido por ID
  getById(id: string) {
    return this.matches.find(
      m => m.id == Number(id)
    );
  }

  // 📌 actualizar marcador
  update(id: string, data: { score: string }) {
    const match = this.matches.find(
      m => m.id == Number(id)
    );

    if (match) {
      match.score = data.score;
    }

    return match;
  }
}
