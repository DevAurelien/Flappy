import Mountain from "../Mountain.js";

const topMountainImages = Object.values(
    import.meta.glob("../../../assets/lvl1/haut/*.png", {
        eager: true,
        import: "default"
    })
);

export default class MountainsTop extends Mountain {
    static images = topMountainImages;
    static image = new Image();
    static canvasHeight = 0;

    static async init(canvasWidth, canvasHeight) {
        this.canvasHeight = canvasHeight;
        await this.loadImage(this.generateRandomImage(), canvasWidth);
    }

    static onImageLoaded() {
        this.y = Math.random() * this.canvasHeight - this.displayHeight;
    }

    static generateRandomImage() {
        const randomIndex = Math.floor(Math.random() * this.images.length);
        return this.images[randomIndex];
    }
}
