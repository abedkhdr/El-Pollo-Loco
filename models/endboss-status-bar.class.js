class EndbossStatusBar extends StatusBar {
  IMAGES = [
    "img/7_statusbars/2_statusbar_endboss/orange/orange0.png",
    "img/7_statusbars/2_statusbar_endboss/orange/orange20.png",
    "img/7_statusbars/2_statusbar_endboss/orange/orange40.png",
    "img/7_statusbars/2_statusbar_endboss/orange/orange60.png",
    "img/7_statusbars/2_statusbar_endboss/orange/orange80.png",
    "img/7_statusbars/2_statusbar_endboss/orange/orange100.png",
  ];

  // Bereitet die Lebensleiste des Endbosses oben rechts vor.
  constructor() {
    super();
    this.loadImages(this.IMAGES);
    this.x = 500;
    this.y = 20;
    this.setPercentage(100);
  }
}
