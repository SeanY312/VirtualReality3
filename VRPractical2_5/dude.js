class Dude{
  constructor(x,y,z,rangex,rangez){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = 0.0003;
    this.dz = 0.0002;
    this.o = 0;
    this.do = 0.01;
    this.red = 0;
    this.dred = 1;
    this.rangex = rangex;
    this.rangez = rangez;
    this.yro = 180;
    this.rangemax = z + this.rangez;
    this.rangemin = z - this.rangez;
    let box1 = document.createElement("a-box");
    let box2 = document.createElement("a-box");

    let dudeTemplate = document.getElementById("dudeTemplate");

    this.obj = dudeTemplate.cloneNode("true");
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
    scene.append(this.obj);
    box1.setAttribute("position",{x:this.x ,y:0.5 ,z: this.z + this.rangez});
    box2.setAttribute("position",{x:this.x ,y:0.5 ,z: this.z - this.rangez});
    scene.append(box1);
    scene.append(box2);
  }
  jump(){
    this.y += this.dy;
    this.z += this.dz;
    // if(this.z <= (this.z + this.rangez)){
    //   this.obj.setAttribute("scale","10 10 10");
    // }
    // if(this.z >= this.rangemax || this.z <= this.rangemin){
    //   this.dz *= -1;
    // }
    if(this.z <= this.rangemin || this.z >= this.rangemax){
      this.dz *= -1;
      this.obj.setAttribute("rotation", {x:0, y:this.yro, z:0});
      this.yro += 180;
    }
      // this.obj.setAttribute("rotation", "180 0 0");}
    // }else{
    //   this.dz = -this.dz;
    //   this.yro += 1;
    //   this.obj.setAttribute("rotation", {x:0, y:this.yro, z:0});
    //   this.obj.setAttribute("scale","10 10 10");
    // }
    if(this.y < 0.75 || this.y > 2){
      this.dy *= -1;
    }
    this.red += this.dred;
    if(this.red == 255 || this.red == 0){
      this.dred *= -1;
    }


    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
    // this.obj.setAttribute("scale",{x:1,y:1,z:1});
    this.obj.setAttribute("color", `rgb(${this.red},0,112)`);
  }
}