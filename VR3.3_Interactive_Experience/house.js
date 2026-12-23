class House{
    constructor(x,y,z,sx,sy,sz){
    this.x = x;
    this.y = y;
    this.z = z;
    this.sx = sx;
    this.sy = sy;
    this.sz = sz;
    let housetemplate = document.querySelector("#h1");
    this.garageclick = 0;
    this.garagerotate = 0;
    this.garagerotatespeed= -0.5;
    this.doorclick = false;
    this.obj = housetemplate.cloneNode("true");
    // console.log(this.obj.getChildren());
    let parts = this.obj.getChildren();
    this.garage = parts[0];
    // this.garage2 = this.garage.getChildren();
    // console.log(this.garage2);
    // console.log(this.garage2[0]);
    this.garage.addEventListener("click", ()=>{
        this.garageclick = 1;
    })
    this.door = parts[23];
    this.door.addEventListener("click", ()=>{
        this.doorclick = true;
    })
    this.obj.setAttribute("position", {x: this.x, y:this.y, z:this.z});
    this.obj.setAttribute("scale", {x: this.sx, y:this.sy, z:this.sz});
    scene.append(this.obj);
    }
    work(){
        if(this.garageclick == 1){
            if(this.garagerotate >= -90){
                this.garagerotate += this.garagerotatespeed;
                this.garage.setAttribute("rotation", {x:this.garagerotate, y: 0, z:0});
            }
        }
        if(this.doorclick){
            this.door.setAttribute("rotation", "90 0 0");
            this.door.setAttribute("position", "90 0 0");
            }
        }
}