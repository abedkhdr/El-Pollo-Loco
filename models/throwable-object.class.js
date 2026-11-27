class ThrowableObject extends movableObject {
  IMAGES_ROTATION = [
    "img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png",
    "img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png",
    "img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png",
    "img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png",
  ];

  IMAGES_SPLASH = [
    "img/6_salsa_bottle/bottle_rotation/bottle_splash/1_bottle_splash.png",
    "img/6_salsa_bottle/bottle_rotation/bottle_splash/2_bottle_splash.png",
    "img/6_salsa_bottle/bottle_rotation/bottle_splash/3_bottle_splash.png",
    "img/6_salsa_bottle/bottle_rotation/bottle_splash/4_bottle_splash.png",
    "img/6_salsa_bottle/bottle_rotation/bottle_splash/5_bottle_splash.png",
    "img/6_salsa_bottle/bottle_rotation/bottle_splash/6_bottle_splash.png",
  ];

  // Erstellt eine Flasche und wirft sie los.
  constructor(x, y, otherDirection) {
    super().loadImage(
      "img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png",
    );
    this.x = x;
    this.y = y;
    this.otherDirection = otherDirection;
    this.height = 60;
    this.width = 50;
    this.loadImages(this.IMAGES_ROTATION);
    this.loadImages(this.IMAGES_SPLASH);
    this.throw();
  }

  // Bewegt die Flasche bis zum Treffer oder Bodenaufprall.
  throw() {
    this.speedY = 30;
    this.applyGravity();
    this.startRotation();
    this.throwInterval = setInterval(() => {
      if (this.hasHit) {
        return;
      }
      if (this.otherDirection) {
        this.x -= 10;
      } else {
        this.x += 10;
      }
      if (this.y + this.height >= 430) {
        this.hasHit = true;
        this.currentImage = 0;
      }
    }, 25);
  }

  // Zeigt die Drehung und danach das Zerplatzen der Flasche.
  startRotation() {
    this.rotationInterval = setInterval(() => {
      if (this.hasHit) {
        if (this.currentImage >= this.IMAGES_SPLASH.length) {
          this.width = 0;
          this.height = 0;
          clearInterval(this.rotationInterval);
          return;
        }

        this.playAnimation(this.IMAGES_SPLASH);
      } else {
        this.playAnimation(this.IMAGES_ROTATION);
      }
    }, 100);
  }
}
