export class AssetManager {
  constructor(THREE){ this.THREE=THREE; this.gltfLoader=null; this.cache=new Map(); }
  async loadGLTF(url){
    if(this.cache.has(url)) return this.cache.get(url);
    if(!this.gltfLoader){
      const {GLTFLoader}=await import("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js");
      this.gltfLoader=new GLTFLoader();
    }
    const promise=this.gltfLoader.loadAsync(url).then(g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});return g;});
    this.cache.set(url,promise);
    try{return await promise;}catch(e){this.cache.delete(url);throw e;}
  }
  async instantiate(url,parent,{position=[0,0,0],scale=1}={}){
    const asset=await this.loadGLTF(url); const model=asset.scene.clone(true);
    model.position.set(...position); model.scale.setScalar(scale); parent.add(model);
    return {model,animations:asset.animations};
  }
}
