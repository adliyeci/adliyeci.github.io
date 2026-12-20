// Açılış animasyonu: logonun iki parçası birleşir, dalgalar yükselir.
// Giriş yapmamış kişide dalgalar giriş ekranının arka planı olarak kalır, üyede ekranı süpürüp uygulamayı açar.
const AC=(()=>{
 const D=document,ilk=D.getElementById('acilis'),kalip=ilk.cloneNode(true),BIR=1.35,IKI=1.25,az=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const S=[0,.045,.055,.02,-.04,-.095,-.13],Y=[.02,.022,.018,.01,0,-.008,-.012]; // dalganın ve beyaz bölümün kenarı (ekran boyuna oranla)
 const K=[-.5,.17,.205,.245,.285,.302,.49]; // katmanların giriş ekranında duracağı yer
 let a=ilk,mod='',t0=performance.now(),t1=0,bitti=false,elle=false;
 const sin=x=>Math.max(0,Math.min(1,x)),yum=x=>(x=sin(x))<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,cik=x=>1-Math.pow(1-sin(x),3),q=s=>a.querySelector(s);
 const app=()=>D.getElementById('app'),renk=r=>{const m=D.querySelector('meta[name=theme-color]');if(m&&m.content!==r)m.content=r};
 // noktalardan geçen yumuşak çizgi
 const yol=(y,W,H)=>{const n=y.length-1,X=i=>W*i/n,v=i=>y[Math.max(0,Math.min(n,i))],f=x=>x.toFixed(1);let s=`M0 ${f(y[0])}`;for(let i=0;i<n;i++)s+=`C${f(X(i+1/3))} ${f(v(i)+(v(i+1)-v(i-1))/6)} ${f(X(i+2/3))} ${f(v(i+1)-(v(i+2)-v(i))/6)} ${f(X(i+1))} ${f(v(i+1))}`;return s+`V${H+2}H0Z`};
 function logo(t){const e=cik((t-.1)/.55),x=(1-e)*70,y=(1-e)*34,o=sin((t-.1)/.3);q('.a-ust').setAttribute('transform',`translate(${x*2.2} ${-y*2.2})`);q('.a-alt').setAttribute('transform',`translate(${-x*2.2} ${y*2.2})`);for(const s of ['.a-ust','.a-alt'])q(s).style.opacity=o;
  const yz=q('.ayaz'),w=cik((t-.62)/.45);yz.style.width=w<1?yz.firstElementChild.offsetWidth*w+'px':'auto';yz.style.opacity=w;a.style.backgroundColor=`color-mix(in srgb,#1f4fd8 ${Math.round(sin(t/.25)*100)}%,#0b1a3a)`}
 function dalga(p){const W=a.clientWidth,H=a.clientHeight,gir=mod==='giris',L=q('.a-dal').children;q('.a-dal').setAttribute('viewBox',`0 0 ${W} ${H}`);
  const bas=gir&&app()?.querySelector('.gust h1'),kay=bas?Math.max(0,.372-(bas.offsetTop-6)/H):0; // kısa ekranda dalga başlığa değmesin
  K.forEach((k,i)=>{const son=i===6;if(son&&!gir){L[i].setAttribute('d','');return}
   const y=S.map((s,j)=>{const e=yum((p-i*(gir?.07:.055)-j*.03)/(gir?.62:.5)),u=gir?k+(son?Y[j]:s)-(i&&i<6?kay:0):-.2;return H*(1.06+(u-1.06)*e)});L[i].setAttribute('d',yol(y,W,H))});
  const r=q('.a-logo'),e=yum((p-.05)/.62),b=1-.5*e,rw=r.offsetWidth,rh=r.offsetHeight;r.style.transform=`translate(${(24-(W-rw)/2)*e}px,${(22-(H-rh)/2)*e}px) scale(${b})`;if(!gir)r.style.opacity=1-sin((p-.45)/.25);
  const u=app();if(!u)return;
  if(gir){const g=u.querySelector('.gust'),l=u.querySelector('.galt'),h=cik((p-.5)/.45),z=yum((p-.42)/.62);if(g){g.style.clipPath=h<1?`inset(0 ${100-h*100}% 0 0)`:'';g.style.opacity=h<1?h:''}if(l){l.style.transform=z<1?`translateY(${H*.55*(1-z)}px)`:'';l.style.opacity=z<1?z:''}}
  else{const y=S.map((s,j)=>H*(1.06-1.2*yum((p-.42-j*.03)/.52)));u.style.clipPath=`path('${yol(y,W,H)}')`}}
 const sifirla=()=>{const u=app();if(u){u.style.clipPath='';u.style.zIndex='';for(const x of u.querySelectorAll('.gust,.galt'))x.style.cssText=''}};
 function son(){bitti=true;if(mod==='giris'){logo(9);dalga(9);renk('#0b1a3a')}else{a.remove();sifirla();if(typeof renkUygula==='function')renkUygula()}}
 const gec=()=>{a.classList.toggle('arka',mod==='giris');const u=app();u.classList.toggle('saydam',mod==='giris');u.style.zIndex=mod==='giris'?'':1000};
 function kare(){if(bitti||elle)return;if(!a.isConnected){bitti=true;sifirla();return}
  const n=performance.now(),t=(n-t0)/1000;if(!t1){renk('#1f4fd8');logo(az?9:t);if(!mod&&t>6)mod='ak';if(mod&&t>=(az?.4:BIR)){t1=n;gec()}}
  if(t1){renk('#0b1a3a');const p=(n-t1)/1000;if(az||p>=IKI)return son();dalga(p)}
  requestAnimationFrame(kare)}
 ilk.addEventListener('click',()=>{if(!mod)return;if(!t1){t1=1;gec()}son()});
 addEventListener('resize',()=>{if(bitti&&mod==='giris'&&a.isConnected)dalga(9)});
 requestAnimationFrame(kare);
 return {hazir(m){ // ekran çizilince çağrılır: 'giris' ya da 'ak'
   if(m===mod&&(m==='ak'||a.isConnected)){if(bitti&&m==='giris'){sifirla();renk('#0b1a3a')}else if(t1&&m==='giris')dalga((performance.now()-t1)/1000);return}
   const once=mod;mod=m;if(m==='giris'){if(once||!a.isConnected){if(!a.isConnected){a=kalip.cloneNode(true);app().before(a)}t1=1;gec();son()}}
   else{app().classList.remove('saydam');if(once){a.remove();bitti=true;sifirla()}}},
  goster(m,t){elle=true;mod=m;if(t<BIR){logo(t);return}logo(9);gec();if(m==='ak'&&t>=BIR+IKI)son();else dalga(t-BIR)}, // tek kare gösterir (deneme için)
  sure:BIR+IKI}})();
