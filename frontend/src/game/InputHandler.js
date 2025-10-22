class InputHandler {
  constructor(player, game) {
    this.player = player;
    this.game = game;
    this.keys = {};
    this.interactPressed = false;
    
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
    
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
  }

  handleKeyDown(e) {
    this.keys[e.key.toLowerCase()] = true;
    
    // Interact key
    if (e.key.toLowerCase() === 'e' || e.key === ' ') {
      this.interactPressed = true;
    }
    
    // Update player velocity
    this.updatePlayerVelocity();
  }

  handleKeyUp(e) {
    this.keys[e.key.toLowerCase()] = false;
    this.updatePlayerVelocity();
  }

  updatePlayerVelocity() {
    let vx = 0;
    let vy = 0;
    
    // Horizontal movement
    if (this.keys['a'] || this.keys['arrowleft']) {
      vx -= this.player.speed;
    }
    if (this.keys['d'] || this.keys['arrowright']) {
      vx += this.player.speed;
    }
    
    // Vertical movement
    if (this.keys['w'] || this.keys['arrowup']) {
      vy -= this.player.speed;
    }
    if (this.keys['s'] || this.keys['arrowdown']) {
      vy += this.player.speed;
    }
    
    // Normalize diagonal movement
    if (vx !== 0 && vy !== 0) {
      const magnitude = Math.sqrt(vx * vx + vy * vy);
      vx = (vx / magnitude) * this.player.speed;
      vy = (vy / magnitude) * this.player.speed;
    }
    
    this.player.setVelocity(vx, vy);
  }

  cleanup() {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
  }
}

export default InputHandler;
