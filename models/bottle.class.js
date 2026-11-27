class Bottle extends DrawableObject {
  // Stellt eine Flasche zum Einsammeln auf den Boden.
  constructor(x) {
    super();
    this.loadImage("img/6_salsa_bottle/1_salsa_bottle_on_ground.png");
    this.x = x;
    this.y = 350;
    this.width = 60;
    this.height = 80;
  }
}
