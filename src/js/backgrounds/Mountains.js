import MountainsBottom from "./mountains/MountainsBottom.js";
import MountainsTop from "./mountains/MountainsTop.js";

export default class Mountains {
    static passageHeight = 180;

    static get MountainsTop() {
        return MountainsTop;
    }

    static get MountainsBottom() {
        return MountainsBottom;
    }

    static async init(groundY, canvasWidth, canvasHeight) {
        MountainsBottom.groundY = groundY;
        await MountainsBottom.init(groundY, canvasWidth);
        await MountainsTop.init(canvasWidth, canvasHeight);
    }

    static draw(ctx) {
        MountainsBottom.draw(ctx);
        MountainsTop.draw(ctx);
    }

    static update(deltaTime, firstPlanVx) {
        MountainsBottom.update(deltaTime, firstPlanVx);
        MountainsTop.update(deltaTime, firstPlanVx);

    }
}
