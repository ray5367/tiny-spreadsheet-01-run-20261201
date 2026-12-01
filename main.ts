import{mkdirSync as k,readdirSync as d,readFileSync as g,writeFileSync as w}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const v0={e:'#VALUE!'},d0={e:'#DIV/0!'},r0={e:'#REF!'},n0={e:'#NAME?'},a0={e:'#N/A'},u0={e:'#NUM!'},c0={e:'#CIRC!'},fl=Math.floor,fin=x=>isFinite(x)?x:u0;
const ie=v=>v?.e,qn=v=>typeof v=='number',qs=v=>typeof v=='string',qb=v=>typeof v=='boolean';
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function pa(s){const t=[];let m;RX.lastIndex=0;while(RX.lastIndex<s.length&&(m=RX.exec(s)))t.push(m);let i=0;const o=v=>t[i]&&t[i][5]===v,b=(n,x)=>()=>{let a=n();for(;t[i]&&t[i][5]&&x.includes(t[i][5]);)a=[7,t[i++][5],a,n()];return a;},pr=()=>{const u=t[i++];if(u[1])return[0,+u[1]];if(u[2])return[0,u[2].slice(1,-1).replaceAll('""','"')];if(u[3]){const[a,c]=u[3].replaceAll('$','').split(':').map(q=>[q.charCodeAt(0)-64,+q.slice(1)]);return c?[2,Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]:[1,a[0],a[1]];}if(u[4]){const w=u[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')')){a.push(cm());while(o(',')){i++;a.push(cm());}}i++;return[4,w,a];}return w==='TRUE'||w==='FALSE'?[0,w==='TRUE']:[3,w];}const e=cm();return i++,e;},un=()=>o('-')||o('+')?[5,t[i++][5],un()]:pr(),pc=()=>{let a=un();for(;o('%');i++)a=[6,a];return a;},pw=b(pc,['^']),pd=b(pw,['*','/']),sm=b(pd,['+','-']),ct=b(sm,['&']),cm=b(ct,['=','<>','<','>','<=','>=']);return cm();}
const dy=(y,m,d)=>{y-=m<=2?1:0;const e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468;};
const EP=dy(1899,12,30);
const cv=z=>{let y=1900,m=1;for(;dy(y+1,1,1)<=z;y++);for(;m<12&&dy(y,m+1,1)<=z;m++);return[y,m,z-dy(y,m,1)+1];};
function rn(x){const cs=new Map(),od=[];for(const ln of x.split('\n')){if(!ln)continue;const t=ln.indexOf('\t'),f=ln.slice(0,t),s=ln.slice(t+1),c=f.charCodeAt(0)-64,r=+f.slice(1),z={c,r,f:s[0]==='='};if(z.f){z.a=pa(s.slice(1));od.push(f);}else z.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cs.set(r*32+c,z);}
const fs=[...cs.values()].filter(z=>z.f),dp=new Map();
const wk=(n,o)=>{const k=n[0];if(k===1){const g=n[2]*32+n[1];if(cs.get(g)?.f)o.add(g);}else if(k===2){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const g=r*32+c;if(cs.get(g)?.f)o.add(g);}}else if(k===7){wk(n[2],o);wk(n[3],o);}else if(k===5)wk(n[2],o);else if(k===6)wk(n[1],o);else if(k===4)for(const a of n[2])wk(a,o);};
for(const f of fs){const o=new Set();wk(f.a,o);dp.set(f.r*32+f.c,o);}
const cc=new Set();
for(const f of fs){const k=f.r*32+f.c,sn=new Set([k]),st=[...dp.get(k)];let h=false;while(st.length){const w=st.pop();if(w===k){h=true;break;}if(!sn.has(w)){sn.add(w);st.push(...dp.get(w));}}if(h)cc.add(k);}
const V=(c,r)=>{const x=cs.get(r*32+c);if(!x)return null;if(x.f){if(cc.has(r*32+c))return c0;if(x.v===undefined)x.v=e(x.a)??0;}return x.v;};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(qn(v))return v;if(v===null)return 0;if(ie(v))return v;if(qb(v))return v?1:0;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:v0;};
const T=v=>qs(v)?v:v===null?'':ie(v)?v:qb(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>{if(qb(v))return v;if(ie(v))return v;if(v===null)return false;if(qn(v))return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:v0;};
const K=v=>qn(v)?0:qs(v)?1:2;
const zb=(a,b)=>a===null?(qn(b)?0:qs(b)?'':false):a;
const C=(a,b)=>{a=zb(a,b);b=zb(b,a);const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const G=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const A=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
const U=a=>{const o=[];for(const n of a){const q=G(n);if(q){for(const v of A(q)){if(ie(v))return v;if(qn(v))o.push(v);}}else{const v=N(e(n));if(ie(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||ie(x)||ie(v)||K(x)!==K(v))continue;const o=C(x,v);if(!t){if(!o)return k;}else if(o*t<=0)f=k;else break;}return f;};
const W=v=>ie(v)?v:Math.trunc(v),H=a=>W(N(e(a))),cn=(a,x,y)=>a.length>=x&&a.length<=y;
function sd(a,l){if(!cn(a,1,2))return v0;const t=T(e(a[0]));if(ie(t))return t;const n=a.length===2?H(a[1]):1;if(ie(n))return n;if(n<0)return v0;return l?t.slice(0,n):n===0?'':t.slice(-n);}
function pt(a,k){if(!cn(a,1,1))return v0;let n=N(e(a[0]));if(ie(n))return n;if((n=fl(n))<61||n>2958465)return u0;return cv(n+EP)[k];}
const Y=x=>{let s=0;for(const v of x)s+=v;return s;};
const F={
SUM:a=>{const x=U(a);return ie(x)?x:fin(Y(x));},
AVERAGE:a=>{const x=U(a);return ie(x)?x:x.length?fin(Y(x)/x.length):d0;},
MIN:a=>{const x=U(a);return ie(x)?x:x.reduce((m,v)=>v<m?v:m,x[0]??0);},
MAX:a=>{const x=U(a);return ie(x)?x:x.reduce((m,v)=>v>m?v:m,x[0]??0);},
COUNT:a=>{let n=0;for(const x of a){const q=G(x);if(q){for(const v of A(q))if(qn(v))n++;continue;}const v=e(x);if(qn(v))n++;else if(qb(v)||(qs(v)&&!ie(N(v))))n++;}return n;},
IF:a=>{if(!cn(a,2,3))return v0;const c=B(e(a[0]));if(ie(c))return c;return c?e(a[1]):a.length===3?e(a[2]):false;},
VLOOKUP:a=>{if(!cn(a,3,4))return v0;const v=e(a[0]);if(ie(v))return v;if(v===null)return a0;const q=G(a[1]);if(!q)return v0;const col=H(a[2]);if(ie(col))return col;const ap=a.length===4?B(e(a[3])):true;if(ie(ap))return ap;if(col<1)return v0;if(col>q[3]-q[1]+1)return r0;const k=lk(v,A([2,q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return a0;return V(q[1]+col-1,q[2]+k);},
INDEX:a=>{if(!cn(a,2,3))return v0;const q=G(a[0]);if(!q)return v0;let r=H(a[1]);if(ie(r))return r;let c=1;if(a.length===3){c=H(a[2]);if(ie(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return v0;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return r0;return V(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(!cn(a,2,3))return v0;const v=e(a[0]);if(ie(v))return v;if(v===null)return a0;const q=G(a[1]);if(!q)return v0;let t=a.length===3?H(a[2]):1;if(ie(t))return t;t=Math.sign(t);if(q[2]!==q[4]&&q[1]!==q[3])return a0;const k=lk(v,A(q),t);return k<0?a0:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=G(x);const vs=q?A(q):[e(x)];for(const v of vs){const t=T(v);if(ie(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!cn(a,1,1))return v0;const t=T(e(a[0]));return ie(t)?t:t.length;},
DATE:a=>{if(!cn(a,3,3))return v0;const p=[];for(const x of a){const v=H(x);if(ie(v))return v;p.push(v);}const[y,m,d]=p;if(y<1900||y>9999)return u0;const mo=y*12+m-1,yy=fl(mo/12),s=dy(yy,mo-yy*12+1,1)+d-1-EP;return s<61||s>2958465?u0:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(op,a,b){if(op==='&'){const s=T(a);if(ie(s))return s;const t=T(b);return ie(t)?t:s+t;}if(op==='='||op==='<>'||op==='<'||op==='>'||op==='<='||op==='>='){if(ie(a))return a;if(ie(b))return b;const o=C(a,b);return o===0?op==='='||op[1]==='=':o<0?op[0]==='<':op[0]==='>'||op[1]==='>';}const x=N(a);if(ie(x))return x;const y=N(b);if(ie(y))return y;if(op==='+')return fin(x+y);if(op==='-')return fin(x-y);if(op==='*')return fin(x*y);if(op==='/')return y===0?d0:fin(x/y);if(x===0&&y===0)return u0;if(x===0&&y<0)return d0;const p=x**y;return p!==p?u0:fin(p);}
function e(n){switch(n[0]){case 0:return n[1];case 1:return V(n[1],n[2]);case 2:return v0;case 3:return n0;case 5:{const v=e(n[2]);if(n[1]==='+')return v;const x=N(v);return ie(x)?x:-x||0;}case 6:{const x=N(e(n[1]));return ie(x)?x:x/100;}case 4:{const f=F[n[1]];return f?f(n[2]):n0;}case 7:return bn(n[1],e(n[2]),e(n[3]));}}
const fm=v=>ie(v)?v.e:qb(v)?v?'TRUE':'FALSE':qs(v)?JSON.stringify(v):v+'';
return od.map(f=>f+'\t'+fm(V(f.charCodeAt(0)-64,+f.slice(1)))+'\n').join('');}
for(const i of d(I).sort()){const o=O+'/'+i;k(o,{recursive:true});w(o+'/values.txt',rn(g(I+'/'+i+'/workbook.txt','utf8')));}
