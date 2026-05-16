import { Controller, Get, Param, Patch, Body } from '@nestjs/common';
import { MatchesService } from './matches.service';

@Controller()
export class MatchesController {
  constructor(private readonly matchesService: MatchesService) {}

  // 📌 Partidos por torneo
  @Get('tournaments/:id/matches')
  getTournamentMatches(@Param('id') id: string) {
    return this.matchesService.getByTournament(id);
  }

  // 📌 Partido por ID
  @Get('matches/:id')
  getMatch(@Param('id') id: string) {
    return this.matchesService.getById(id);
  }

  // 📌 Actualizar marcador
  @Patch('matches/:id')
  updateMatch(
    @Param('id') id: string,
    @Body() body: { score: string }
  ) {
    return this.matchesService.update(id, body);
  }
}
