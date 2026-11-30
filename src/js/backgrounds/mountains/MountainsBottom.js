import Mountain from "../Mountain.js";

const bottomMountainImages = Object.values(
    import.meta.glob("../../../assets/lvl1/bas/*.png", {
        eager: true,
        import: "default"
    })
);

export default class MountainsBottom extends Mountain {
    static images = bottomMountainImages;
    static image = new Image();
    static groundY;
    static imageOverlap = 35;

    static async init(height, canvasWidth) {
        this.groundY = height;
        await this.loadImage(this.generateRandomImage(), canvasWidth);
    }
  

    static onImageLoaded() {
        this.y = this.groundY - this.displayHeight + this.imageOverlap;
    }

    static generateRandomImage() {
        const randomIndex = Math.floor(Math.random() * this.images.length);
        return this.images[randomIndex];
    }
}
