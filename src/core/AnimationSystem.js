export class AnimationSystem {
  constructor(){this.mixers=new Set();this.procedural=new Set();}
  add(model,clips=[]){
    if(!clips.length)return null;
    const THREE=model.userData.THREE;
    if(!THREE)return null;
    const mixer=new THREE.AnimationMixer(model);
    for(const clip of clips)mixer.clipAction(clip).play();
    this.mixers.add(mixer);return mixer;
  }
  addMixer(mixer){if(mixer)this.mixers.add(mixer);return mixer;}
  addProcedural(fn){this.procedural.add(fn);return()=>this.procedural.delete(fn);}
  update(dt){for(const mixer of this.mixers)mixer.update(dt);for(const fn of this.procedural)fn(dt);}
  remove(mixer){if(mixer){mixer.stopAllAction();this.mixers.delete(mixer);}}
}
