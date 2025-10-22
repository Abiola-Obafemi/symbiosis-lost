class GameState {
  constructor() {
    this.infectionLevel = 0;
    this.helpedSurvivors = 0;
    this.abandonedSurvivors = 0;
    this.repairedSystems = 0;
    this.timeElapsed = 0;
  }

  spreadInfection(amount) {
    this.infectionLevel = Math.min(this.infectionLevel + amount, 100);
  }

  shouldTriggerEnding() {
    // Trigger ending when:
    // - Infection reaches high level
    // - Player has helped enough survivors/systems
    // - Or enough time has passed
    
    const totalInteractions = this.helpedSurvivors + this.repairedSystems;
    
    return (
      this.infectionLevel >= 85 ||
      totalInteractions >= 6
    );
  }

  getInfectionIntensity() {
    return this.infectionLevel / 100;
  }
}

export default GameState;
