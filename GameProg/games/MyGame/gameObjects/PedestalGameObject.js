class PedestalGameObject extends GameObject{
    constructor(){
        super("Pedestal", ["Investigate"], "background")
        this.addComponent(new Polygon(), {fillStyle:"brown", points:Assets.square})
        this.transform.scale = new Vector2(40,40)
        //this.addComponent(new Collider())
        this.seen = false

        this.investigate1 = "There's a pedestal here, but it's empty. Wouldn't you usually keep something on here?"
        this.investigate2 = "Looking closely, the dust on here has left some sort of outline- something circular. Come to think, I  believe the Roundington family has a prized heirloom of some sort..."
        this.investigate3 = "The dust pattern indicates that it should've been here recently. Perhaps it was stolen? ... hm, I don't like that."

        this.investigationArray = [this.investigate1, this.investigate2, this.investigate3, " "]
    }
}
