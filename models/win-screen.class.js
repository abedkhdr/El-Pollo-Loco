class WinScreen extends DrawableObject {
  // Bereitet den Sieg-Schriftzug mittig im Spielfeld vor.
  constructor() {
    super();
    this.loadImage("img/You won, you lost/You Won B.png");
    this.width = 600;
    this.height = this.width * 207 / 987;
    this.x = (720 - this.width) / 2;
    this.y = (480 - this.height) / 2;
  }
}
