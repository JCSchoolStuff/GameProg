class FountainWaterGameObject extends GameObject{
    constructor(){
        super("FountainWaterGameObject", [], "background")
        this.addComponent(new Polygon(), {fillStyle:"DodgerBlue", points:Assets.circle})
        this.transform.scale = new Vector2(190,190)
    }
}
