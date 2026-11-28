const scoreElement = document.getElementById("affichage-score");
const levelElement = document.getElementById("affichage-level");
const chronoElement = document.getElementById("affichage-chrono");
const distanceElement = document.getElementById("affichage-distance");
import GameEvent from "./GameEvent.js";

export default class Score {

  static timestamp = Date.now();
  static date = new Date(this.timestamp);
  static currentDate = this.date.toLocaleDateString("fr-FR");
  static currentLevel = 1;
  static bonus = 0;
  static malus = 0;
  static currentScore = 0;
  static currentDistance = 0;
  static currentDuration = 0;
  static multiplier = 1;
  static isCurrentLevelCompleted = false;

  static bestDate = 0;
  static bestScore = 0;
  static bestDistance = 0;
  static bestDuration = 0;
  static bestLevel = 1;
  static isBestLevelCompleted = false;

  /**
   * Initialise le scoreActuelle
   */
  static init() {
    this.currentScore = 0;
    this.currentDistance = 0;
    this.loadFromLocalStorage();
    GameEvent.on("obstaclePassed", () => {
      this.updateScore();
    });
    levelElement.innerHTML = `${this.currentLevel}`;
  }

  static update(timeElapsed) {
    this.currentDistance += 0.1;
    this.currentScore += 1;
    scoreElement.textContent = this.currentScore.toFixed(2);
    chronoElement.textContent = timeElapsed.toFixed(2);
    this.currentDuration = timeElapsed.toFixed(2);
    distanceElement.textContent = this.currentDistance.toFixed(2);
  }


  static stopChrono() {
    this.timestamp = Date.now();
    this.date = new Date(this.timestamp);
    this.date.toLocaleDateString("fr-FR")
    this.currentDate = this.date.toLocaleDateString("fr-FR");
  }


  static loadFromLocalStorage() {
    const data = JSON.parse(localStorage.getItem("DataJoueur") || "[]");
    if (!Array.isArray(data)) return;
    const tentatives = data.filter(
      tentative => tentative.niveau === this.currentLevel
    );
    if (tentatives.length === 0) return;
    const best = tentatives.reduce((meilleur, tentative) =>
      tentative.score > meilleur.score ? tentative : meilleur
    );
    this.bestDate = best.date;
    this.bestScore = best.score;
    this.bestDistance = best.distance;
    this.bestDuration = best.duree;
    this.bestLevel = best.niveau;
    this.isBestLevelCompleted = best.termine;
  }

  static saveToLocalStorage() {
    const date = new Date(this.timestamp);

    const hours = date.getHours().toString().padStart(2,0);
    const minute = date.getMinutes().toString().padStart(2,0);
    const seconds = date.getSeconds().toString().padStart(2,0);

    const day = `${date.getDay().toString().padStart(2,0)}/${date.getMonth().toString().padStart(2,0)}/${date.getFullYear()}`;
    
    const playerData = {
      date: `${hours}:${minute}:${seconds} le ${day}`,
      score: this.currentScore.toFixed(2),
      distance: this.currentDistance.toFixed(2),
      duree: this.currentDuration,
      niveau: this.currentLevel,
      termine: this.isCurrentLevelCompleted,
    };
    localStorage.setItem("DataJoueur", JSON.stringify(playerData));
  }
}

