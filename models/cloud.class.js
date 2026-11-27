class Cloud extends movableObject {
  y = 20;
  width = 500;
  height = 250;

  // Setzt eine Wolke an eine zufällige Stelle.
  constructor() {
    super().loadImage("img/5_background/layers/4_clouds/1.png");

    this.x = Math.random() * 500;

    this.animate();
  }

  // Schiebt die Wolke ein kleines Stück nach links.
  animate() {
    this.moveLeft();
  }
}
