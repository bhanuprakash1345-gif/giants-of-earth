import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { animals } from "./animals.js";

const container=document.querySelector("#scene-container");
const loading=document.querySelector("#scene-loading");
const list=document.querySelector("#animal-list");
const $=id=>document.getElementById(id);
let scene,camera,renderer,controls,animalGroup,resizeObserver,currentMixer=null;
const clock=new THREE.Clock();
const gltfLoader=new GLTFLoader();
let selected=animals[0];

function material(color,roughness=.82){return new THREE.MeshStandardMaterial({color,roughness});}
function addMesh(parent,geometry,mat,position,rotation){const mesh=new THREE.Mesh(geometry,mat);mesh.position.set(...position);if(rotation)mesh.rotation.set(...rotation);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;}
function sphere(parent,mat,pos,scale){const m=addMesh(parent,new THREE.SphereGeometry(1,18,12),mat,pos);m.scale.set(...scale);return m;}
function cylinder(parent,mat,a,b,r1,r2=r1){const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),dir=end.clone().sub(start);const mesh=addMesh(parent,new THREE.CylinderGeometry(r2,r1,dir.length(),12),mat,[...(start.add(end).multiplyScalar(.5).toArray())]);mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());return mesh;}
function makeHuman(parent,x,z){const m=material(0xd9ded2,.7);const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);cylinder(g,m,[0,.9,0],[0,1.45,0],.13,.105);sphere(g,m,[0,1.59,0],[.13,.14,.13]);cylinder(g,m,[-.07,.88,0],[-.1,.12,0],.07,.055);cylinder(g,m,[.07,.88,0],[.1,.12,0],.07,.055);cylinder(g,m,[-.13,1.35,0],[-.25,.88,0],.045,.035);cylinder(g,m,[.13,1.35,0],[.25,.88,0],.045,.035);return g;}
function makeBuilding(parent,x,z,height){const mat=material(0xb87950,.7),glass=material(0x5b766d,.45);const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);addMesh(g,new THREE.BoxGeometry(2.2,height,2),mat,[0,height/2,0]);for(let y=.7;y<height-.25;y+=1.25)for(let xw of [-.65,0,.65])addMesh(g,new THREE.BoxGeometry(.32,.48,.025),glass,[xw,y,1.012]);return g;}
function makeTrex(parent,animal){const g=new THREE.Group(),skin=material(animal.color),belly=material(0xc7b58f),dark=material(0x393c31);parent.add(g);const L=animal.length,H=animal.height,s=L/12,h=H/3.8;g.scale.set(s,h,s);
 sphere(g,skin,[0,2.05,0],[1.25,.8,.62]);sphere(g,belly,[.1,1.8,.03],[1.05,.46,.59]);sphere(g,skin,[.45,2.85,0],[.48,.58,.48]);sphere(g,skin,[1.12,3.12,0],[.67,.4,.4]);sphere(g,belly,[1.2,2.88,.02],[.58,.17,.35]);sphere(g,dark,[1.55,3.17,.28],[.07,.07,.04]);sphere(g,dark,[1.55,3.17,-.28],[.07,.07,.04]);
 cylinder(g,skin,[-.85,2.2,0],[-2.2,2.1,0],.38,.08);cylinder(g,skin,[-2.2,2.1,0],[-4.6,1.9,0],.08,.015);
 for(const z of [-.42,.42]){cylinder(g,skin,[-.55,1.75,z],[-.72,.5,z],.32,.2);cylinder(g,skin,[-.72,.5,z],[-.3,.12,z],.2,.13);cylinder(g,skin,[.55,2.15,z],[.7,1.65,z],.13,.09);cylinder(g,skin,[.7,1.65,z],[1.03,1.55,z],.09,.07);cylinder(g,skin,[1.03,1.55,z],[1.12,1.35,z],.06,.025)}
 return g;}
function makeMammoth(parent,animal){const g=new THREE.Group(),fur=material(animal.color),light=material(0xd1b98d),dark=material(0x544638);parent.add(g);const s=animal.length/5.5,h=animal.height/3.4;g.scale.set(s,h,s);sphere(g,fur,[0,1.85,0],[1.15,.95,.7]);sphere(g,fur,[.85,2.15,0],[.65,.7,.62]);sphere(g,fur,[1.2,2.35,0],[.55,.5,.53]);for(const z of [-.42,.42]){cylinder(g,light,[1.2,2.2,z],[2.15,1.75,z*1.4],.14,.045);cylinder(g,fur,[1.18,2.25,z],[1.45,1.2,z],.22,.13);cylinder(g,fur,[-.7,1.45,z],[-.75,.12,z],.24,.17);cylinder(g,fur,[.55,1.45,z],[.58,.12,z],.24,.17)}return g;}
function makeSauropod(parent,animal){const g=new THREE.Group(),skin=material(animal.color),belly=material(0xc1c9a0);parent.add(g);const s=animal.length/30,h=animal.height/7;g.scale.set(s,h,s);sphere(g,skin,[-.2,2.2,0],[2.5,1.2,1.15]);sphere(g,belly,[-.1,1.65,0],[2.1,.55,1]);cylinder(g,skin,[1.2,2.45,0],[2.1,4.3,0],.58,.3);cylinder(g,skin,[2.1,4.3,0],[3.7,6.5,0],.3,.18);sphere(g,skin,[3.8,6.55,0],[.42,.28,.32]);cylinder(g,skin,[-2.2,2.3,0],[-6,1.8,0],.36,.04);for(const x of [-1.5,1.2])for(const z of [-.72,.72])cylinder(g,skin,[x,1.8,z],[x-.1,.12,z],.32,.24);return g;}
function makeElephant(parent,animal){const g=new THREE.Group(),skin=material(animal.color),inner=material(0x777e74),ivory=material(0xd8caa8);parent.add(g);const s=animal.length/6,h=animal.height/3.3;g.scale.set(s,h,s);sphere(g,skin,[0,1.65,0],[1.25,1.15,.8]);sphere(g,skin,[.95,2,0],[.72,.8,.65]);sphere(g,skin,[.9,2.1,.62],[.55,.8,.12]);sphere(g,skin,[.9,2.1,-.62],[.55,.8,.12]);cylinder(g,skin,[1.4,1.85,0],[1.6,.65,0],.25,.16);cylinder(g,skin,[1.6,.65,0],[1.35,.2,0],.16,.1);for(const z of [-.48,.48]){cylinder(g,ivory,[1.25,1.75,z],[1.9,1.4,z*1.3],.12,.035);cylinder(g,skin,[-.7,1.1,z],[-.72,.12,z],.3,.25);cylinder(g,skin,[.7,1.1,z],[.72,.12,z],.3,.25)}return g;}
function makeWhale(parent,animal){const g=new THREE.Group(),blue=material(animal.color),under=material(0xb6c7c6);parent.add(g);const s=animal.length/27;g.scale.set(s,s,s);sphere(g,blue,[0,1.4,0],[5.8,1.2,1.15]);sphere(g,under,[0,.95,0],[4.7,.45,1.02]);sphere(g,blue,[5.5,1.55,0],[.55,.25,.8]);for(const z of [-.8,.8]){const fin=addMesh(g,new THREE.ConeGeometry(.45,2,8),blue,[1,.85,z]);fin.rotation.z=Math.PI/2;fin.rotation.x=z>0?-.4:.4;}return g;}
function makeAnimal(animal){const g=new THREE.Group();switch(animal.type){case"mammoth":makeMammoth(g,animal);break;case"sauropod":makeSauropod(g,animal);break;case"elephant":makeElephant(g,animal);break;case"whale":makeWhale(g,animal);break;default:makeTrex(g,animal);}return g;}
function init(){scene=new THREE.Scene();scene.fog=new THREE.Fog(0x202d24,35,100);camera=new THREE.PerspectiveCamera(38,1,.1,250);camera.position.set(15,11,22);renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;container.prepend(renderer.domElement);controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.target.set(0,3,0);controls.maxPolarAngle=Math.PI*.48;controls.minDistance=7;controls.maxDistance=90;
 scene.add(new THREE.HemisphereLight(0xd9e8d7,0x29352a,2));const sun=new THREE.DirectionalLight(0xffe7c5,3.2);sun.position.set(-10,20,12);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);const fill=new THREE.DirectionalLight(0x9ab8a6,1.4);fill.position.set(10,8,-10);scene.add(fill);
 const ground=addMesh(scene,new THREE.PlaneGeometry(180,180),material(0x28372b),[0,-.06,0],[-Math.PI/2,0,0]);ground.receiveShadow=true;const grid=new THREE.GridHelper(100,50,0x70806b,0x435344);grid.position.y=.005;grid.material.transparent=true;grid.material.opacity=.35;scene.add(grid);const ring=new THREE.Mesh(new THREE.CircleGeometry(8,64),new THREE.MeshBasicMaterial({color:0x9aaf87,transparent:true,opacity:.07}));ring.rotation.x=-Math.PI/2;ring.position.y=.012;scene.add(ring);
 animalGroup=new THREE.Group();scene.add(animalGroup);makeHuman(scene,8,0);makeBuilding(scene,-9,0,15);window.addEventListener("resize",resize);resizeObserver=new ResizeObserver(resize);resizeObserver.observe(container);selectAnimal(selected);animate();loading.classList.add("hidden");setTimeout(()=>loading.remove(),500);}
function resize(){if(!renderer)return;const w=container.clientWidth,h=container.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);}
function animate(){requestAnimationFrame(animate);const delta=clock.getDelta();if(currentMixer)currentMixer.update(delta);controls.update();renderer.render(scene,camera);}
function disposeGroup(group){if(!group)return;group.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){const mats=Array.isArray(o.material)?o.material:[o.material];mats.forEach(mat=>{for(const value of Object.values(mat)){if(value&&value.isTexture)value.dispose();}mat.dispose();});}});}
function frameAnimal(animal){const max=Math.max(animal.length,15);controls.target.set(0,Math.max(2,animal.height*.42),0);camera.position.set(max*.9,Math.max(8,animal.height*1.1),max*1.35);controls.minDistance=Math.max(5,max*.35);controls.maxDistance=Math.max(70,max*3);controls.update();}
function loadDetailedModel(animal){if(!animal.modelPath)return;const requestedId=animal.id;gltfLoader.load(animal.modelPath,gltf=>{if(selected.id!==requestedId)return;const model=gltf.scene;const bounds=new THREE.Box3().setFromObject(model);const size=bounds.getSize(new THREE.Vector3());if(size.z>0){const scale=animal.length/size.z;model.scale.setScalar(scale);}const scaledBounds=new THREE.Box3().setFromObject(model);const center=scaledBounds.getCenter(new THREE.Vector3());model.position.x-=center.x;model.position.z-=center.z;model.position.y-=scaledBounds.min.y;animalGroup.clear();animalGroup.add(model);if(gltf.animations.length){currentMixer=new THREE.AnimationMixer(model);const idle=THREE.AnimationClip.findByName(gltf.animations,"Idle")||gltf.animations[0];currentMixer.clipAction(idle).play();}frameAnimal(animal);},undefined,error=>{console.error("Detailed model could not be loaded:",error);});}
function selectAnimal(animal){selected=animal;if(animalGroup){currentMixer=null;scene.remove(animalGroup);disposeGroup(animalGroup);animalGroup=new THREE.Group();scene.add(animalGroup);animalGroup.add(makeAnimal(animal));const max=Math.max(animal.length,15);controls.target.set(0,Math.max(2,animal.height*.42),0);camera.position.set(max*.9,Math.max(8,animal.height*1.1),max*1.35);controls.minDistance=Math.max(5,max*.35);controls.maxDistance=Math.max(70,max*3);controls.update();loadDetailedModel(animal);}
 $("stage-index").textContent="SPECIMEN "+animal.number;$("profile-number").textContent=animal.number;$("animal-era").textContent=animal.era;$("animal-name").textContent=animal.name;$("animal-scientific").textContent=animal.scientific;$("animal-description").textContent=animal.description;$("animal-length").innerHTML=animal.length.toFixed(1)+' <small>m</small>';$("animal-height").innerHTML=animal.height.toFixed(1)+' <small>m</small>';const ratio=animal.length/1.75;$("comparison-copy").textContent="About "+ratio.toFixed(1)+" times the height of a 1.75 m human when measured by total length.";$("comparison-value").textContent=ratio.toFixed(1)+"×";$("comparison-fill").style.width=Math.min(100,ratio/18*100)+"%";document.querySelectorAll(".animal-option").forEach(b=>b.classList.toggle("active",b.dataset.id===animal.id));}
function buildList(){animals.forEach((a)=>{const button=document.createElement("button");button.className="animal-option";button.dataset.id=a.id;button.innerHTML='<span class="animal-thumb">'+a.icon+'</span><span><b>'+a.name+'</b><small>'+a.period.toUpperCase()+'</small></span><span class="option-arrow">↗</span>';button.addEventListener("click",()=>selectAnimal(a));list.append(button);});}

const explorerView=document.querySelector("#explorer-view");
const arView=document.querySelector("#ar-view");
const modeTabs=document.querySelectorAll(".experience-tab");
let arManagerLoaded=false;
modeTabs.forEach(tab=>tab.addEventListener("click",()=>{
  const mode=tab.dataset.mode;
  const showAR=mode==="ar";
  explorerView.hidden=showAR;
  arView.hidden=!showAR;
  modeTabs.forEach(item=>{
    const active=item===tab;
    item.classList.toggle("active",active);
    item.setAttribute("aria-pressed",String(active));
  });
  if(showAR&&!arManagerLoaded){
    import("./ar/ar-manager.js").then(()=>{arManagerLoaded=true;}).catch(error=>{
      console.error("AR experience could not be prepared:",error);
      const message=document.querySelector("#ar-status");
      if(message)message.textContent="The AR experience could not be loaded. Please try again in a supported browser.";
    });
  }
  if(!showAR)requestAnimationFrame(()=>window.dispatchEvent(new Event("resize")));
}));

buildList();try{init();}catch(error){console.error(error);loading.innerHTML="3D SCENE COULD NOT START — TRY A MODERN BROWSER WITH WEBGL.";}
