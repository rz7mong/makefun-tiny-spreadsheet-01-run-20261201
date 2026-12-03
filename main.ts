import{readFileSync as R,mkdirSync as M,writeFileSync as W,readdirSync as J}from'node:fs';
const E=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],F=Math.floor;
const T=x=>''+ +x.toPrecision(15);
const G=v=>(typeof v)[0];
const K=v=>'nsb'.indexOf(G(v));
const N=v=>{
if(v==null)return 0;
if(G(v)!='s')return G(v)=='n'?v:+v;
let s=v.trim();
if(!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?%?$/i.test(s))throw 1;
let x=parseFloat(s);
return s.endsWith('%')?x/100:x;
};
const A=v=>N(ev(v))|0;
const S=v=>v==null?'':G(v)=='s'?v:G(v)=='b'?v?'TRUE':'FALSE':T(v);
const B=v=>{
if(G(v)=='b')return v;
if(G(v)=='n')return v!=0;
if(v==null)return false;
let x={true:1,false:0}[v.toLowerCase()];
if(x==null)throw 1;
return x==1;
};
const C=(a,b)=>{
a=a??({n:0,s:'',b:false}[G(b)]??null);
b=b??({n:0,s:'',b:false}[G(a)]??null);
if(a==null)return 0;
if(K(a)!=K(b))return K(a)<K(b)?-1:1;
if(G(a)=='s'){a=a.toLowerCase();b=b.toLowerCase();}
return a<b?-1:a>b?1:0;
};
const Y=(y,m,d)=>{y-=m<=2;let o=y%400;return(y-o)/400*146097+o*365+F(o/4)-F(o/100)+F((153*(m+(m>2?-3:9))+2)/5)+d-719469;};
const Z=z=>{z+=693899;let o=z%146097,e=(z-o)/146097,y=F((o-F(o/1460)+F(o/36524)-F(o/146096))/365),p=o-(365*y+F(y/4)-F(y/100)),q=F((5*p+2)/153),m=q+(q<10?3:-9);return[y+e*400+(m<=2),m,p-F((153*q+2)/5)+1];};
const X=/\s*(?:(\d+\.?\d*|\.\d+)|"((?:""|[^"])*)"|(\$?[A-Z]\$?\d+)|([A-Za-z]\w*)|([<>=]+|[+&*\/^%(),:-]))/y;
let t=[],p=0,dep=[];
function tk(f){t=[];p=0;let m;while(m=X.exec(f)){let k=1;while(m[k]==null)k++;t.push([k-1,k==1?+m[k]:k==2?m[k].replace(/""/g,'"'):m[k]]);}}
const L=['<=><>=','&','+-','*/','^'];
const nx=o=>p<t.length&&t[p][0]==4&&t[p][1]==o;
function lv(k){let f=k<4?()=>lv(k+1):pc,e=f();while(p<t.length&&L[k].includes(t[p][1])){let o=t[p++][1];e=[7,o,e,f()];}return e;}
function pc(){let e=nx('-')?(p++,[5,'-',pc()]):nx('+')?(p++,pc()):pr();while(nx('%'))p++,e=[5,'%',e];return e;}
function rf(s){s=s.replace(/\$/g,'');return[+s.slice(1)-1,s.charCodeAt()-65];}
function cl(n){let o=[];for(let r=n[1],c;r<=n[3];r++)for(c=n[2];c<=n[4];c++)o.push(r*26+c);return o;}
function pr(){
let m=t[p++];
if(m[0]<2)return m;
if(m[0]==2){let a=rf(m[1]),nd=[3,...a,...a];if(nx(':')){p++;nd=[3,...a,...rf(t[p++][1])];}dep.push(...cl(nd));return nd;}
if(m[0]==3){
let w=m[1].toUpperCase();
if(w=='TRUE'||w=='FALSE')return[2,w=='TRUE'];
if(nx('(')){p++;let a=[];do{a.push(lv(0));}while(nx(',')&&(p++,1));p+=p<t.length;return[6,w,a];}
return[4,w];
}
let e=lv(0);p+=p<t.length;return e;
}
let cv=[],cd=[],cm=[],cc=new Uint8Array(26000),st=new Uint8Array(26000),stk=[],fo=[];
function val(i){
if(i in cm)return cm[i];
if(cc[i])throw 6;
let v=cv[i];
if(cd[i])v=ev(v);else v??=null;
cm[i]=v;
return v;
}
function ev(n){
let k=n[0];
if(k<3)return n[1];
if(k==3){if(n[1]==n[3]&&n[2]==n[4])return val(n[1]*26+n[2]);throw 1;}
if(k==4)throw 3;
if(k==5){let v=N(ev(n[2]));return n[1]=='-'?-v:v/100;}
return k==6?fn(n[1],n[2]):bi(n[1],ev(n[2]),ev(n[3]));
}
function bi(o,l,r){
if(o=='&')return S(l)+S(r);
if(L[0].includes(o)){let c=C(l,r);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
let a=N(l),b=N(r),v;
if(o=='+')v=a+b;else if(o=='-')v=a-b;else if(o=='*')v=a*b;else if(o=='/'){if(!b)throw 0;v=a/b;}else{if(!a&&!b)throw 5;if(!a&&b<0)throw 0;v=a**b;if(v!=v)throw 5;}
if(!isFinite(v))throw 5;
return v;
}
function lk(v,u,t){
let l=-1;
for(let k=0;k<u.length;k++){
let c;
try{c=val(u[k]);}catch{c=null;}
if(c==null||K(c)!=K(v))continue;
let d=C(c,v);
if(!t){if(!d)return k;}else{if(t*d>0)break;l=k;}
}
return l;
}
function fn(f,a){
switch(f){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{
let s=[];
for(const g of a)if(g[0]==3)for(const j of cl(g)){let v=val(j);if(v===+v)s.push(v);}else s.push(N(ev(g)));
if(f=='MIN'||f=='MAX')return s.length?Math[f=='MIN'?'min':'max'](...s):0;
let t=0;for(const x of s){t+=x;if(!isFinite(t))throw 5;}
if(f=='SUM')return t;
if(!s.length)throw 0;
return t/s.length;
}
case 'COUNT':{
let c=0;
for(const g of a)if(g[0]==3)for(const j of cl(g)){try{let v=val(j);if(v===+v)c++;}catch{}}else try{let v=ev(g);if(v!=null)N(v),c++;}catch{}
return c;
}
case 'IF':return B(ev(a[0]))?ev(a[1]):ev(a[2]||[2,false]);
case 'VLOOKUP':{
let v=ev(a[0]);
if(v==null)throw 4;
if(a[1][0]!=3)throw 1;
let col=A(a[2]),ap=a[3]?B(ev(a[3])):true;
if(col<1)throw 1;
if(col>a[1][4]-a[1][2]+1)throw 2;
let p=lk(v,cl([3,a[1][1],a[1][2],a[1][3],a[1][2]]),ap?1:0);
if(p<0)throw 4;
return val((a[1][1]+p)*26+a[1][2]+col-1);
}
case 'INDEX':{
if(a[0][0]!=3)throw 1;
let r1=a[0][1],c1=a[0][2],h=a[0][3]-r1+1,w=a[0][4]-c1+1,row,col;
if(a.length<3){let x=A(a[1]);row=1;col=x;if(h!=1||w<=1){row=x;col=1;}}
else{row=A(a[1]);col=A(a[2]);}
if(row<1||col<1)throw 1;
if(row>h||col>w)throw 2;
return val((r1+row-1)*26+c1+col-1);
}
case 'MATCH':{
let v=ev(a[0]);
if(v==null)throw 4;
if(a[1][0]!=3)throw 1;
let t=a[2]?A(a[2]):1;
if(a[1][3]-a[1][1]>0&&a[1][4]-a[1][2]>0)throw 4;
let p=lk(v,cl(a[1]),t);
if(p<0)throw 4;
return p+1;
}
case 'CONCAT':{
let s='';
for(const g of a)if(g[0]==3)for(const j of cl(g))s+=S(val(j));else s+=S(ev(g));
return s;
}
case 'LEFT':case 'RIGHT':{
let t=S(ev(a[0])),n=a[1]?A(a[1]):1;
if(n<0)throw 1;
return f=='LEFT'?t.slice(0,n):n?t.slice(-n):'';
}
case 'LEN':return S(ev(a[0])).length;
case 'DATE':{
let y=A(a[0]),m=A(a[1]),d=A(a[2]);
if(y<1900||y>9999)throw 5;
y+=F((m-1)/12);m=((m-1)%12+12)%12+1;
let s=Y(y,m,d)+25569;
if(s<61||s>2958465)throw 5;
return s;
}
case 'YEAR':case 'MONTH':case 'DAY':{
let s=F(N(ev(a[0])));
if(s<61||s>2958465)throw 5;
let z=Z(s);
return f=='YEAR'?z[0]:f=='MONTH'?z[1]:z[2];
}
default:throw 3;
}
}
function vs(i){
st[i]=1;stk.push(i);
for(const j of cd[i])if(cd[j]){if(st[j]==1){stk.slice(stk.indexOf(j)).forEach(x=>cc[x]=1);}else if(!st[j])vs(j);}
stk.pop();st[i]=2;
}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const wr=(id,out)=>{M(O+'/'+id,{recursive:!0});W(O+'/'+id+'/values.txt',out.join('\n')+(out[0]?'\n':''));};
function run(id){
cv=[];cd=[];cm=[];cc.fill(0),st.fill(0);stk=[];fo=[];
let txt=R(I+'/'+id+'/workbook.txt')+'';
for(const ln of txt.split('\n')){
if(!ln)continue;
let[ref,ct]=ln.split('\t'),[r,c]=rf(ref),i=r*26+c;
if(ct[0]=='='){dep=[];tk(ct.slice(1));cv[i]=lv(0);cd[i]=dep;fo.push([i,ref]);}
else{cv[i]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+\.?\d*$/.test(ct)?+ct:ct;}
}
for(const x of fo)if(!st[x[0]])vs(x[0]);
let out=[];
for(const x of fo){
let i=x[0],s;
try{let v=val(i);s=v==null?'0':G(v)=='s'?JSON.stringify(v):G(v)=='b'?v?'TRUE':'FALSE':T(v);}catch(e){s=E[e];}
out.push(x[1]+'\t'+s);
}
wr(id,out);
}
for(const id of J(I).sort()){
try{run(id);}catch{
let out=[];
for(const ln of(R(I+'/'+id+'/workbook.txt')+'').split('\n')){let[r,c]=ln.split('\t');if(c?.[0]=='=')out.push(r+'\t0');}
wr(id,out);
}
}
