class Dude{
  constructor(x,y,z,rangex,rangez){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = 0.0003;
    this.dz = 0.002;
    this.o = 0;
    this.do = 0.01;
    this.red = 0;
    this.dred = 1;
    this.rx = rangex;
    this.rz = rangez;
    this.yro = 0;

    let dudeTemplate = document.getElementById("dudeTemplate");

    this.obj = dudeTemplate.cloneNode("true");
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
    scene.append(this.obj);
  }
  jump(){
    this.y += this.dy;
    if(this.z <= this.z + (0.5 * this.rz) && this.z >= this.z - (0.5 * this.rz)){
      this.z += this.dz;
      this.obj.setAttribute("rotation", "180 0 0");
    }else{
      this.dz *= -1;
      this.yro += 1;
      this.obj.setAttribute("rotation", {x:0, y:this.yro, z:0});
    }
    if(this.y < 0.75 || this.y > 2){
      this.dy *= -1;
    }
    // if(this.z < -50 || this.z > 50){
    //   this.dz *= -1;
    // }
    this.red += this.dred;
    if(this.red == 255 || this.red == 0){
      this.dred *= -1;
    }


    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
    this.obj.setAttribute("scale",{x:1,y:1,z:1});
    this.obj.setAttribute("color", `rgb(${this.red},0,112)`);
  }
}