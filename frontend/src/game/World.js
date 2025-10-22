class World {
  constructor(gameState) {
    this.width = 2400;
    this.height = 800;
    this.gameState = gameState;
    
    // Lab sections
    this.sections = this.generateSections();
    
    // Interactive objects
    this.objects = this.generateObjects();
    
    // Environmental effects
    this.particles = [];
    this.glitchTimer = 0;
  }

  generateSections() {
    return [
      { x: 0, y: 0, width: 600, height: 800, name: 'Entry', infected: 0 },
      { x: 600, y: 0, width: 600, height: 800, name: 'Medical', infected: 0 },
      { x: 1200, y: 0, width: 600, height: 800, name: 'Research', infected: 0 },
      { x: 1800, y: 0, width: 600, height: 800, name: 'Core', infected: 0 }
    ];
  }

  generateObjects() {
    const objects = [];
    
    // Survivors
    objects.push(
      { type: 'survivor', x: 400, y: 350, interacted: false, helped: false },
      { type: 'survivor', x: 900, y: 300, interacted: false, helped: false },
      { type: 'survivor', x: 1400, y: 400, interacted: false, helped: false },
      { type: 'survivor', x: 1900, y: 350, interacted: false, helped: false }
    );
    
    // Consoles
    objects.push(
      { type: 'console', x: 250, y: 250, interacted: false },
      { type: 'console', x: 750, y: 500, interacted: false },
      { type: 'console', x: 1600, y: 300, interacted: false }
    );
    
    // Machines
    objects.push(
      { type: 'machine', x: 500, y: 550, interacted: false },
      { type: 'machine', x: 1100, y: 250, interacted: false },
      { type: 'machine', x: 1700, y: 500, interacted: false },
      { type: 'machine', x: 2100, y: 350, interacted: false }
    );
    
    return objects;
  }

  update(dt, player) {
    this.glitchTimer += dt;
    
    // Update section infection based on global infection
    this.sections.forEach(section => {
      const distance = Math.abs(section.x + section.width / 2 - player.x);
      if (distance < 400) {
        section.infected = Math.min(section.infected + dt * this.gameState.infectionLevel * 0.5, 100);
      }
    });
    
    // Generate infection particles
    if (this.gameState.infectionLevel > 10 && Math.random() < 0.1) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 20,
        vy: (Math.random() - 0.5) * 20,
        life: 1 + Math.random() * 2,
        size: 1 + Math.random() * 3
      });
    }
    
    // Update particles
    this.particles = this.particles.filter(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      return p.life > 0;
    });
  }

  render(ctx, camera, gameState) {
    // Render floor
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, this.width, this.height);
    
    // Render sections
    this.sections.forEach(section => {
      // Section base
      const infectionColor = Math.floor(section.infected * 2.55);
      ctx.fillStyle = `rgba(${30 + infectionColor * 0.2}, ${30}, ${30 + infectionColor * 0.3}, 0.5)`;
      ctx.fillRect(section.x, section.y, section.width, section.height);
      
      // Section borders
      ctx.strokeStyle = `rgba(100, 100, 100, 0.3)`;
      ctx.lineWidth = 2;
      ctx.strokeRect(section.x, section.y, section.width, section.height);
      
      // Infection overlay
      if (section.infected > 10) {
        const glowIntensity = (section.infected / 100) * 0.3;
        ctx.fillStyle = `rgba(0, 255, 136, ${glowIntensity})`;
        ctx.fillRect(section.x, section.y, section.width, section.height);
        
        // Pulsing infection spots
        if (Math.random() < 0.05) {
          const spotX = section.x + Math.random() * section.width;
          const spotY = section.y + Math.random() * section.height;
          const gradient = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, 30);
          gradient.addColorStop(0, 'rgba(0, 255, 136, 0.6)');
          gradient.addColorStop(1, 'rgba(0, 255, 136, 0)');
          ctx.fillStyle = gradient;
          ctx.fillRect(spotX - 30, spotY - 30, 60, 60);
        }
      }
      
      // Section labels
      ctx.fillStyle = 'rgba(150, 150, 150, 0.5)';
      ctx.font = '20px VT323';
      ctx.fillText(section.name, section.x + 20, section.y + 40);
    });
    
    // Render grid lines (lab aesthetic)
    ctx.strokeStyle = 'rgba(80, 80, 80, 0.2)';
    ctx.lineWidth = 1;
    for (let x = 0; x < this.width; x += 50) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.height);
      ctx.stroke();
    }
    for (let y = 0; y < this.height; y += 50) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();
    }
    
    // Render objects
    this.objects.forEach(obj => {
      if (obj.type === 'survivor') {
        this.renderSurvivor(ctx, obj, gameState);
      } else if (obj.type === 'console') {
        this.renderConsole(ctx, obj, gameState);
      } else if (obj.type === 'machine') {
        this.renderMachine(ctx, obj, gameState);
      }
    });
    
    // Render particles
    this.particles.forEach(p => {
      const alpha = p.life / 2;
      ctx.fillStyle = `rgba(0, 255, 136, ${alpha})`;
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    });
    
    // Render walls (breathing effect)
    this.renderBreathingWalls(ctx, gameState);
  }

  renderSurvivor(ctx, survivor, gameState) {
    const infected = survivor.helped;
    const pulseOffset = Math.sin(Date.now() / 500) * 2;
    
    // Body
    ctx.fillStyle = infected ? '#00ff88' : '#ffb84d';
    if (infected) {
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#00ff88';
    }
    ctx.fillRect(survivor.x - 8, survivor.y - 12 + pulseOffset, 16, 24);
    
    // Head
    ctx.fillStyle = infected ? '#00cc66' : '#e8d4a2';
    ctx.fillRect(survivor.x - 6, survivor.y - 20, 12, 12);
    
    // Eyes
    ctx.fillStyle = infected ? '#00ff88' : '#2c3e50';
    ctx.fillRect(survivor.x - 3, survivor.y - 16, 2, 2);
    ctx.fillRect(survivor.x + 1, survivor.y - 16, 2, 2);
    
    ctx.shadowBlur = 0;
    
    // Interaction indicator
    if (!survivor.interacted) {
      ctx.fillStyle = 'rgba(255, 184, 77, 0.8)';
      ctx.font = '16px VT323';
      ctx.fillText('[E]', survivor.x - 10, survivor.y - 35);
    }
    
    // Infection particles
    if (infected) {
      for (let i = 0; i < 3; i++) {
        const angle = (Date.now() / 1000 + i * Math.PI * 2 / 3) % (Math.PI * 2);
        const radius = 15 + Math.sin(Date.now() / 300) * 3;
        const px = survivor.x + Math.cos(angle) * radius;
        const py = survivor.y + Math.sin(angle) * radius;
        ctx.fillStyle = `rgba(0, 255, 136, ${0.5 + Math.random() * 0.3})`;
        ctx.fillRect(px - 1, py - 1, 2, 2);
      }
    }
  }

  renderConsole(ctx, console, gameState) {
    const infected = console.interacted;
    
    // Console base
    ctx.fillStyle = infected ? '#00aa66' : '#555';
    ctx.fillRect(console.x - 16, console.y - 12, 32, 24);
    
    // Screen
    const screenColor = infected ? '#00ff88' : '#00a8ff';
    ctx.fillStyle = screenColor;
    ctx.fillRect(console.x - 12, console.y - 8, 24, 16);
    
    // Screen flicker
    if (Math.random() < 0.1) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.fillRect(console.x - 12, console.y - 8, 24, 16);
    }
    
    // Interaction indicator
    if (!console.interacted) {
      ctx.fillStyle = 'rgba(0, 168, 255, 0.8)';
      ctx.font = '16px VT323';
      ctx.fillText('[E]', console.x - 10, console.y - 20);
    }
    
    // Infection spread from console
    if (infected && gameState.infectionLevel > 30) {
      const gradient = ctx.createRadialGradient(console.x, console.y, 0, console.x, console.y, 40);
      gradient.addColorStop(0, 'rgba(0, 255, 136, 0.4)');
      gradient.addColorStop(1, 'rgba(0, 255, 136, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(console.x - 40, console.y - 40, 80, 80);
    }
  }

  renderMachine(ctx, machine, gameState) {
    const infected = machine.interacted;
    const pulse = Math.sin(Date.now() / 400) * 0.3 + 0.7;
    
    // Machine body
    ctx.fillStyle = infected ? `rgba(0, ${150 * pulse}, 120, 0.8)` : '#666';
    ctx.fillRect(machine.x - 20, machine.y - 16, 40, 32);
    
    // Details
    ctx.fillStyle = infected ? '#00ff88' : '#888';
    ctx.fillRect(machine.x - 16, machine.y - 12, 8, 8);
    ctx.fillRect(machine.x + 8, machine.y - 12, 8, 8);
    ctx.fillRect(machine.x - 16, machine.y + 4, 32, 4);
    
    // Lights
    ctx.fillStyle = infected ? `rgba(0, 255, 136, ${pulse})` : `rgba(255, 0, 0, ${pulse})`;
    ctx.fillRect(machine.x - 4, machine.y - 10, 3, 3);
    ctx.fillRect(machine.x + 1, machine.y - 10, 3, 3);
    
    // Interaction indicator
    if (!machine.interacted) {
      ctx.fillStyle = 'rgba(150, 150, 150, 0.8)';
      ctx.font = '16px VT323';
      ctx.fillText('[E]', machine.x - 10, machine.y - 25);
    }
  }

  renderBreathingWalls(ctx, gameState) {
    if (gameState.infectionLevel > 40) {
      const breathe = Math.sin(Date.now() / 1000) * 10;
      const intensity = (gameState.infectionLevel - 40) / 60;
      
      // Top wall breathing
      ctx.fillStyle = `rgba(0, 255, 136, ${intensity * 0.2})`;
      ctx.fillRect(0, breathe, this.width, 20);
      
      // Bottom wall breathing
      ctx.fillRect(0, this.height - 20 - breathe, this.width, 20);
    }
  }

  getInteractableObjects(x, y, radius) {
    return this.objects.filter(obj => {
      const dx = obj.x - x;
      const dy = obj.y - y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      return distance < radius;
    });
  }
}

export default World;
