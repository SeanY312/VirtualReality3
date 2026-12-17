class House{
    constructor(x,y,z,sx,sy,sz){
    this.x = x;
    this.y = y;
    this.z = z;
    this.sx = sx;
    this.sy = sy;
    this.sz = sz;
    let housetemplate = document.querySelector("#h1");
    let garageclick = false;
    this.obj = housetemplate.cloneNode("true");
    console.log(this.obj.getChildren());
    let parts = this.obj.getChildren();
    this.garage = parts[0];
    this.garage.addEventListener("click", ()=>{
        garageclick = true;
    })
    this.obj.setAttribute("position", {x: this.x, y:this.y, z:this.z});
    this.obj.setAttribute("scale", {x: this.sx, y:this.sy, z:this.sz});
    scene.append(this.obj);
    }
    work(){
        if(garageclick){
            for(let i = 1; i < 90; i ++){
                this.garage.setAttribute("color", "purple");
            }
        }

    }
}