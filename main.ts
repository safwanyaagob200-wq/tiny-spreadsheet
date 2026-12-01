import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const E=x=>({e:x}),iE=v=>v!==null&&typeof v=='object'&&typeof v.e=='string',M=Math,fl=M.floor,N=v=>typeof v=='number',S=v=>typeof v=='string',B=v=>typeof v=='boolean',
eD=E('#DIV/0!'),eV=E('#VALUE!'),eR=E('#REF!'),eM=E('#NAME?'),eA=E('#N/A'),eU=E('#NUM!'),eC=E('#CIRC!'),
TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function parse(s){s=s.trimEnd();const t=[],rf=[];let a=0,i=0;TR.lastIndex=0;
while(a<s.length){TR.lastIndex=a;const m=TR.exec(s);a=TR.lastIndex;const gi=m[1]?0:m[2]?1:m[3]?2:m[4]?3:4;t.push([gi,m[gi+1]]);}
const op=v=>t[i]&&t[i][0]==4&&t[i][1]==v,
bin=(nx,os)=>()=>{let a=nx();while(t[i]&&t[i][0]==4&&os.includes(t[i][1][0]))a=[7,t[i++][1],a,nx()];return a;},
prim=()=>{const x=t[i++];
if(x[0]<2)return[0,x[0]?x[1].slice(1,-1).replaceAll('""','"'):+x[1]];
if(x[0]==2){const[p,q]=x[1].replaceAll('$','').split(':'),A=[p.charCodeAt(0)-64,+p.slice(1)];
if(q===undefined){rf.push(A);return[1,A[0],A[1]];}
const B=[q.charCodeAt(0)-64,+q.slice(1)],R=[M.min(A[0],B[0]),M.min(A[1],B[1]),M.max(A[0],B[0]),M.max(A[1],B[1])];
rf.push(R);return[2,...R];}
if(x[0]==3){const w=x[1].toUpperCase();
if(op('(')){i++;const g=[];if(!op(')')){g.push(cmp());while(op(',')){i++;g.push(cmp());}}i++;return[6,w,g];}
return w=='TRUE'||w=='FALSE'?[0,w=='TRUE']:[3,w];}
const e=cmp();i++;return e;},
un=()=>op('-')||op('+')?[4,t[i++][1],un()]:prim(),
pct=()=>{let a=un();while(op('%')){i++;a=[5,a];}return a;};
let cmp=pct;for(const os of['^','*/','+-','&','<=>'])cmp=bin(cmp,os);
return[cmp(),rf];}
function sheet(text){const at=new Map(),forms=[];
for(const ln of text.split('\n')){if(!ln)continue;
const j=ln.indexOf('\t'),ref=ln.slice(0,j),tx=ln.slice(j+1),c=ref.charCodeAt(0)-64,r=+ref.slice(1),cl={c,r,ref,f:tx[0]=='='};
if(cl.f){const[ast,rf]=parse(tx.slice(1));cl.ast=ast;cl.rf=rf;forms.push(cl);}
else cl.v=tx[0]=="'"?tx.slice(1):tx=='TRUE'?true:tx=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(tx)?+tx:tx;
at.set(r*32+c,cl);}
for(const f of forms){const out=new Set();
for(const x of f.rf){if(x.length<3){const g=at.get(x[1]*32+x[0]);if(g&&g.f)out.add(g);}
else for(const g of forms)if(g.c>=x[0]&&g.c<=x[2]&&g.r>=x[1]&&g.r<=x[3])out.add(g);}
f.dp=[...out];}
const circ=new Set();
for(const f of forms){const sn=new Set(),st=[...f.dp];
while(st.length){const x=st.pop();if(x===f){circ.add(f);break;}if(!sn.has(x)){sn.add(x);for(const y of x.dp)st.push(y);}}}
const fin=x=>isFinite(x)?x:eU,
cv=(c,r)=>{const x=at.get(r*32+c);if(x===undefined)return null;if(!x.f)return x.v;if(circ.has(x))return eC;if(x.v===undefined){const v=ev(x.ast);x.v=v===null?0:v;}return x.v;},
tn=v=>{if(N(v))return v;if(v===null)return 0;if(iE(v))return v;if(B(v))return v?1:0;const m=NR.exec(v);return m?(m[2]=='%'?+m[1]/100:+m[1]):eV;},
tt=v=>S(v)?v:v===null?'':iE(v)?v:B(v)?(v?'TRUE':'FALSE'):String(+v.toPrecision(15)),
tb=v=>{if(B(v))return v;if(iE(v))return v;if(v===null)return false;if(N(v))return v!=0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:eV;},
rk=v=>N(v)?0:S(v)?1:2,
df=o=>N(o)?0:S(o)?'':false,
od=(a,b)=>{if(a===null)a=df(b);if(b===null)b=df(a);
const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;
if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0;}
return a<b?-1:a>b?1:0;},
ro=n=>n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:null,
co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;},
nums=gs=>{const o=[];for(const a of gs){const q=ro(a);if(q){for(const v of co(q)){if(iE(v))return v;if(N(v))o.push(v);}}else{const v=tn(ev(a));if(iE(v))return v;o.push(v);}}return o;},
lk=(v,list,t)=>{let f=-1;for(let k=0;k<list.length;k++){const x=list[k];if(x===null||iE(x)||rk(x)!=rk(v))continue;const o=od(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;},
wi=a=>{const v=tn(ev(a));return iE(v)?v:M.trunc(v);},
cn=(g,a,b)=>g.length>=a&&g.length<=b,
sm=xs=>xs.reduce((a,b)=>a+b,0),
W2=f=>g=>{const x=nums(g);return iE(x)?x:f(x);},
pre=(g,lo,hi)=>{if(!cn(g,lo,hi))return eV;const v=ev(g[0]);if(iE(v))return v;if(v===null)return eA;const q=ro(g[1]);return q?[v,q]:eV;},
sd=(g,l)=>{if(!cn(g,1,2))return eV;const t=tt(ev(g[0]));if(iE(t))return t;const n=g.length==2?wi(g[1]):1;if(iE(n))return n;if(n<0)return eV;return l?t.slice(0,n):n==0?'':t.slice(-n);},
pt=(g,k)=>{if(!cn(g,1,1))return eV;let n=tn(ev(g[0]));if(iE(n))return n;n=fl(n);if(n<61||n>2958465)return eU;const s2=new Date((n-25569)*864e5).toISOString();return[+s2.slice(0,4),+s2.slice(5,7),+s2.slice(8,10)][k];},
F={SUM:W2(x=>fin(sm(x))),AVERAGE:W2(x=>x.length?fin(sm(x)/x.length):eD),MIN:W2(x=>x.length?M.min(...x):0),MAX:W2(x=>x.length?M.max(...x):0),
COUNT:g=>{let n=0;for(const a of g){const q=ro(a);if(q){for(const v of co(q))if(N(v))n++;continue;}const v=ev(a);if(N(v)||B(v)||(S(v)&&!iE(tn(v))))n++;}return n;},
IF:g=>{if(!cn(g,2,3))return eV;const c=tb(ev(g[0]));if(iE(c))return c;return c?ev(g[1]):g.length==3?ev(g[2]):false;},
VLOOKUP:g=>{const z=pre(g,3,4);if(iE(z))return z;const v=z[0],q=z[1],col=wi(g[2]);if(iE(col))return col;const ap=g.length==4?tb(ev(g[3])):true;if(iE(ap))return ap;if(col<1)return eV;if(col>q[2]-q[0]+1)return eR;const k=lk(v,co([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?eA:cv(q[0]+col-1,q[1]+k);},
INDEX:g=>{if(!cn(g,2,3))return eV;const q=ro(g[0]);if(!q)return eV;let rw=wi(g[1]);if(iE(rw))return rw;let cl=1;if(g.length==3){cl=wi(g[2]);if(iE(cl))return cl;}else if(q[1]==q[3]&&q[2]>q[0]){cl=rw;rw=1;}if(rw<1||cl<1)return eV;if(rw>q[3]-q[1]+1||cl>q[2]-q[0]+1)return eR;return cv(q[0]+cl-1,q[1]+rw-1);},
MATCH:g=>{const z=pre(g,2,3);if(iE(z))return z;const v=z[0],q=z[1];let t=1;if(g.length==3){t=wi(g[2]);if(iE(t))return t;t=M.sign(t);}if(q[1]!=q[3]&&q[0]!=q[2])return eA;const k=lk(v,co(q),t);return k<0?eA:k+1;},
CONCAT:g=>{let s='';for(const a of g){const q=ro(a);for(const v of q?co(q):[ev(a)]){const t=tt(v);if(iE(t))return t;s+=t;}}return s;},
LEFT:g=>sd(g,1),RIGHT:g=>sd(g,0),
LEN:g=>{if(!cn(g,1,1))return eV;const t=tt(ev(g[0]));return iE(t)?t:t.length;},
DATE:g=>{if(!cn(g,3,3))return eV;const p=g.map(wi),e2=p.find(iE);if(e2)return e2;if(p[0]<1900||p[0]>9999)return eU;const ms=p[0]*12+p[1]-1,yy=fl(ms/12),sr=Date.UTC(yy,ms-yy*12,1)/864e5+p[2]+25568;return sr<61||sr>2958465?eU:sr;},
YEAR:g=>pt(g,0),MONTH:g=>pt(g,1),DAY:g=>pt(g,2)};
function bn(op,a,b){if(op=='&'){const s=tt(a);if(iE(s))return s;const t=tt(b);return iE(t)?t:s+t;}
if(op=='='||op[0]=='<'||op[0]=='>'){if(iE(a))return a;if(iE(b))return b;const o=od(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=tn(a);if(iE(x))return x;const y=tn(b);if(iE(y))return y;
if(op=='/')return y==0?eD:fin(x/y);
if(op=='^'){if(x==0&&y==0)return eU;if(x==0&&y<0)return eD;const p=M.pow(x,y);return p!=p?eU:fin(p);}
return fin(op=='+'?x+y:op=='-'?x-y:x*y);}
function ev(n){const k=n[0];
if(k==0)return n[1];if(k==1)return cv(n[1],n[2]);if(k==2)return eV;if(k==3)return eM;
if(k==4){const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return iE(x)?x:x==0?0:-x;}
if(k==5){const x=tn(ev(n[1]));return iE(x)?x:x/100;}
if(k==6)return Object.hasOwn(F,n[1])?F[n[1]](n[2]):eM;
return bn(n[1],ev(n[2]),ev(n[3]));}
return forms.map(f=>f.ref+'\t'+fmt(cv(f.c,f.r))+'\n').join('');}
const fmt=v=>iE(v)?v.e:B(v)?(v?'TRUE':'FALSE'):S(v)?JSON.stringify(v):String(v);
for(const id of b('/input')){a('/output/'+id);d('/output/'+id+'/values.txt',sheet(c('/input/'+id+'/workbook.txt','utf8')));}
