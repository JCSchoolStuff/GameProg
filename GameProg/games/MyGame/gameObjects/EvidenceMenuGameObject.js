class EvidenceMenuGameObject extends GameObject{
    constructor(){
        super("EvidenceMenuGameObject", ["EvidenceMenu"], "UI")
        this.addComponent(new Polygon(), {fillStyle: 'DarkSlateGray', points: Assets.square})
        this.transform.scale = new Vector2(890,450)
        //this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        //this.addComponent(new EvidenceMenuGameObjectController)
    }
}
