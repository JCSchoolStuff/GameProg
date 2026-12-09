class EvidenceBoxGameObject extends GameObject{
    constructor(){
        super("EvidenceBoxGameObject", ["EvidenceMenu"], "UI")
        this.addComponent(new Polygon(), {fillStyle: 'gray', points: Assets.square})
        this.transform.scale = new Vector2(100, 100)
        //this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        //this.addComponent(new EvidenceBoxGameObjectController)
        //this.transform.scale = new Vector2(1,1)
    }
}
