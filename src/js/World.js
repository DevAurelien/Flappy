export default class World {
    static deltaTime = 0;
    static lastTime = null;
    static startTime = null;
    static timeElapsed = 0;

    static gravity = 0.3;

    static initTime() {
        this.lastTime = null;
        this.startTime = null;
        this.deltaTime = 0;
        this.timeElapsed = 0;
    }

    static update(timestamp) {
        if (this.lastTime === null) {
            this.lastTime = timestamp;
            this.startTime = timestamp;
        }

        this.deltaTime = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;

        this.timeElapsed = (timestamp - this.startTime) / 1000;
    }
}