class Coin extends movableObject {
  IMAGES = [
    "img/8_coin/coin_1.png",
    "img/8_coin/coin_2.png",
  ];

  // Platziert eine Münze und startet ihr Glänzen.
  constructor(x, y) {
    super();
    this.loadImage(this.IMAGES[0]);
    this.loadImages(this.IMAGES);
    this.x = x;
    this.y = y;
    this.width = 100;
    this.height = 100;
    this.animate();
  }

  // Wechselt die Bilder, damit die Münze glänzt.
  animate() {
    this.animationInterval = setInterval(() => {
      this.playAnimation(this.IMAGES);
    }, 300);
  }
}
