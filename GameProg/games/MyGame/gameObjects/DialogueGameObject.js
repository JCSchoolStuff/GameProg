class DialogueGameObject extends GameObject{ 
    constructor(){
        super("Dialogue", [], "UI")
        this.addComponent(new MultiLineTextLabel(), {fillStyle:"white", text:"Press Space to interact!", font:"30px Georgia", maxWidth: 1300})
    }
}