// Post-produzione: occlusione ambientale, raggi dell'eclissi, alone, colore, antialias
const Post=(()=>{
 const gl2=renderer.capabilities.isWebGL2;if(!gl2)return null;
 const cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),sc=new THREE.Scene(),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));quad.frustumCulled=false;sc.add(quad);
 const V='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const mat=(f,un)=>new THREE.ShaderMaterial({vertexShader:V,fragmentShader:'varying vec2 u;\n'+f,uniforms:un,depthTest:false,depthWrite:false});
 const HF=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float')?THREE.HalfFloatType:THREE.UnsignedByteType;
 const rt=(w,h,o)=>new THREE.WebGLRenderTarget(Math.max(1,w|0),Math.max(1,h|0),Object.assign({type:HF,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,stencilBuffer:false},o));
 const T=()=>({value:null}),px={value:new THREE.Vector2()};
 const DEP=`uniform sampler2D d;uniform vec2 nf;float lz(vec2 p){float z=texture2D(d,p).x;return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}`;
 const nf={value:new THREE.Vector2(camera.near,camera.far)};
 const ao=mat(DEP+`uniform vec2 fv,px;uniform float day;vec3 P(vec2 p){float z=lz(p);return vec3((p*2.-1.)*fv*z,-z);}
  void main(){float z=lz(u);if(z>90.){gl_FragColor=vec4(1.);return;}vec3 p=P(u);
  vec3 r=P(u+vec2(px.x,0.))-p,l=p-P(u-vec2(px.x,0.)),t=P(u+vec2(0.,px.y))-p,b=p-P(u-vec2(0.,px.y));
  vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
  float a0=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.283,R=.85,s=0.;vec2 sr=R/(fv*z)*.5;sr=min(sr,vec2(.16));
  for(int i=0;i<14;i++){float k=(float(i)+.5)/14.,a=a0+k*15.08;vec3 v=P(u+vec2(cos(a),sin(a))*sr*k)-p;float vv=dot(v,v),vn=dot(v,n)-.012*z*.25;float f=max(R*R-vv,0.);s+=f*f*f*max(vn/(vv+.012),0.);}
  float R6=pow(R,6.);float A=max(0.,1.-s*5.2/(R6*14.)*.42);gl_FragColor=vec4(vec3(mix(1.,A,exp(-z*.028))),1.);}`,{d:T(),nf,fv:{value:new THREE.Vector2()},px,day:skyU.day});
 const blur=mat(DEP+`uniform sampler2D a;uniform vec2 dir;void main(){float z=lz(u),s=0.,w=0.;for(int i=-3;i<=3;i++){vec2 q=u+dir*float(i);float k=exp(-abs(lz(q)-z)*(5./(1.+z*.12)))*(1.-abs(float(i))*.18);s+=texture2D(a,q).x*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}`,{d:T(),nf,a:T(),dir:{value:new THREE.Vector2()}});
 const rays=mat(`uniform sampler2D c,d;uniform vec2 s;uniform float k,asp;void main(){vec2 q=u,st=(s-u)/38.;float j=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));q+=st*j;vec3 o=vec3(0.);float w=1.;
  for(int i=0;i<38;i++){float m=step(.99999,texture2D(d,q).x);vec3 e=texture2D(c,q).rgb;float r=length((q-s)*vec2(asp,1.));o+=max(e-.42,0.)*m*w*exp(-r*2.6);w*=.968;q+=st;}gl_FragColor=vec4(o/38.*k,1.);}`,{c:T(),d:T(),s:{value:new THREE.Vector2()},k:{value:1},asp:{value:1}});
 const pre=mat(`uniform sampler2D c;uniform vec2 px;void main(){vec3 o=vec3(0.);for(int x=0;x<2;x++)for(int y=0;y<2;y++){vec3 e=min(texture2D(c,u+(vec2(x,y)*2.-1.)*px).rgb,vec3(6.));float m=max(e.r,max(e.g,e.b));o+=e*smoothstep(.93,1.35,m);}gl_FragColor=vec4(o*.25,1.);}`,{c:T(),px});
 const KD='uniform sampler2D c;uniform vec2 h;uniform float k;';
 const dn=mat(KD+'void main(){vec3 o=texture2D(c,u).rgb*4.;o+=texture2D(c,u-h).rgb+texture2D(c,u+h).rgb+texture2D(c,u+vec2(h.x,-h.y)).rgb+texture2D(c,u-vec2(h.x,-h.y)).rgb;gl_FragColor=vec4(o/8.*k,1.);}',{c:T(),h:{value:new THREE.Vector2()},k:{value:1}});
 const up=mat(KD+'void main(){vec3 o=texture2D(c,u+vec2(-h.x*2.,0.)).rgb+texture2D(c,u+vec2(h.x*2.,0.)).rgb+texture2D(c,u+vec2(0.,h.y*2.)).rgb+texture2D(c,u-vec2(0.,h.y*2.)).rgb;o+=2.*(texture2D(c,u+h).rgb+texture2D(c,u-h).rgb+texture2D(c,u+vec2(h.x,-h.y)).rgb+texture2D(c,u-vec2(h.x,-h.y)).rgb);gl_FragColor=vec4(o/12.*k,1.);}',{c:T(),h:{value:new THREE.Vector2()},k:{value:1}});up.blending=THREE.AdditiveBlending;up.transparent=true;
 const com=mat(`uniform sampler2D c,a,b,r;uniform float ko,t,day;void main(){vec3 o=texture2D(c,u).rgb;float A=mix(1.,texture2D(a,u).x,ko);o*=mix(vec3(.30,.17,.24),vec3(1.),A);
  o+=texture2D(b,u).rgb*.85+texture2D(r,u).rgb*vec3(1.,.86,.74);
  float l=dot(o,vec3(.3,.59,.11));o=mix(vec3(l),o,1.1);o=mix(o,o*o*(3.-2.*min(o,1.)),.22*step(o,vec3(1.)));o+=vec3(.018,.004,.028)*(1.-smoothstep(0.,.35,l))*(1.-day);
  vec3 x=max(o-.78,0.);o=min(o,.78)+x/(1.+x*3.2);
  o+=(fract(sin(dot(gl_FragCoord.xy+t*61.,vec2(12.9898,78.233)))*43758.5)-.5)*.022;gl_FragColor=vec4(o,1.);}`,{c:T(),a:T(),b:T(),r:T(),ko:{value:1},t:skyU.t,day:skyU.day});
 const fx=mat(`uniform sampler2D c;uniform vec2 px;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(c,u).rgb;float a=L(texture2D(c,u+vec2(-1,-1)*px).rgb),b=L(texture2D(c,u+vec2(1,-1)*px).rgb),e=L(texture2D(c,u+vec2(-1,1)*px).rgb),f=L(texture2D(c,u+px).rgb),g=L(m);float mn=min(g,min(min(a,b),min(e,f))),mx=max(g,max(max(a,b),max(e,f)));
  if(mx-mn<max(.03,mx*.09)){gl_FragColor=vec4(m,1.);return;}vec2 d=vec2(-((a+b)-(e+f)),(a+e)-(b+f));float k=max((a+b+e+f)*.03,.0078);d=clamp(d/(min(abs(d.x),abs(d.y))+k),-8.,8.)*px;
  vec3 A=.5*(texture2D(c,u+d*(1./3.-.5)).rgb+texture2D(c,u+d*(2./3.-.5)).rgb),B=A*.5+.25*(texture2D(c,u-d*.5).rgb+texture2D(c,u+d*.5).rgb);float l=L(B);gl_FragColor=vec4(l<mn||l>mx?A:B,1.);}`,{c:T(),px});
 const white=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1,THREE.RGBAFormat),black=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1,THREE.RGBAFormat);white.needsUpdate=black.needsUpdate=true;
 let R=null,W=0,H=0;const pass=(m,t,clear=true)=>{quad.material=m;renderer.setRenderTarget(t);renderer.autoClear=clear;renderer.render(sc,cam);renderer.autoClear=true};
 function free(){if(!R)return;for(const k in R){const v=R[k];(Array.isArray(v)?v:[v]).forEach(x=>{if(x.depthTexture)x.depthTexture.dispose();x.dispose()})}R=null}
 function size(w,h){w|=0;h|=0;if(R&&w==W&&h==H)return;free();W=w;H=h;const dt=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);R={m:rt(w,h,{depthBuffer:true,depthTexture:dt}),l:rt(w,h,{type:THREE.UnsignedByteType}),a:rt(w/2,h/2,{type:THREE.UnsignedByteType}),a2:rt(w/2,h/2,{type:THREE.UnsignedByteType}),r:rt(w/2,h/2),b:[2,4,8,16,32].map(k=>rt(w/k,h/k))};px.value.set(1/w,1/h)}
 const v=new V3();
 return{free,size,render(q){const shadows=renderer.shadowMap.autoUpdate;renderer.setRenderTarget(R.m);renderer.clear();renderer.render(scene,camera);renderer.shadowMap.autoUpdate=false;
  const D=R.m.depthTexture,th=Math.tan(camera.fov*PI/360);
  if(q>1){ao.uniforms.d.value=blur.uniforms.d.value=D;ao.uniforms.fv.value.set(th*camera.aspect,th);pass(ao,R.a);blur.uniforms.a.value=R.a.texture;blur.uniforms.dir.value.set(2/W,0);pass(blur,R.a2);blur.uniforms.a.value=R.a2.texture;blur.uniforms.dir.value.set(0,2/H);pass(blur,R.a)}
  v.copy(ED).multiplyScalar(400).add(camera.position).project(camera);const front=v.z<1,off=Math.max(Math.abs(v.x),Math.abs(v.y)),k=front?clamp(1-(off-1)/1.1,0,1):0;
  if(k>0){const s=rays.uniforms;s.c.value=R.m.texture;s.d.value=D;s.s.value.set(v.x*.5+.5,v.y*.5+.5);s.k.value=k*lerp(1.55,.5,skyU.day.value);s.asp.value=W/H;pass(rays,R.r)}
  pre.uniforms.c.value=R.m.texture;pass(pre,R.b[0]);for(let i=1;i<5;i++){dn.uniforms.c.value=R.b[i-1].texture;dn.uniforms.h.value.set(.5/R.b[i-1].width,.5/R.b[i-1].height);pass(dn,R.b[i])}
  for(let i=4;i>0;i--){up.uniforms.c.value=R.b[i].texture;up.uniforms.h.value.set(.5/R.b[i].width,.5/R.b[i].height);up.uniforms.k.value=.8;pass(up,R.b[i-1],false)}
  const c=com.uniforms;c.c.value=R.m.texture;c.a.value=q>1?R.a.texture:white;c.ko.value=q>1?.92:0;c.b.value=R.b[0].texture;c.r.value=k>0?R.r.texture:black;pass(com,R.l);fx.uniforms.c.value=R.l.texture;pass(fx,null);renderer.shadowMap.autoUpdate=shadows}}
})();
