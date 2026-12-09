class EvidenceMenu extends Component {
    start() {

    }
    update() {

    }

    onMouseOver() {
        if(Input.mouseButtonsDownThisFrame.includes(0) && !Globals.inMenu){
            this.menu = instantiate(new EvidenceMenuGameObject(), new Vector2(800, 339))
            this.box1 = instantiate(new EvidenceBoxGameObject(), new Vector2(275, 579))
            this.box2 = instantiate(new EvidenceBoxGameObject(), new Vector2(425, 579))
            this.box3 = instantiate(new EvidenceBoxGameObject(), new Vector2(575, 579))
            this.box4 = instantiate(new EvidenceBoxGameObject(), new Vector2(725, 579))
            this.box5 = instantiate(new EvidenceBoxGameObject(), new Vector2(875, 579))
            this.box6 = instantiate(new EvidenceBoxGameObject(), new Vector2(1025, 579))
            this.box7 = instantiate(new EvidenceBoxGameObject(), new Vector2(1175, 579))
            this.box8 = instantiate(new EvidenceBoxGameObject(), new Vector2(1325, 579))
            this.menuArray = [this.menu, this.box1, this.box2, this.box3, this.box4, this.box5, ,this.box6, this.box7, this.box8]
            Globals.inMenu = true
        }
        else if(Input.mouseButtonsDownThisFrame.includes(0) && Globals.inMenu){
                console.log("close")
                for(const menuItem in this.menuArray)
                    this.menuArray[menuItem].destroy()
                Globals.inMenu = false
        }

    }
}
