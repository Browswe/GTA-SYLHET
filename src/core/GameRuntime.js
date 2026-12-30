import {AnimationSystem} from "./AnimationSystem.js";
import {PhysicsWorld} from "../physics/PhysicsWorld.js";
import {WorldStreamer} from "../world/WorldStreamer.js";
export class GameRuntime {
  constructor(THREE,scene,{buildChunk}={}){
    this.THREE=THREE;this.scene=scene;
    this.animations=new AnimationSystem(THREE);
    this.physics=new PhysicsWorld();
    this.world=new WorldStreamer(scene,{chunkSize:180,renderRadius:1,buildChunk:buildChunk||((x,z)=>new THREE.Group())});
    this.disposed=false;
  }
  update(dt,player){if(this.disposed)return;if(player)this.world.update(player.position);this.physics.step(dt);this.animations.update(dt);}
  dispose(){this.world.clear();this.disposed=true;}
}
