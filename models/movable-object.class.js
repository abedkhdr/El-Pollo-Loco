class movableObject extends DrawableObject {
  speed = 0.15;
  otherDirection = false;
  speedY = 0;
  acceleration = 2;
  energy = 100;

  lastHit = 0;

  // Zieht die Figur oder Flasche nach unten.
  applyGravity() {
    setInterval(() => {
      if (this.hasHit) {
        return;
      }
      if (this.isAboveGround() || this.speedY > 0) {
        this.y -= this.speedY;
        this.speedY -= this.acceleration;
      }
    }, 1000 / 25);
  }

  // Prüft, ob die Figur noch in der Luft ist; Flaschen zählen immer dazu.
  isAboveGround() {
    if (this instanceof ThrowableObject) {
      return true;
    } else {
      return this.y < 150;
    }
  }

  // Zieht bei einem Treffer 5 Leben ab.
  hit() {
    this.energy -= 5;
    if (this.energy < 0) {
      this.energy = 0;
    } else {
      this.lastHit = new Date().getTime();
    }
  }

  // Zieht bei einem Flaschentreffer 50 Leben ab.
  hitByBottle() {
    this.energy -= 50;
    if (this.energy < 0) {
      this.energy = 0;
    }
    this.lastHit = new Date().getTime();
  }

  // Prüft, ob die Figur gerade getroffen wurde.
  isHurt() {
    let timepassed = new Date().getTime() - this.lastHit;
    timepassed = timepassed / 1000;
    return timepassed < 0.5;
  }

  // Prüft, ob die Figur keine Leben mehr hat.
  isDead() {
    return this.energy <= 0;
  }

  // Prüft, ob sich zwei Gegenstände oder Figuren berühren.
  isColliding(mo) {
    return (
      this.x + this.width > mo.x &&
      this.y + this.height > mo.y &&
      this.x < mo.x + mo.width &&
      this.y < mo.y + mo.height
    );
  }

  // Zeigt das nächste Bild einer Animation.
  playAnimation(images) {
    let i = this.currentImage % images.length;
    let path = images[i];
    this.img = this.imageCache[path];
    this.currentImage++;
  }

  // Bewegt die Figur nach rechts.
  moveRight() {
    this.x += this.speed;
  }

  // Bewegt die Figur nach links.
  moveLeft() {
    this.x -= this.speed;
  }

  // Gibt der Figur einen Schub nach oben.
  jump() {
    this.speedY = 30;
  }
}

// if(Character.x+Character.width > Chicken.x &&
//   Character.y+Character.height > Chicken.y &&
//   Character.x < Chicken.x &&
//   Character.y<Chicken.y+Chicken.height
// )
