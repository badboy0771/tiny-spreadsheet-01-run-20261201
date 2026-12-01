import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E=c=>({e:c}),K=v=>v?.e!==undefined,fl=Math.floor,Y=s=>[s.charCodeAt(0)-64,+s.slice(1)],V='#VALUE!',A='#N/A',U='#NUM!',M='#NAME?';
const G=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){let t=[],m,i=0;for(G.lastIndex=0;G.lastIndex<s.length;){if(/^\s*$/.test(s.slice(G.lastIndex)))break;m=G.exec(s);t.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]])}const o=v=>t[i]&&t[i][0]==4&&t[i][1]==v,b=(n,a)=>()=>{let x=n();while(t[i]&&t[i][0]==4&&a.includes(t[i][1]))x=['b',t[i++][1],x,n()];return x},q=()=>{let x=t[i++];if(x[0]<2)return['l',x[1]];if(x[0]==2){let[a,c]=x[1].split(':'),u=Y(a),w=c?Y(c):u;return c?['g',Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1])]:['r',u[0],u[1]]}if(x[0]==3){if(o('(')){i++;let a=[];if(!o(')')){a.push(z());while(o(','))i++,a.push(z())}i++;return['f',x[1],a]}return x[1]=='TRUE'?['l',!0]:x[1]=='FALSE'?['l',!1]:['w',x[1]]}let e=z();i++;return e},u=()=>o('-')||o('+')?['n',t[i++][1],u()]:q(),p=()=>{let x=u();while(o('%'))i++,x=['p',x];return x},z=b(b(b(b(b(p,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return z()}

const d=(y,m,a)=>{y-=m<=2;let e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+a-1-719468},v=z=>{z+=719468;let e=fl(z/146097),o=z-e*146097,n=fl((o-fl(o/1460)+fl(o/36524)-fl(o/146096))/365),t=o-(365*n+fl(n/4)-fl(n/100)),p=fl((5*t+2)/153),m=p+(p<10?3:-9);return[n+e*400+(m<=2),m,t-fl((153*p+2)/5)+1]},H=-25569;

function W(s){let c=new Map,ol=[],m,x;
for(let l of s.split('\n')){if(!l)continue;let t=l.indexOf('\t'),g=l.slice(t+1),[a,b]=Y(l.slice(0,t)),x=[a,b];if(g[0]=='='){x[2]=P(g.slice(1));ol.push(l.slice(0,t))}else x[3]=g[0]=="'"?g.slice(1):g=='TRUE'?!0:g=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(g)?+g:g;c.set(b*32+a,x)}
let fm=[...c.values()].filter(x=>x[2]!==undefined);
const wk=(n,s)=>{let k=n[0];if(k=='r'){let g=c.get(n[2]*32+n[1]);if(g&&g[2]!==undefined)s.add(g)}else if(k=='g'){for(let g of fm)if(g[0]>=n[1]&&g[0]<=n[3]&&g[1]>=n[2]&&g[1]<=n[4])s.add(g)}else if(k=='b'){wk(n[2],s);wk(n[3],s)}else if(k=='n')wk(n[2],s);else if(k=='p')wk(n[1],s);else if(k=='f')for(let a of n[2])wk(a,s)};
let dp=new Map;for(let f of fm){let s=new Set;wk(f[2],s);dp.set(f,[...s])}
let ci=new Set;for(let f of fm){let q=[...dp.get(f)],S=[f],w;while(q.length){w=q.pop();if(w===f){ci.add(f);break}if(S.includes(w))continue;S.push(w);for(let u of dp.get(w))q.push(u)}}
const fi=x=>isFinite(x)?x:E(U);
const gt=(a,b)=>{let x=c.get(b*32+a);if(!x)return null;if(x[2]===undefined)return x[3];if(ci.has(x))return E('#CIRC!');if(x[3]===undefined){x[3]=X(x[2]);x[3]===null&&(x[3]=0)}return x[3]};

const NRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const j=v=>typeof v=='number',h=v=>typeof v=='string',e=v=>typeof v=='boolean';
const N=v=>j(v)?v:v==null?0:K(v)?v:e(v)?+v:(m=NRE.exec(v))?+m[1]/(m[2]?100:1):E(V);
const S=v=>h(v)?v:v==null?'':K(v)?v:e(v)?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const B=v=>e(v)?v:K(v)?v:v==null?!1:j(v)?v!==0:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:E(V);
const rk=v=>j(v)?0:h(v)?1:2;
const od=(a,b)=>{if(a==null||b==null){if(a==null&&b==null)return 0;if(a==null)a=j(b)?0:h(b)?'':!1;else b=j(a)?0:h(a)?'':!1}let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a<b?-1:a>b?1:0};
const rc=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const al=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let a=q[0];a<=q[2];a++)o.push(gt(a,r));return o};
const nm=a=>{let o=[];for(let x of a){let q=rc(x);if(q)for(let v of al(q)){if(K(v))return v;if(j(v))o.push(v)}else{let v=N(X(x));if(K(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let y=0;y<l.length;y++){let x=l[y];if(x==null||K(x)||rk(x)!=rk(v))continue;let o=od(x,v);if(!t){if(!o)return y}else if(t>0?o<=0:o>=0)f=y;else break}return f};
const wh=v=>K(v)?v:Math.trunc(v);
const cc=(a,l,h)=>a.length>=l&&a.length<=h;
const F={SUM:a=>{let x=nm(a);return K(x)?x:fi(x.reduce((s,v)=>s+v,0))},AVERAGE:a=>{let x=nm(a);return K(x)?x:x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):E('#DIV/0!')},MIN:a=>{let x=nm(a);return K(x)?x:x.length?Math.min(...x):0},MAX:a=>{let x=nm(a);return K(x)?x:x.length?Math.max(...x):0},COUNT:a=>{let m=0;for(let x of a){let q=rc(x);if(q){for(let v of al(q))if(j(v))m++}else{let v=X(x);if(j(v))m++;else if(e(v)||h(v)&&!K(N(v)))m++}}return m},
IF:a=>{if(!cc(a,2,3))return E(V);let c=B(X(a[0]));if(K(c))return c;return c?X(a[1]):a.length>2?X(a[2]):!1},VLOOKUP:a=>{if(!cc(a,3,4))return E(V);let v=X(a[0]);if(K(v))return v;if(v==null)return E(A);let q=rc(a[1]);if(!q)return E(V);let c=wh(N(X(a[2])));if(K(c))return c;let p=a.length>3?B(X(a[3])):!0;if(K(p))return p;if(c<1)return E(V);if(c>q[2]-q[0]+1)return E('#REF!');let k=lk(v,al([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E(A):gt(q[0]+c-1,q[1]+k)},INDEX:a=>{if(!cc(a,2,3))return E(V);let q=rc(a[0]);if(!q)return E(V);let r=wh(N(X(a[1])));if(K(r))return r;let c=1;if(a.length>2){c=wh(N(X(a[2])));if(K(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return gt(q[0]+c-1,q[1]+r-1)},MATCH:a=>{if(!cc(a,2,3))return E(V);let v=X(a[0]);if(K(v))return v;if(v==null)return E(A);let q=rc(a[1]);if(!q)return E(V);let t=1;if(a.length>2){t=wh(N(X(a[2])));if(K(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E(A);let k=lk(v,al(q),t);return k<0?E(A):k+1},CONCAT:a=>{let s='';for(let x of a){let q=rc(x);for(let v of q?al(q):[X(x)]){let t=S(v);if(K(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{if(!cc(a,1,1))return E(V);let t=S(X(a[0]));return K(t)?t:t.length},DATE:a=>{if(!cc(a,3,3))return E(V);let p=a.map(x=>wh(N(X(x))));for(let v of p)if(K(v))return v;if(p[0]<1900||p[0]>9999)return E(U);let mo=p[0]*12+p[1]-1,yy=fl(mo/12),s=d(yy,mo-yy*12+1,1)+p[2]-1-H;return s<61||s>2958465?E(U):s},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const sd=(a,l)=>{if(!cc(a,1,2))return E(V);let t=S(X(a[0]));if(K(t))return t;let n=a.length>1?wh(N(X(a[1]))):1;if(K(n))return n;if(n<0)return E(V);return l?t.slice(0,n):n?t.slice(-n):''};
const pt=(a,k)=>{if(!cc(a,1,1))return E(V);let n=N(X(a[0]));if(K(n))return n;n=fl(n);return n<61||n>2958465?E(U):v(n+H)[k]};
function X(n){let k=n[0];if(k=='l')return n[1];if(k=='r')return gt(n[1],n[2]);if(k=='g')return E(V);if(k=='w')return E(M);if(k=='n'){let v=X(n[2]);return n[1]=='+'?v:(x=N(v),K(x)?x:x?-x:0)}if(k=='p'){let x=N(X(n[1]));return K(x)?x:x/100}if(k=='f'){let f=F[n[1]];return f?f(n[2]):E(M)}return bn(n[1],X(n[2]),X(n[3]))}
function bn(o,a,c){if(o=='&'){let s=S(a);if(K(s))return s;let t=S(c);return K(t)?t:s+t}if('<=>'.includes(o[0])){if(K(a))return a;if(K(c))return c;let x=od(a,c);return x==0?o[0]=='='||o[1]=='=':x<0?o[0]=='<':o[0]=='>'||o[1]=='>'}let x=N(a);if(K(x))return x;let t=N(c);if(K(t))return t;if(o=='+')return fi(x+t);if(o=='-')return fi(x-t);if(o=='*')return fi(x*t);if(o=='/')return t==0?E('#DIV/0!'):fi(x/t);if(x==0&&t==0)return E(U);if(x==0&&t<0)return E('#DIV/0!');let p=x**t;return p!=p?E(U):fi(p)}
const fo=v=>K(v)?v.e:e(v)?(v?'TRUE':'FALSE'):h(v)?JSON.stringify(v):v==null?'0':''+(v||0);
return ol.map(t=>{let[a,b]=Y(t);return t+'\t'+fo(gt(a,b))+'\n'}).join('')}
for(let i of readdirSync(I).sort()){mkdirSync(O+'/'+i,{recursive:!0});writeFileSync(O+'/'+i+'/values.txt',W(readFileSync(I+'/'+i+'/workbook.txt','utf8')))}
