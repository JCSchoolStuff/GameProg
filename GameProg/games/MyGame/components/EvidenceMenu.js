class EvidenceMenu extends Component {
    start() {

    }
    update() {

    }

    onMouseOver() {
        if(Input.mouseButtonsDownThisFrame.includes(0) && !Globals.inMenu){
            this.menu = instantiate(new EvidenceMenuGameObject(), new Vector2(800, 339))
            Globals.inMenu = true
        }
        else if(Input.mouseButtonsDownThisFrame.includes(0) && Globals.inMenu){
                console.log("close")
                this.menu.destroy()
                Globals.inMenu = false
        }

    }
}
