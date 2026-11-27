class Level {
  enemies;
  clouds;
  backgroundObjects;
  level_end_x = 2500;

  // Speichert Gegner, Wolken und Hintergrund fürs Level.
  constructor(enemies, clouds, backgroundObjects) {
    this.enemies = enemies;
    this.clouds = clouds;
    this.backgroundObjects = backgroundObjects;
  }
}
