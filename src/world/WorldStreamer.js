export class WorldStreamer {
  constructor(scene,{chunkSize=180,renderRadius=1,buildChunk}={}){this.scene=scene;this.chunkSize=chunkSize;this.renderRadius=renderRadius;this.buildChunk=buildChunk;this.chunks=new Map();this.lastKey="";}
  key(x,z){return x+","+z;}
  update(position){
    const cx=Math.floor(position.x/this.chunkSize),cz=Math.floor(position.z/this.chunkSize),key=this.key(cx,cz);
    if(key===this.lastKey)return;this.lastKey=key;
    const wanted=new Set();
    for(let x=cx-this.renderRadius;x<=cx+this.renderRadius;x++)for(let z=cz-this.renderRadius;z<=cz+this.renderRadius;z++){
      const k=this.key(x,z);wanted.add(k);
      if(!this.chunks.has(k)){const group=this.buildChunk(x,z);group.userData.chunkKey=k;this.scene.add(group);this.chunks.set(k,group);}
    }
    for(const [k,group] of this.chunks){if(!wanted.has(k)){this.scene.remove(group);this.disposeGroup(group);this.chunks.delete(k);}}
  }
  disposeGroup(group){group.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){for(const m of (Array.isArray(o.material)?o.material:[o.material]))m.dispose();}});}
  clear(){for(const g of this.chunks.values()){this.scene.remove(g);this.disposeGroup(g);}this.chunks.clear();this.lastKey="";}
}
