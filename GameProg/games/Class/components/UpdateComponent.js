class UpdateComponent extends Component {
    position
    
    speed = 180
    start(){
        this.timeSinceLastLaser = 0
    }
    update() {
        this.timeSinceLastLaser += 1
        if (Input.keysDown.includes("ArrowRight"))
            this.transform.position.x += Time.deltaTime*this.speed
        if (Input.keysDown.includes("ArrowLeft"))
            this.transform.position.x -= Time.deltaTime*this.speed
        if (Input.keysDown.includes("ArrowUp"))
            this.transform.position.y -= Time.deltaTime*this.speed
        if (Input.keysDown.includes("ArrowDown"))
            this.transform.position.y += Time.deltaTime*this.speed

        // if (this.timeSinceLastLaser > 10){
        //     if (Input.keysDown.includes("Space")){
        //         instantiate(new LaserGameObject(), this.transform.position.clone())
        //     }
        //     this.timeSinceLastLaser = 0
        // }

        if (Input.keysDownThisFrame.includes("Space")){
            instantiate(new LaserGameObject(), this.transform.position.clone())
        }
        //Camera.main.transform.position = this.transform.position.clone()
        //Camera.main.transform.scale = new Vector2(.7,.7)
        //Camera.main.transform.rotation = 1
    }

    onCollisionStay(other){
        console.log(other)
    }

    onMouseOver(){
        console.log("Mouse Over")
    }
}
