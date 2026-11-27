let canvas;
let world;
let keyboard = new Keyboard();

// Zeigt den Startbildschirm.
function init() {
  canvas = document.getElementById("canvas");
  let startScreen = new StartScreen();
  // Zeichnet das Startbild, sobald es geladen ist.
  startScreen.img.onload = () => {
    if (!world) {
      startScreen.draw(canvas.getContext("2d"));
    }
  };
  if (startScreen.img.complete && startScreen.img.naturalWidth > 0) {
    startScreen.draw(canvas.getContext("2d"));
  }
}

// Lädt die Schrift und startet das Spiel.
async function startGame() {
  try {
    await document.fonts.load("36px Boogaloo");
  } catch (error) {
    console.warn("Boogaloo konnte nicht geladen werden. Arial wird verwendet.", error);
  }

  if (world) {
    return;
  }

  keyboard = new Keyboard();
  initLevel();
  world = new World(canvas, keyboard);
  document.getElementById("startButton").hidden = true;
  document.getElementById("controls").hidden = true;
  document.getElementById("touchControls").hidden = false;
  bindTouchButtons();
}

// Lädt die Seite neu für einen Neustart.
function reload() {
  location.reload();
}

// Verbindet die Handy-Buttons mit der Steuerung.
function bindTouchButtons() {
  let leftButton = document.getElementById("leftButton");

  // Aktiviert Linkslaufen beim Drücken.
  leftButton.addEventListener("pointerdown", (event) => {
    leftButton.setPointerCapture(event.pointerId);
    keyboard.LEFT = true;
  });

  // Setzt den Button beim Loslassen zurück.
  leftButton.addEventListener("pointerup", () => {
    keyboard.LEFT = false;
  });

  // Setzt den Button bei verlorener Berührung zurück.
  leftButton.addEventListener("lostpointercapture", () => {
    keyboard.LEFT = false;
  });

  let rightButton = document.getElementById("rightButton");

  // Aktiviert Rechtslaufen beim Drücken.
  rightButton.addEventListener("pointerdown", (event) => {
    rightButton.setPointerCapture(event.pointerId);
    keyboard.RIGHT = true;
  });

  // Setzt den Button beim Loslassen zurück.
  rightButton.addEventListener("pointerup", () => {
    keyboard.RIGHT = false;
  });

  // Setzt den Button bei verlorener Berührung zurück.
  rightButton.addEventListener("lostpointercapture", () => {
    keyboard.RIGHT = false;
  });

  let jumpButton = document.getElementById("jumpButton");

  // Aktiviert Springen beim Drücken.
  jumpButton.addEventListener("pointerdown", (event) => {
    jumpButton.setPointerCapture(event.pointerId);
    keyboard.SPACE = true;
  });

  // Setzt den Button beim Loslassen zurück.
  jumpButton.addEventListener("pointerup", () => {
    keyboard.SPACE = false;
  });

  // Setzt den Button bei verlorener Berührung zurück.
  jumpButton.addEventListener("lostpointercapture", () => {
    keyboard.SPACE = false;
  });

  let throwButton = document.getElementById("throwButton");

  // Aktiviert Werfen beim Drücken.
  throwButton.addEventListener("pointerdown", (event) => {
    throwButton.setPointerCapture(event.pointerId);
    keyboard.D = true;
    world.checkThrowObjects();
  });

  // Setzt den Button beim Loslassen zurück.
  throwButton.addEventListener("pointerup", () => {
    keyboard.D = false;
  });

  // Setzt den Button bei verlorener Berührung zurück.
  throwButton.addEventListener("lostpointercapture", () => {
    keyboard.D = false;
  });
}

// Merkt sich gedrückte Tasten und löst Würfe aus.
window.addEventListener("keydown", (event) => {
  if (event.keyCode == 39) {
    keyboard.RIGHT = true;
  }
  if (event.keyCode == 37) {
    keyboard.LEFT = true;
  }
  if (event.keyCode == 38) {
    keyboard.UP = true;
  }
  if (event.keyCode == 40) {
    keyboard.DOWN = true;
  }
  if (event.keyCode == 32) {
    keyboard.SPACE = true;
  }
  if (event.keyCode == 68) {
    keyboard.D = true;

    if (!event.repeat && world) {
      world.checkThrowObjects();
    }
  }
});

// Markiert losgelassene Tasten wieder als frei.
window.addEventListener("keyup", (event) => {
  if (event.keyCode == 39) {
    keyboard.RIGHT = false;
  }
  if (event.keyCode == 37) {
    keyboard.LEFT = false;
  }
  if (event.keyCode == 38) {
    keyboard.UP = false;
  }
  if (event.keyCode == 40) {
    keyboard.DOWN = false;
  }
  if (event.keyCode == 32) {
    keyboard.SPACE = false;
  }
  if (event.keyCode == 68) {
    keyboard.D = false;
  }
});
