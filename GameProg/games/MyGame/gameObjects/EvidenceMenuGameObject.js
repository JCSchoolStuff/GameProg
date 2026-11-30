class EvidenceMenuGameObject extends GameObject{
    constructor(){
        super("EvidenceMenuGameObject", [], "default")
        this.addComponent(new Polygon(), {fillStyle: 'DarkSlateGray', points: Assets.square})
        this.transform.scale = new Vector2(1000,700)
        //this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        //this.addComponent(new EvidenceMenuGameObjectController)
    }
}
