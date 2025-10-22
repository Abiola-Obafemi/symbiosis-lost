import Player from './Player';
import World from './World';
import InputHandler from './InputHandler';
import Camera from './Camera';
import GameState from './GameState';

class Game {
  constructor(canvas, ctx, callbacks) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.callbacks = callbacks;
    
    this.lastTimestamp = 0;
    this.waitingForChoice = false;
    this.pendingSurvivor = null;
    
    // Initialize game state
    this.gameState = new GameState();
    
    // Initialize world
    this.world = new World(this.gameState);
    
    // Initialize player
    this.player = new Player(100, 400, this.gameState);
    
    // Initialize camera
    this.camera = new Camera(canvas.width, canvas.height, this.world.width, this.world.height);
    
    // Initialize input
    this.inputHandler = new InputHandler(this.player, this);
    
    // Show initial dialogue
    setTimeout(() => {
      this.showIntroDialogue();
    }, 500);
  }

  showIntroDialogue() {
    const messages = [
      "System online. Welcome back, Technician.",
      "I am EVA - Emergency Virtual Assistant. You are humanity's last hope.",
      "The laboratory systems are failing. The survivors need your help.",
      "Use WASD or Arrow keys to move. Press E to interact with systems and survivors.",
      "Time is critical. Begin repairs immediately."
    ];
    
    let index = 0;
    const showNext = () => {
      if (index < messages.length) {
        this.callbacks.onDialogue(messages[index], 'EVA');
        index++;
        setTimeout(showNext, 3000);
      }
    };
    showNext();
  }

  update(timestamp) {
    if (this.waitingForChoice) return;
    
    const deltaTime = timestamp - this.lastTimestamp;
    this.lastTimestamp = timestamp;
    const dt = Math.min(deltaTime / 1000, 0.1);

    // Update player
    this.player.update(dt);
    
    // Update world
    this.world.update(dt, this.player);
    
    // Update camera to follow player
    this.camera.follow(this.player.x, this.player.y);
    
    // Check interactions
    if (this.inputHandler.interactPressed) {
      this.checkInteractions();
      this.inputHandler.interactPressed = false;
    }
    
    // Update infection level
    this.callbacks.onInfectionUpdate(this.gameState.infectionLevel);
    
    // Check for ending
    if (this.gameState.shouldTriggerEnding()) {
      this.callbacks.onEnding();
    }
  }

  checkInteractions() {
    // Check for nearby interactables
    const nearbyObjects = this.world.getInteractableObjects(this.player.x, this.player.y, 80);
    
    if (nearbyObjects.length > 0) {
      const obj = nearbyObjects[0];
      
      if (obj.type === 'survivor') {
        if (!obj.interacted) {
          this.handleSurvivorInteraction(obj);
        }
      } else if (obj.type === 'console') {
        if (!obj.interacted) {
          this.handleConsoleInteraction(obj);
        }
      } else if (obj.type === 'machine') {
        if (!obj.interacted) {
          this.handleMachineInteraction(obj);
        }
      } else if (obj.type === 'door') {
        if (!obj.unlocked) {
          this.handleDoorInteraction(obj);
        }
      }
    }
  }

  handleSurvivorInteraction(survivor) {
    const dialogues = [
      "Please... help me. I can't move. The systems are malfunctioning.",
      "The infection... something's spreading. But I need your help to escape.",
      "I'm trapped here. My leg is injured. Can you free me?",
      "Something's wrong with this place... the air feels heavy. Please help.",
      "I've been here for days. The systems keep failing. Help me get out.",
      "My colleague didn't make it. Please, I don't want to die here."
    ];
    
    const dialogue = dialogues[Math.floor(Math.random() * dialogues.length)];
    this.callbacks.onDialogue(dialogue, 'SURVIVOR');
    this.pendingSurvivor = survivor;
    
    setTimeout(() => {
      this.callbacks.onChoices({
        help: 'Help the survivor',
        abandon: 'Leave them behind'
      });
      
      this.waitingForChoice = true;
    }, 2000);
  }

  handlePlayerChoice(choice) {
    if (this.pendingSurvivor) {
      const survivor = this.pendingSurvivor;
      survivor.interacted = true;
      
      if (choice === 'help') {
        survivor.helped = true;
        this.gameState.spreadInfection(15);
        this.gameState.helpedSurvivors++;
        
        setTimeout(() => {
          this.callbacks.onDialogue(
            "Thank you... I feel... strange. But better. I think.",
            'SURVIVOR'
          );
        }, 500);
        
        setTimeout(() => {
          this.callbacks.onDialogue(
            "Compassion detected. Subject showing optimal behavior patterns. Continue.",
            'EVA'
          );
        }, 3000);
      } else {
        // Abandon
        survivor.helped = false;
        survivor.abandoned = true;
        this.gameState.abandonedSurvivors++;
        
        setTimeout(() => {
          this.callbacks.onDialogue(
            "Wait... please don't leave me! PLEASE!",
            'SURVIVOR'
          );
        }, 500);
        
        setTimeout(() => {
          this.callbacks.onDialogue(
            "Interesting. Subject displays selective empathy. Continue observation.",
            'EVA'
          );
        }, 3000);
      }
      
      this.pendingSurvivor = null;
    }
    
    this.waitingForChoice = false;
  }

  handleConsoleInteraction(console) {
    this.callbacks.onDialogue(
      "System console detected. Running diagnostics... Initiating repairs.",
      'EVA'
    );
    
    setTimeout(() => {
      console.interacted = true;
      this.gameState.spreadInfection(10);
      this.gameState.repairedSystems++;
      
      this.callbacks.onDialogue(
        "Console repaired. Power restored to sector. Atmospheric processors stabilizing.",
        'EVA'
      );
    }, 2000);
  }

  handleMachineInteraction(machine) {
    this.callbacks.onDialogue(
      "Critical machinery detected. Analyzing system failures... Attempting repair.",
      'EVA'
    );
    
    setTimeout(() => {
      machine.interacted = true;
      this.gameState.spreadInfection(12);
      this.gameState.repairedSystems++;
      
      const messages = [
        "Machinery restored. Life support systems operational.",
        "Equipment repaired. Decontamination systems online.",
        "Systems nominal. You're doing excellent work, Technician.",
        "Repair successful. Environmental controls restored."
      ];
      
      this.callbacks.onDialogue(
        messages[Math.floor(Math.random() * messages.length)],
        'EVA'
      );
    }, 2000);
  }

  handleDoorInteraction(door) {
    if (this.gameState.repairedSystems >= door.requiresRepairs) {
      door.unlocked = true;
      this.callbacks.onDialogue(
        `Door unlocked. Access granted to ${door.nextArea}.`,
        'EVA'
      );
    } else {
      this.callbacks.onDialogue(
        `Door locked. Repair ${door.requiresRepairs} systems to unlock access.`,
        'EVA'
      );
    }
  }

  render() {
    // Clear canvas
    this.ctx.fillStyle = '#0a0a0a';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Save context
    this.ctx.save();
    
    // Apply camera transform
    this.ctx.translate(-this.camera.x, -this.camera.y);
    
    // Render world
    this.world.render(this.ctx, this.camera, this.gameState);
    
    // Render player
    this.player.render(this.ctx);
    
    // Restore context
    this.ctx.restore();
    
    // Render infection overlay
    this.renderInfectionOverlay();
  }

  renderInfectionOverlay() {
    if (this.gameState.infectionLevel > 0) {
      const intensity = this.gameState.infectionLevel / 100;
      
      // Vignette effect
      const gradient = this.ctx.createRadialGradient(
        this.canvas.width / 2,
        this.canvas.height / 2,
        this.canvas.width * 0.3,
        this.canvas.width / 2,
        this.canvas.height / 2,
        this.canvas.width * 0.7
      );
      
      gradient.addColorStop(0, `rgba(0, 255, 136, 0)`);
      gradient.addColorStop(1, `rgba(0, 255, 136, ${intensity * 0.2})`);
      
      this.ctx.fillStyle = gradient;
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      
      // Random glitch rectangles
      if (Math.random() < intensity * 0.1) {
        this.ctx.fillStyle = `rgba(0, 255, 136, ${Math.random() * 0.3})`;
        const x = Math.random() * this.canvas.width;
        const y = Math.random() * this.canvas.height;
        const w = Math.random() * 100 + 50;
        const h = Math.random() * 20 + 5;
        this.ctx.fillRect(x, y, w, h);
      }
    }
  }

  cleanup() {
    if (this.inputHandler) {
      this.inputHandler.cleanup();
    }
  }
}

export default Game;
