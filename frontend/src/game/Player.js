class Player {
  constructor(x, y, gameState) {
    this.x = x;
    this.y = y;
    this.width = 16;
    this.height = 24;
    this.speed = 150;
    this.vx = 0;
    this.vy = 0;
    this.gameState = gameState;
    
    // Animation
    this.animationFrame = 0;
    this.animationTimer = 0;
    this.facing = 'right';
  }

  update(dt) {
    // Update position
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    
    // Update animation
    if (this.vx !== 0 || this.vy !== 0) {
      this.animationTimer += dt;
      if (this.animationTimer > 0.15) {
        this.animationFrame = (this.animationFrame + 1) % 4;
        this.animationTimer = 0;
      }
    } else {
      this.animationFrame = 0;
    }
    
    // Update facing direction
    if (this.vx > 0) this.facing = 'right';
    if (this.vx < 0) this.facing = 'left';
  }

  render(ctx) {
    // Infection glow effect
    if (this.gameState.infectionLevel > 30) {
      const glowIntensity = this.gameState.infectionLevel / 100;
      ctx.shadowBlur = 20 * glowIntensity;
      ctx.shadowColor = '#00ff88';
    }
    
    // Body (simple rectangle)
    ctx.fillStyle = '#3498db';
    ctx.fillRect(this.x - this.width / 2, this.y - this.height / 2, this.width, this.height);
    
    // Head
    ctx.fillStyle = '#e8d4a2';
    ctx.fillRect(this.x - 6, this.y - this.height / 2 - 8, 12, 12);
    
    // Eyes
    const eyeColor = this.gameState.infectionLevel > 50 ? '#00ff88' : '#2c3e50';
    ctx.fillStyle = eyeColor;
    const eyeOffsetX = this.facing === 'right' ? 2 : -2;
    ctx.fillRect(this.x + eyeOffsetX - 3, this.y - this.height / 2 - 4, 2, 2);
    ctx.fillRect(this.x + eyeOffsetX + 1, this.y - this.height / 2 - 4, 2, 2);
    
    // Arms (animated)
    ctx.fillStyle = '#e8d4a2';
    const armOffset = Math.sin(this.animationFrame) * 3;
    ctx.fillRect(this.x - this.width / 2 - 3, this.y - 6 + armOffset, 3, 10);
    ctx.fillRect(this.x + this.width / 2, this.y - 6 - armOffset, 3, 10);
    
    // Legs (animated)
    ctx.fillStyle = '#2c3e50';
    const legOffset = Math.sin(this.animationFrame + Math.PI) * 4;
    ctx.fillRect(this.x - 4, this.y + this.height / 2 + legOffset, 3, 8);
    ctx.fillRect(this.x + 1, this.y + this.height / 2 - legOffset, 3, 8);
    
    // Infection particles around player
    if (this.gameState.infectionLevel > 20) {
      for (let i = 0; i < 5; i++) {
        const angle = (Date.now() / 1000 + i * Math.PI / 2.5) % (Math.PI * 2);
        const radius = 20 + Math.sin(Date.now() / 500) * 5;
        const px = this.x + Math.cos(angle) * radius;
        const py = this.y + Math.sin(angle) * radius;
        
        ctx.fillStyle = `rgba(0, 255, 136, ${0.3 + Math.random() * 0.3})`;
        ctx.fillRect(px - 1, py - 1, 2, 2);
      }
    }
    
    ctx.shadowBlur = 0;
  }

  setVelocity(vx, vy) {
    this.vx = vx;
    this.vy = vy;
  }
}

export default Player;
