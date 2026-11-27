let level1;

// Erstellt die Gegner und den Hintergrund fürs Level.
function initLevel() {
  level1 = new Level(
    [
      new Chicken(),
      new Chicken(),
      new Chicken(),
      new Chicken(),
      new Endboss(),
    ],

    [new Cloud()],
    [
      new backgroundObject("img/5_background/layers/air.png", -720),
      new backgroundObject("img/5_background/layers/3_third_layer/2.png", -720),
      new backgroundObject("img/5_background/layers/2_second_layer/2.png", -720),
      new backgroundObject("img/5_background/layers/1_first_layer/2.png", -720),
      new backgroundObject("img/5_background/layers/air.png", 0),
      new backgroundObject("img/5_background/layers/3_third_layer/1.png", 0),
      new backgroundObject("img/5_background/layers/2_second_layer/1.png", 0),
      new backgroundObject("img/5_background/layers/1_first_layer/1.png", 0),

      new backgroundObject("img/5_background/layers/air.png", 720),
      new backgroundObject("img/5_background/layers/3_third_layer/2.png", 720),
      new backgroundObject("img/5_background/layers/2_second_layer/2.png", 720),
      new backgroundObject("img/5_background/layers/1_first_layer/2.png", 720),
      new backgroundObject("img/5_background/layers/air.png", 1440),
      new backgroundObject("img/5_background/layers/3_third_layer/1.png", 1440),
      new backgroundObject("img/5_background/layers/2_second_layer/1.png", 1440),
      new backgroundObject("img/5_background/layers/1_first_layer/1.png", 1440),

      new backgroundObject("img/5_background/layers/air.png", 2160),
      new backgroundObject("img/5_background/layers/3_third_layer/2.png", 2160),
      new backgroundObject("img/5_background/layers/2_second_layer/2.png", 2160),
      new backgroundObject("img/5_background/layers/1_first_layer/2.png", 2160),
      new backgroundObject("img/5_background/layers/air.png", 2880),
      new backgroundObject("img/5_background/layers/3_third_layer/1.png", 2880),
      new backgroundObject("img/5_background/layers/2_second_layer/1.png", 2880),
      new backgroundObject("img/5_background/layers/1_first_layer/1.png", 2880),
    ],
  );
}
