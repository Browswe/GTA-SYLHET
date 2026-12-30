export class PhysicsWorld {
  constructor({gravity= -22}={}){this.gravity=gravity;this.bodies=new Set();this.colliders=[];}
  addBody(object,{radius=.55,mass=1,groundY=0}={}){
    const body={object,radius,mass,groundY,velocity:{x:0,y:0,z:0},useGravity:true};
    this.bodies.add(body);return body;
  }
  addAABB(min,max){this.colliders.push({min:{...min},max:{...max}});}
  removeBody(body){this.bodies.delete(body);}
  step(dt){
    for(const b of this.bodies){
      if(b.useGravity)b.velocity.y+=this.gravity*dt;
      b.object.position.x+=b.velocity.x*dt;
      b.object.position.y+=b.velocity.y*dt;
      b.object.position.z+=b.velocity.z*dt;
      if(b.object.position.y<b.groundY){b.object.position.y=b.groundY;b.velocity.y=0;}
      for(const c of this.colliders){
        const p=b.object.position,inside=p.x+b.radius>c.min.x&&p.x-b.radius<c.max.x&&p.z+b.radius>c.min.z&&p.z-b.radius<c.max.z;
        if(inside&&p.y<c.max.y){const dx=Math.min(Math.abs(p.x-c.min.x),Math.abs(c.max.x-p.x)),dz=Math.min(Math.abs(p.z-c.min.z),Math.abs(c.max.z-p.z));if(dx<dz){p.x=p.x<c.min.x?c.min.x-b.radius:c.max.x+b.radius;b.velocity.x=0;}else{p.z=p.z<c.min.z?c.min.z-b.radius:c.max.z+b.radius;b.velocity.z=0;}}
      }
    }
  }
}
