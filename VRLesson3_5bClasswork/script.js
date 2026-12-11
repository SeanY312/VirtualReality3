let rnd = (l,u) => Math.random() * (u-l) + l
let scene, x,z, camera, potholes = [];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
  camera.drop = false;
  /* Challenge 1
     Add 10 new PotHole at random locations to the potholes array
  */
 for(let i=0;i<20;i++){
  x = rnd(-20,20);
  z = rnd(-20,20);
  let pothole = new Pothole(x,z);
  potholes.push(pothole);
 }
  
  setTimeout(loop,500);
})
function loop(){
  /* Challenge 2
     Go through the potholes array.  If the distance between you and a 
     pothole is less than 1.7, set the camera's drop variable to true. 
  */
 for(let pothole of potholes){
  if(distance(pothole.obj, camera) < 1.7){
    camera.drop = true;
  }
 }

  if(camera.drop){
    camera.object3D.position.y -= 0.25;
  }
 
  window.requestAnimationFrame(loop);
}

function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}