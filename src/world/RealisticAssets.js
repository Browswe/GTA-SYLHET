// Stylized-realistic, locally generated Sylhet City Life assets.
// Procedural meshes avoid fragile third-party model URLs and keep the first load lightweight.
export function createRealisticPerson(THREE, outfit = 0x245b78) {
  const root = new THREE.Group();
  const mat = (color, roughness=.82, metalness=0) => new THREE.MeshStandardMaterial({color, roughness, metalness});
  const skin = mat(0x9b684d), cloth = mat(outfit), darkCloth = mat(0x202b38), hair = mat(0x171513), shoe = mat(0x17191b,.72);
  const add = (geo, material, x,y,z, sx=1,sy=1,sz=1) => {
    const m = new THREE.Mesh(geo, material); m.position.set(x,y,z); m.scale.set(sx,sy,sz); m.castShadow=true; m.receiveShadow=true; root.add(m); return m;
  };
  // torso, neck and head
  add(new THREE.CapsuleGeometry(.31,.62,6,12), cloth, 0,1.23,0,1,.92,.72);
  add(new THREE.CylinderGeometry(.105,.12,.16,12), skin, 0,1.72,0);
  add(new THREE.SphereGeometry(.235,20,16), skin, 0,1.94,0, .92,1.12,.92);
  add(new THREE.SphereGeometry(.242,16,10,0,Math.PI*2,0,Math.PI*.48), hair, 0,2.04,-.018,1,1,.96);
  // ears
  for (const s of [-1,1]) add(new THREE.SphereGeometry(.055,10,8),skin,s*.226,1.94,0,.7,1.1,.8);
  // arms and legs with pivot groups for gait animation
  root.userData.limbs=[];
  for (const s of [-1,1]) {
    const armPivot = new THREE.Group(); armPivot.position.set(s*.36,1.48,0); root.add(armPivot);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(.105,.48,5,10),cloth); arm.position.set(0,-.31,0); arm.castShadow=true; armPivot.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(.095,10,8),skin); hand.position.set(0,-.62,.015); armPivot.add(hand);
    root.userData.limbs.push(armPivot);
    const legPivot = new THREE.Group(); legPivot.position.set(s*.145,.83,0); root.add(legPivot);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(.13,.53,5,10),darkCloth); leg.position.y=-.34; leg.castShadow=true; legPivot.add(leg);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(.22,.12,.36),shoe); foot.position.set(0,-.68,.08); foot.castShadow=true; legPivot.add(foot);
    root.userData.limbs.push(legPivot);
  }
  // subtle shirt placket
  add(new THREE.BoxGeometry(.025,.42,.012),mat(0xc7c2b2),0,1.28,.224);
  return root;
}

export function createRealisticVehicle(THREE, type='car') {
  const root = new THREE.Group();
  const mat = (color, roughness=.55, metalness=.12) => new THREE.MeshStandardMaterial({color, roughness, metalness});
  const paint = mat(type==='cng'?0x168c59:type==='bus'?0xd8a52e:type==='pickup'?0x426f9e:0x9b2927,.32,.48);
  const glass = new THREE.MeshPhysicalMaterial({color:0x294653,roughness:.16,metalness:.25,transparent:true,opacity:.82,clearcoat:.8});
  const rubber = mat(0x17191b,.92), alloy=mat(0x9da6aa,.28,.8), trim=mat(0x24282a,.48,.4);
  let w=type==='cng'?1.65:type==='bus'?2.65:type==='pickup'?2.35:2.05;
  let l=type==='cng'?2.65:type==='bus'?7.0:type==='pickup'?5.0:4.35;
  let h=type==='bus'?2.75:type==='cng'?2.0:1.65;
  const add=(geo,material,x,y,z)=>{const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;root.add(m);return m;};
  add(new THREE.BoxGeometry(w,h*.48,l),paint,0,.72,0);
  add(new THREE.BoxGeometry(w*.88,h*.43,l*(type==='bus'?.78:.48)),glass,0,1.25,-l*.04);
  add(new THREE.BoxGeometry(w*1.015,.13,l*1.01),trim,0,.48,0);
  if(type==='cng'){
    // Three-wheeler canopy, passenger compartment and front windscreen
    add(new THREE.BoxGeometry(w*.98,.12,l*.62),paint,0,2.05,-.08);
    add(new THREE.BoxGeometry(w*.9,.08,l*.58),trim,0,1.98,-.08);
    add(new THREE.BoxGeometry(w*.84,.72,.06),glass,0,1.46,l*.38);
    add(new THREE.CylinderGeometry(.07,.07,.12,12),trim,0,.63,l*.48).rotation.x=Math.PI/2;
  } else if(type==='bus'){
    add(new THREE.BoxGeometry(w*1.01,.2,l*.96),paint,0,2.12,0);
    for(let z=-l*.36;z<l*.4;z+=.72) for(const s of [-1,1]) add(new THREE.BoxGeometry(.035,.55,.48),glass,s*(w/2+.012),1.48,z);
    add(new THREE.BoxGeometry(.04,.7,.05),trim,0,1.4,l*.5);
  } else if(type==='pickup'){
    add(new THREE.BoxGeometry(w*.92,.65,l*.38),trim,0,1.16,-l*.31);
    add(new THREE.BoxGeometry(w*.86,.06,l*.35),paint,0,1.5,-l*.31);
  }
  const wheelZ=type==='bus'?[-2.45,-.8,1.95]:type==='cng'?[-.78,.75]:[-1.45,1.45];
  for(const z of wheelZ) for(const s of [-1,1]){
    const wheel=add(new THREE.CylinderGeometry(type==='bus'?.43:.37,type==='bus'?.43:.37,.22,20),rubber,s*(w/2),.43,z);wheel.rotation.z=Math.PI/2;
    const hub=add(new THREE.CylinderGeometry(.19,.19,.235,16),alloy,s*(w/2),.43,z);hub.rotation.z=Math.PI/2;
    add(new THREE.CylinderGeometry(.07,.07,.24,12),trim,s*(w/2),.43,z).rotation.z=Math.PI/2;
  }
  for(const s of [-1,1]){
    add(new THREE.BoxGeometry(.32,.16,.055),mat(0xffedc1,.28),s*w*.34,.85,l*.505);
    add(new THREE.BoxGeometry(.3,.14,.055),mat(0xc52b20,.35),s*w*.34,.85,-l*.505);
    add(new THREE.BoxGeometry(.12,.16,.3),trim,s*(w*.5+.04),.92,-l*.2);
  }
  root.userData.dimensions={width:w,length:l,height:h};
  return root;
}
