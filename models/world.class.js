class World {
  character = new Character();
  canvas;
  ctx;
  keyboard;
  camera_x = 0;
  level = level1;
  counterIcons = new DrawableObject();
  gameOver = new GameOver();
  winScreen = new WinScreen();
  endbossStatusBar = new EndbossStatusBar();
  throwableObjects = [];
  collectedCoins = 0;
  collectedBottles = 5;
  bottles = [new Bottle(500), new Bottle(1000), new Bottle(1500)];
  coins = [
    new Coin(400, 240),
    new Coin(800, 190),
    new Coin(1200, 240),
  ];

  // Verbindet die Spielteile und startet das Zeichnen und Prüfen.
  constructor(canvas, keyboard) {
    this.ctx = canvas.getContext("2d");
    this.canvas = canvas;
    this.counterIcons.loadImages([
      "img/7_statusbars/3_icons/icon_salsa_bottle.png",
      "img/7_statusbars/3_icons/icon_health.png",
      "img/7_statusbars/3_icons/icon_coin.png",
    ]);
    this.draw();
    this.keyboard = keyboard;
    this.setWorld();
    this.run();
  }

  // Prüft regelmäßig Treffer und eingesammelte Gegenstände.
  run() {
    setInterval(() => {
      this.checkCollisions();
    }, 25);

    setInterval(() => {
      this.checkBottleCollisions();
      this.checkCoinCollisions();
      this.checkBottlePickups();
    }, 200);
  }

  // Wirft eine Flasche und zieht sie vom Vorrat ab.
  checkThrowObjects() {
    if (this.collectedBottles <= 0) {
      return;
    }

    if (this.keyboard.D && !this.character.isDead()) {
      let bottle = new ThrowableObject(
        this.character.x + 100,
        this.character.y + 100,
        this.character.otherDirection,
      );
      if (this.character.otherDirection) {
        bottle.x = this.character.x - 50;
      }
      this.throwableObjects.push(bottle);
      this.collectedBottles--;
    }
  }

  // Prüft, ob Pepe getroffen wird oder ein Huhn platt springt.
  checkCollisions() {
    if (this.character.isDead()) {
      return;
    }

    this.level.enemies.forEach((enemy) => {
      if (enemy.isDead()) {
        return;
      }
      if (this.character.isColliding(enemy)) {
        if (this.isJumpingOnChicken(enemy)) {
          enemy.energy = 0;
          this.character.speedY = 15;
        } else if (Date.now() - this.character.lastHit >= 200) {
          this.character.hit();
        }
      }
    });
  }

  // Prüft, ob Pepe von oben auf ein Huhn fällt.
  isJumpingOnChicken(enemy) {
    if (!(enemy instanceof Chicken)) {
      return false;
    }

    if (this.character.speedY >= 0) {
      return false;
    }

    let feet = this.character.y + this.character.height;

    return feet <= enemy.y + 40;
  }

  // Prüft Flaschentreffer und zieht dem Gegner Leben ab.
  checkBottleCollisions() {
    this.throwableObjects.forEach((bottle) => {
      this.level.enemies.forEach((enemy) => {
        if (!bottle.hasHit && bottle.isColliding(enemy)) {
          enemy.hitByBottle();
          if (enemy instanceof Endboss) {
            this.endbossStatusBar.setPercentage(enemy.energy);
          }
          bottle.hasHit = true;
          bottle.currentImage = 0;
        }
      });
    });
  }

  // Sammelt berührte Münzen ein und zählt sie.
  checkCoinCollisions() {
    this.coins.forEach((coin) => {
      if (!coin.collected && this.character.isColliding(coin)) {
        coin.collected = true;
        clearInterval(coin.animationInterval);
        this.collectedCoins++;
        coin.width = 0;
        coin.height = 0;
      }
    });
  }

  // Sammelt berührte Flaschen für den Vorrat ein.
  checkBottlePickups() {
    this.bottles.forEach((bottle) => {
      if (!bottle.collected && this.character.isColliding(bottle)) {
        bottle.collected = true;
        this.collectedBottles++;
        bottle.width = 0;
        bottle.height = 0;
      }
    });
  }

  // Gibt Pepe und den Gegnern Zugriff auf die Spielwelt.
  setWorld() {
    this.character.world = this;

    this.level.enemies.forEach((enemy) => {
      enemy.world = this;
    });
  }

  // Zeichnet das Spiel und die passende Endanzeige.
  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.translate(this.camera_x, 0);
    this.addObjectsToMap(this.level.backgroundObjects);
    this.addObjectsToMap(this.coins);
    this.addObjectsToMap(this.bottles);
    this.addToMap(this.character);
    this.addObjectsToMap(this.level.enemies);
    this.addObjectsToMap(this.level.clouds);
    this.addObjectsToMap(this.throwableObjects);
    this.ctx.translate(-this.camera_x, 0);
    this.addToMap(this.endbossStatusBar);
    this.drawCounters();

    if (this.character.deathAnimationFinished) {
      this.addToMap(this.gameOver);
      document.getElementById("restartButton").hidden = false;
      document.getElementById("touchControls").hidden = true;
    }

    if (!this.character.isDead()) {
      this.level.enemies.forEach((enemy) => {
        if (enemy instanceof Endboss && enemy.deathAnimationFinished) {
          this.addToMap(this.winScreen);
          document.getElementById("restartButton").hidden = false;
          document.getElementById("touchControls").hidden = true;
        }
      });
    }

    let self = this;
    requestAnimationFrame(function () {
      self.draw();
    });
  }

  // Zeigt Flaschen, Leben und Münzen mit Symbolen an.
  drawCounters() {
    this.ctx.save();
    this.ctx.font = "36px Boogaloo, Arial";
    this.ctx.fillStyle = "white";
    this.ctx.textBaseline = "middle";

    this.ctx.drawImage(this.counterIcons.imageCache["img/7_statusbars/3_icons/icon_salsa_bottle.png"], 20, 20, 48, 48);
    this.ctx.fillText(this.collectedBottles, 68, 46);

    this.ctx.drawImage(this.counterIcons.imageCache["img/7_statusbars/3_icons/icon_health.png"], 120, 20, 48, 48);
    this.ctx.fillText(this.character.energy, 174, 46);

    this.ctx.drawImage(this.counterIcons.imageCache["img/7_statusbars/3_icons/icon_coin.png"], 270, 20, 48, 48);
    this.ctx.fillText(this.collectedCoins, 324, 46);
    this.ctx.restore();
  }

  // Zeichnet alle Gegenstände aus einer Liste.
  addObjectsToMap(objects) {
    objects.forEach((o) => {
      this.addToMap(o);
    });
  }

  // Zeichnet einen Gegenstand in seiner Blickrichtung.
  addToMap(mo) {
    if (mo.otherDirection) {
      this.flipImage(mo);
    }

    mo.draw(this.ctx);
    // mo.drawFrame(this.ctx);

    if (mo.otherDirection) {
      this.flipImageBack(mo);
    }
  }

  // Spiegelt das Bild für die andere Blickrichtung.
  flipImage(mo) {
    this.ctx.save();
    this.ctx.translate(mo.width, 0);
    this.ctx.scale(-1, 1);
    mo.x = mo.x * -1;
  }

  // Stellt die normale Zeichenrichtung wieder her.
  flipImageBack(mo) {
    mo.x = mo.x * -1;
    this.ctx.restore();
  }
}
