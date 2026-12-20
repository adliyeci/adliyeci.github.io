// Sesli arama: mikrofonu 20 ms'lik parçalara böler (ar-mik), gelen sesi kısa bir tampondan akıtır (ar-cal).
registerProcessor('ar-mik',class extends AudioWorkletProcessor{
 constructor(){super();this.b=new Float32Array(960);this.n=0}
 process(g){const k=g[0][0];if(k)for(let i=0;i<k.length;i++){this.b[this.n++]=k[i];if(this.n===960){this.port.postMessage(this.b,[this.b.buffer]);this.b=new Float32Array(960);this.n=0}}return true}});
registerProcessor('ar-cal',class extends AudioWorkletProcessor{
 constructor(){super();this.l=[];this.o=0;this.top=0;this.bas=false;this.hedef=12000;this.bos=0;this.port.onmessage=e=>{this.l.push(e.data);this.top+=e.data.length;
  // ses biriktiyse (bağlantı takılıp toparlandıysa) eskiyi atla, gecikme büyümesin
  if(this.top>this.hedef+28800)while(this.top>this.hedef&&this.l.length>1){this.top-=this.l.shift().length-this.o;this.o=0}}}
 process(_,c){const k=c[0][0];if(!this.bas){this.bos++;if(this.top>=this.hedef||(this.top>0&&this.bos>190))this.bas=true;else return true}
  for(let i=0;i<k.length;i++){const p=this.l[0];if(!p){this.bas=false;this.bos=0;break}k[i]=p[this.o++];this.top--;if(this.o===p.length){this.l.shift();this.o=0}}return true}});
