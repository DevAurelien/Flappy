export default class Mountain {
    static image = new Image();
    static x = 0;
    static y = 0;
    static randomNumberX;
    static canvasWidth = 0;

    static get displayWidth() {
        return this.image.width;
    }

    static get displayHeight() {
        return this.image.height;
    }

    static loadImage(imagePath, canvasWidth = this.canvasWidth) {
        const image = new Image();

        return new Promise((resolve, reject) => {
            image.onload = () => {
                this.image = image;
                this.canvasWidth = canvasWidth;
                this.randomNumberX = Math.random() * canvasWidth + canvasWidth;
                this.x = this.randomNumberX;
                this.onImageLoaded();
                resolve();
            };

            image.onerror = () => {
                reject(new Error("Unable to load Mountain image: " + imagePath));
            };

            image.src = imagePath;
        });
    }

    static async loadRandomImage(imagePaths) {
        const randomIndex = Math.floor(Math.random() * imagePaths.length);
        await this.loadImage(imagePaths[randomIndex]);
    }

    static update(deltaTime, firstPlanVx) {
        const frameScale = deltaTime * 60;

        this.x -= firstPlanVx * frameScale;
        this.updateLoop();
    }

    static async updateLoop() {
        if (this.x + this.displayWidth < 0) {
            await this.loadRandomImage(this.images);
        }
    }

    static draw(ctx) {
        ctx.drawImage(this.image, this.x, this.y, this.displayWidth, this.displayHeight);
    }

    static drawAABBbox(ctx) {
        ctx.beginPath();
        ctx.fillStyle = "rgba(255, 0, 0, 0.3)";
        ctx.rect(this.x, this.y, this.displayWidth, this.displayHeight);
        ctx.fill();
    }

    static generateRandomImage() {
        throw new Error("generateRandomImage must be implemented by a Mountain subclass");
    }
}