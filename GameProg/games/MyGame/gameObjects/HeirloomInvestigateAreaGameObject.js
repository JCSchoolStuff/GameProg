class HeirloomInvestigateAreaGameObject extends GameObject{
    constructor(){
        super("HeirloomInvestigateAreaGameObject", ['Investigate'], "foreground")
        this.addComponent(new Polygon(), {fillStyle:"green", points:Assets.square, alpha: 0})
        this.transform.scale = new Vector2(100,100)
        this.seen = false
        
        ///investigation
        this.investigate1 = "Hm? Is that something in the water? Let's see if I can get a closer look."
        this.investigate2 = "Just need to reach out... almost... there...! Aha! Now what could this be?"
        this.investigate3 = "It's a circular statue... perhaps relating to the Roundington family? But why was it in the fountain?"
        this.investigate4 = "... it's quite light, actually. Is it hollow inside? Perhaps there's a way to open it. If I take a careful look... aha! There's some papers inside. What do they say?"
        this.investigate5 = "Ah. It's too wet to read anything. The ink's run so much I can only make out a few phrases..."
        this.investigate6 = "'... false ci...' and 'secret'..."
        this.investigate7 = "... what does this all mean?"

        this.investigationArray = [this.investigate1, this.investigate2, this.investigate3, this.investigate4, this.investigate5, this.investigate6, this.investigate7, " "]
    }
}
