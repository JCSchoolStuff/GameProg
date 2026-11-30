class HeirloomGameObject extends GameObject{
    constructor(){
        super("HeirloomGameObject", [], "midground")
        this.addComponent(new Polygon(), {fillStyle:"gray", points:Assets.circle})
        this.transform.scale = new Vector2(20,20)
    }
}
