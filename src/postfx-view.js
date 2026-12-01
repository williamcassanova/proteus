import {postSettings} from './postfx.mjs';
export function createPostFX(T,renderer,config){
 const c=postSettings(config),target=new T.WebGLRenderTarget(1,1,{depthBuffer:true}),scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1),size=new T.Vector2();
 const uniforms={tex:{value:target.texture},pixel:{value:new T.Vector2()},time:{value:0},...Object.fromEntries(Object.entries(c).filter(([k])=>k!=='enabled').map(([k,v])=>[k,{value:v}]))};
 const mat=new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 vUv; uniform sampler2D tex; uniform vec2 pixel; uniform float time,contrast,saturation,vignette,grain,bloom,aberration;
 void main(){vec2 d=vUv-.5;vec3 col=texture2D(tex,vUv).rgb;col.r=texture2D(tex,vUv+d*aberration).r;col.b=texture2D(tex,vUv-d*aberration).b;vec3 glow=vec3(0.);for(int i=0;i<4;i++){float a=float(i)*1.570796;vec3 v=texture2D(tex,vUv+vec2(cos(a),sin(a))*pixel*5.).rgb;glow+=max(v-vec3(.65),vec3(0.));}col+=glow*bloom*.25;float lum=dot(col,vec3(.2126,.7152,.0722));col=mix(vec3(lum),col,saturation);col=(col-.5)*contrast+.5;col*=1.-vignette*smoothstep(.15,.72,length(d));col+=(fract(sin(dot(vUv+time*.001,vec2(12.9898,78.233)))*43758.5453)-.5)*grain;gl_FragColor=vec4(clamp(col,0.,1.),1.);
 #include <colorspace_fragment>
 }`});
 const geo=new T.PlaneGeometry(2,2);scene.add(new T.Mesh(geo,mat));
 return {render(world,cam,t){renderer.getDrawingBufferSize(size);if(target.width!==size.x||target.height!==size.y)target.setSize(size.x,size.y);uniforms.pixel.value.set(1/size.x,1/size.y);uniforms.time.value=t;const prev=renderer.getRenderTarget();try{renderer.setRenderTarget(target);renderer.render(world,cam);renderer.setRenderTarget(prev);renderer.render(scene,camera)}finally{renderer.setRenderTarget(prev)}},dispose(){target.dispose();geo.dispose();mat.dispose()}};
}
