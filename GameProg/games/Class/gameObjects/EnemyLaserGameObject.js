class EnemyLaserGameObject extends GameObject{
    constructor(){
        super("Laser", [], "lasers")
        this.addComponent(new EnemyLaserController())
        this.addComponent(new Polygon(), {fillStyle: "red", points:Assets.triangle})
        this.transform.scale = new Vector2(.5,.5)
        this.addComponent(new Collider())
    }
}