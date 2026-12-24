declare const THREE:any;
export function fx(canvas:HTMLCanvasElement,kind:string):boolean{
 try{
  const r=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,1.5));
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,1,.1,50);cam.position.z=8;
  const items:any[]=[];
  if(kind==='dust'){
   const p=new Float32Array(900).map(()=>(Math.random()-.5)*14),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
   items.push(new THREE.Points(g,new THREE.PointsMaterial({color:0xf4b844,size:.035,transparent:true,opacity:.8})));
  }else{
   const s=new THREE.Shape();s.moveTo(0,0);s.bezierCurveTo(.1,.7,.9,.8,.7,.15);s.bezierCurveTo(.65,0,.3,0,0,0);s.bezierCurveTo(.7,-.1,.6,-.7,.25,-.5);s.lineTo(0,0);
   const g=new THREE.ShapeGeometry(s);
   for(let i=0;i<7;i++){const b=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:[0xf4b844,0x9bd9e2,0xff8fb8][i%3],side:THREE.DoubleSide,transparent:true,opacity:.85});
    for(const x of[1,-1]){const w=new THREE.Mesh(g,m);w.scale.x=x;b.add(w);}b.scale.setScalar(.22+(i%3)*.07);items.push(b);}
  }
  items.forEach(o=>scene.add(o));
  let visible=false,raf=0;
  const draw=(ms:number)=>{const t=ms/1000,w=canvas.clientWidth,h=canvas.clientHeight;
   if(canvas.width!==Math.floor(w*r.getPixelRatio())){r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();}
   items.forEach((o,i)=>{if(kind==='dust'){o.rotation.y=t*.03;return;}
    const a=t*.22+i*.9,spread=Math.min(4.2,2.8*cam.aspect);
    o.position.set(Math.cos(a)*spread*(.6+(i%3)*.2),Math.sin(a*1.7+i)*2.4,Math.sin(a));
    o.rotation.set(-.5,0,Math.cos(a)*.6);const f=Math.sin(t*9+i)*1.05;o.children[0].rotation.y=-f;o.children[1].rotation.y=f;});
   r.render(scene,cam);if(visible)raf=requestAnimationFrame(draw);};
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;cancelAnimationFrame(raf);if(visible)raf=requestAnimationFrame(draw);}).observe(canvas);
  return true;
 }catch{canvas.remove();return false;}
}
