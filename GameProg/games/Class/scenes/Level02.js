class Level02 extends Scene{
    constructor(){
        super("Black")
        // this.instantiate(new MainGameObject(), new Vector2(700,600))
        this.instantiate(new EnemyGameObject(), new Vector2(500,-250), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(1000,-300), Math.PI)
        //this.instantiate(new StaticGameObject(), new Vector2(Math.random()*1500,Math.random()*400))
        // this.instantiate(new PointsGameObject(), new Vector2(0,20))
        this.instantiate(new LevelControllerGameObject())
    }
}