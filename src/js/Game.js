import GameEvent from "./GameEvent.js";
import Ui from "./Ui.js";
import Player from "./Player.js";
import Renderer from "./Renderer.js";
import World from "./World.js";
import Background from "./Background.js";
import CollisionManager from "./CollisionManager.js";
import Params from "./Params.js";
import Audio from "./Audio.js";
import Score from "./Scores.js";

export default class Game {
  // --- Game state ---
  static gameOver = false;
  static startPlay = false;
  static isStarting = false;

  // --- Animation ---
  static requestId = null;

  // --- Events ---
  static eventsRegistered = false;

  static async start() {
    Renderer.resize();

    await this.initGame();

    Params.init();
    Audio.init(); // lancement de l'audio

    Renderer.draw(Background, Player);

    this.registerEvents();

    Audio.playAmbianceSound(Audio.baliseMenu, 0); // Musique du Menu de base avant le jeu
    Audio.fadeIn(Audio.baliseMenu, 3000, Audio.volumeCurseur);
  }

  static async initGame() {
    await Background.init(Renderer.width, Renderer.height);

    await Player.init(Renderer.width, Renderer.height, Background.Ground.y);

    World.initTime();
    
    Score.init();
  }

  static registerEvents() {
    if (this.eventsRegistered) return;

    this.eventsRegistered = true;

    GameEvent.on("startPlay", (timestamp) => {
      this.startGame(timestamp);
    });

    GameEvent.on("playerDeath", () => {
      this.gameOver = true;

      cancelAnimationFrame(this.requestId);
      this.requestId = null;

      Score.stopChrono();
      Score.saveToLocalStorage();

      Ui.showOverlay();
    });

    GameEvent.on("playerJump", () => {
      Player.jump();
    });
  }

  static async startGame(timestamp) {
    if (this.isStarting || (this.startPlay && !this.gameOver)) return;

    this.isStarting = true;
    try {
      await this.initGame();
     

      Ui.hideBtnPlay();
      Ui.hideOverlay();

      this.gameOver = false;
      this.startPlay = true;

      this.loop(timestamp);
    } finally {
      this.isStarting = false;
    }
  }

  static loop(timestamp) {
    if (!this.startPlay || this.gameOver) return;

    World.update(timestamp);

    Background.update(World.deltaTime);
    Player.update(World.deltaTime, World.gravity);
    Score.update(World.timeElapsed);

    CollisionManager.checkWorldBounds(Player);

    const potentialCollisions = CollisionManager.getPotentialCollisions(
      Player,
      [Background.Mountains.MountainsBottom, Background.Mountains.MountainsTop],
    );

    for (const object of potentialCollisions) {
      if (CollisionManager.checkPixelPerfect(Player, object, -10)) {
        console.log("Pixel Perfect Collision !");

        Player.die();
        break;
      }
    }

    if (this.gameOver) return;

    Renderer.draw(Background, Player);

    this.requestId = requestAnimationFrame((timestamp) => {
      this.loop(timestamp);
    });
  }
}
