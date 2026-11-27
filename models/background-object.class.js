class backgroundObject extends movableObject {
  width = 720;
  height = 480;

  // Lädt ein Hintergrundbild und setzt es an seinen Platz.
  constructor(imagePath, x) {
    super().loadImage(imagePath);
    this.x = x;
    this.y = 480 - this.height; // 480 - 400
  }
}
