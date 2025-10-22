class Camera {
  constructor(viewportWidth, viewportHeight, worldWidth, worldHeight) {
    this.viewportWidth = viewportWidth;
    this.viewportHeight = viewportHeight;
    this.worldWidth = worldWidth;
    this.worldHeight = worldHeight;
    
    this.x = 0;
    this.y = 0;
    
    // Smooth follow parameters
    this.smoothing = 0.1;
    this.targetX = 0;
    this.targetY = 0;
  }

  follow(targetX, targetY) {
    // Center camera on target
    this.targetX = targetX - this.viewportWidth / 2;
    this.targetY = targetY - this.viewportHeight / 2;
    
    // Clamp to world bounds
    this.targetX = Math.max(0, Math.min(this.targetX, this.worldWidth - this.viewportWidth));
    this.targetY = Math.max(0, Math.min(this.targetY, this.worldHeight - this.viewportHeight));
    
    // Smooth interpolation
    this.x += (this.targetX - this.x) * this.smoothing;
    this.y += (this.targetY - this.y) * this.smoothing;
  }

  shake(intensity, duration) {
    // Camera shake effect for impact
    const startTime = Date.now();
    const originalX = this.x;
    const originalY = this.y;
    
    const shakeInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      if (elapsed > duration) {
        clearInterval(shakeInterval);
        return;
      }
      
      const progress = elapsed / duration;
      const currentIntensity = intensity * (1 - progress);
      
      this.x = originalX + (Math.random() - 0.5) * currentIntensity;
      this.y = originalY + (Math.random() - 0.5) * currentIntensity;
    }, 16);
  }

  resize(width, height) {
    this.viewportWidth = width;
    this.viewportHeight = height;
  }
}

export default Camera;
