// Lightweight GLB asset loader for locally hosted, license-cleared game assets.
export async function loadGLBAsset(THREE,url){
 const {GLTFLoader}=await import('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js');
 const loader=new GLTFLoader();
 return await loader.loadAsync(url);
}
export function fitModelToSize(THREE,root,targetHeight){
 root.updateMatrixWorld(true);
 const bounds=new THREE.Box3().setFromObject(root);
 const size=bounds.getSize(new THREE.Vector3());
 const height=Math.max(size.y,0.001);
 root.scale.multiplyScalar(targetHeight/height);
 root.updateMatrixWorld(true);
 const fitted=new THREE.Box3().setFromObject(root);
 root.position.y-=fitted.min.y;
 root.updateMatrixWorld(true);
 return root;
}
export function createAnimationController(THREE,root,clips=[]){
 const mixer=new THREE.AnimationMixer(root),actions={};
 for(const clip of clips){actions[clip.name]=mixer.clipAction(clip);}
 const aliases={Idle:['Idle','idle','Standing'],Walking:['Walking','Walk','walk'],Running:['Running','Run','run'],Jump:['Jump','jump'],Sitting:['Sitting','Sit','sit']};
 for(const [alias,names] of Object.entries(aliases)){
  const match=clips.find(clip=>names.some(name=>clip.name.toLowerCase()===name.toLowerCase()));
  if(match)actions[alias]=mixer.clipAction(match);
 }
 return {mixer,actions};
}

export function fitModelToLongestDimension(THREE,root,targetLength){
 root.updateMatrixWorld(true);
 const bounds=new THREE.Box3().setFromObject(root);
 const size=bounds.getSize(new THREE.Vector3());
 const longest=Math.max(size.x,size.y,size.z,0.001);
 root.scale.multiplyScalar(targetLength/longest);
 root.updateMatrixWorld(true);
 const fitted=new THREE.Box3().setFromObject(root);
 const center=fitted.getCenter(new THREE.Vector3());
 root.position.x-=center.x;
 root.position.z-=center.z;
 root.position.y-=fitted.min.y;
 root.updateMatrixWorld(true);
 return root;
}
