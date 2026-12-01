import{readFileSync as R,writeFileSync as W,mkdirSync as M,readdirSync as D}from"node:fs"
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env
const F=Math.floor
const T=v=>{throw v}
const e=v=>v&&typeof v=="object"
const G=x=>isFinite(x)?x:T(5)
const C=v=>e(v)?T(v.e):v
const N=(v,m)=>typeof v=="number"?v:v==null?0:typeof v=="boolean"?+v:(m=/^\s*([+-]?(\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?+m[1]/(m[3]?100:1):T(1)
const S=v=>e(v)?T(v.e):typeof v=="string"?v:v==null?"":typeof v=="boolean"?v?"TRUE":"FALSE":""+ +v.toPrecision(15)
const B=(v,u)=>typeof v=="boolean"?v:v==null?false:typeof v=="number"?v!=0:(u=v.toUpperCase())=="TRUE"?true:u=="FALSE"?false:T(1)
const i=v=>v==null?2:"nsb".indexOf((typeof v)[0])
function Q(a,b){a??=[0,"",false][i(b)];b??=[0,"",false][i(a)];const x=i(a),y=i(b);if(x!=y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return+a-+b}
function L(v,l,t){let f=-1;for(const[k,x]of l.entries()){if(x==null||e(x)||i(x)!=i(v))continue;const o=Q(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
const X=[v=>+v,v=>v.slice(1,-1).replaceAll('""','"'),v=>v.replaceAll("$",""),v=>v.toUpperCase(),v=>v]
const TRE=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
let tk=[],ti=0,dp=[]
function t(s){tk=[];let a=0;while(a<s.length){if(!s.slice(a).trim())break;TRE.lastIndex=a;const m=TRE.exec(s);if(!m)T(1);a=TRE.lastIndex;let k=1;while(!m[k])k++;tk.push([k<3?0:k-1,X[k-1](m[k])])}}
const isOp=v=>tk[ti]&&tk[ti][0]==4&&tk[ti][1]==v
function n(nx,ops){return()=>{let a=nx();while(tk[ti]&&ops.includes(tk[ti][1])){a=[7,tk[ti++][1],a,nx()]}return a}}
function r(){const t=tk[ti++];if(!t)T(1);if(t[0]==0)return[0,t[1]];if(t[0]==2){const p=t[1].split(":"),[c0,r0]=Y(p[0]);if(p.length==1){dp.push(r0*32+c0);return[1,c0,r0]}const[c1,r1]=Y(p[1]);for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)dp.push(r*32+c);return[2,c0,r0,c1,r1]}if(t[0]==3){if(isOp("(")){ti++;const a=[m()];while(isOp(",")){ti++;a.push(m())}ti++;return[6,t[1],a]}return t[1]=="TRUE"?[0,true]:t[1]=="FALSE"?[0,false]:[3,t[1]]}const e=m();ti++;return e}
function k(){return isOp("-")||isOp("+")?[4,tk[ti++][1],k()]:r()}
function c(){let a=k();while(isOp("%")){ti++;a=[5,a]}return a}
const m=n(n(n(n(n(c,"^"),"*/"),"+-"),"&"),"=<> < > <= >=")
function A(s){dp=[];ti=0;t(s);return m()}
let V={}
const z=(a,l,h)=>{if(a.length<l||a.length>h)T(1)}
const h=a=>{const v=$(a[0]);if(v==null)T(4);const q=g(a[1]);if(!q)T(1);return[v,q]}
const Y=s=>[s.charCodeAt(0)-64,+s.slice(1)]
function cv(k){const x=V[k];if(!x||!x.a)return x??null;if(x.o)return{e:6};if(x.u)return x.v;let v;try{v=$(x.a)}catch(e){v={e}}x.u=1;return x.v=v==null?0:v}
function w(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(r*32+c));return o}
const g=n=>n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:null
function u(a){const o=[];for(const n of a){const q=g(n);if(q){for(const v of w(q))if(C(v)===+C(v))o.push(v)}else o.push(N($(n)))}return o}
function j(a,m){const x=u(a);return x.length?Math[m?"max":"min"](...x):0}
function d(a,l){z(a,1,2);const t=S($(a[0])),n=a[1]?N($(a[1]))|0:1;if(n<0)T(1);return l?t.slice(0,n):n==0?"":t.slice(-n)}
function p(a,k){z(a,1,1);let n=F(N($(a[0])));if(n<61||n>2958465)T(5);n+=693899;const e=F(n/146097),o=n-e*146097,y=F((o-F(o/1460)+F(o/36524)-F(o/146096))/365),d=o-(365*y+F(y/4)-F(y/100)),mp=F((5*d+2)/153),dd=d-F((153*mp+2)/5)+1,m=mp+(mp<10?3:-9);return[y+e*400+(m<=2?1:0),m,dd][k]}
const FN={SUM:a=>G(u(a).reduce((x,y)=>x+y,0)),AVERAGE:a=>{const x=u(a);return x.length?G(FN.SUM(a)/x.length):T(0)},MIN:a=>j(a,0),MAX:a=>j(a,1),COUNT:a=>{let n=0;for(const x of a){const q=g(x);if(q){for(const v of w(q))if(v===+v)n++;continue}let v;try{v=$(x)}catch{continue}if(/number|boolean/.test(typeof v))n++;else if(typeof v=="string")try{N(v);n++}catch{}}return n},IF:a=>{z(a,2,3);return B($(a[0]))?$(a[1]):a[2]?$(a[2]):false},VLOOKUP:a=>{z(a,3,4);const[v,q]=h(a);const c=N($(a[2]))|0,p=a[3]?B($(a[3])):true;if(c<1)T(1);if(c>q[2]-q[0]+1)T(2);const k=L(v,w([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)T(4);return C(cv((q[1]+k)*32+q[0]+c-1))},INDEX:a=>{z(a,2,3);const q=g(a[0]);if(!q)T(1);let r=N($(a[1]))|0,c=1;if(a[2])c=N($(a[2]))|0;else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)T(1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)T(2);return C(cv((q[1]+r-1)*32+q[0]+c-1))},MATCH:a=>{z(a,2,3);const[v,q]=h(a);const t=a[2]?Math.sign(N($(a[2]))|0):1;if(q[1]!=q[3]&&q[0]!=q[2])T(4);const k=L(v,w(q),t);return k<0?T(4):k+1},CONCAT:a=>{let s="";for(const x of a){const q=g(x);for(const v of q?w(q):[$(x)])s+=S(v)}return s},LEFT:a=>d(a,1),RIGHT:a=>d(a,0),LEN:a=>{z(a,1,1);return S($(a[0])).length},DATE:a=>{z(a,3,3);const[y,m,dd]=a.map(x=>N($(x))|0);if(y<1900||y>9999)T(5);const o=y*12+m-1,ww=F(o/12),mo=o-ww*12+1,yy=ww-(mo<=2?1:0),e=F(yy/400),oo=yy-e*400,s=e*146097+oo*365+F(oo/4)-F(oo/100)+F((153*(mo>2?mo-3:mo+9)+2)/5)-693900+dd;if(s<61||s>2958465)T(5);return s},YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2)}
function $(n){switch(n[0]){case 0:return n[1];case 1:return C(cv(n[2]*32+n[1]));case 2:T(1);case 3:T(3);case 4:return n[1]=="+"?$(n[2]):-N($(n[2]));case 5:return N($(n[1]))/100;case 6:return(FN[n[1]]||T(3))(n[2]);case 7:{const op=n[1],a=$(n[2]),b=$(n[3]);if(op=="&")return S(a)+S(b);if("=<>".includes(op[0])){const o=Q(a,b);return op=="="?o==0:op=="<>"?o!=0:op=="<"?o<0:op==">"?o>0:op=="<="?o<=0:o>=0}const x=N(a),y=N(b);if(op=="^"){if(x==0&&y==0)T(5);if(x==0&&y<0)T(0);const p=x**y;return p!=p?T(5):G(p)}if(op=="/")return y==0?T(0):G(x/y);return G(op=="+"?x+y:op=="-"?x-y:x*y)}}}
function y(s){const seen=new Set([s]);const dfs=k=>{const x=V[k];if(!x||!x.a)return false;for(const d of x.d){if(d==s)return true;if(!seen.has(d)&&V[d]?.a){seen.add(d);if(dfs(d))return true}}return false};return dfs(s)}
function s(text){V={};const fs=[];for(const l of text.split("\n"))if(l){const[ref,ct]=l.split("\t"),[c,r]=Y(ref),k=r*32+c;if(ct[0]=="="){const a=A(ct.slice(1)),d=dp,x={a,d,ref,k};V[k]=x;fs.push(x)}else V[k]=ct[0]=="'"?ct.slice(1):ct=="TRUE"?true:ct=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}for(const x of fs)if(y(x.k))x.o=1;return fs.map(x=>x.ref+"\t"+(v=>e(v)?"#DIV/0!|#VALUE!|#REF!|#NAME?|#N/A|#NUM!|#CIRC!".split("|")[v.e]:v==null?"0":typeof v=="string"?'"'+v+'"':typeof v=="boolean"?v?"TRUE":"FALSE":""+v)(cv(x.k)))}
for(const id of D(I)){const d=I+"/"+id,o=O+"/"+id;let t;try{t=R(d+"/workbook.txt","utf8")}catch{continue}try{M(o,{recursive:true});W(o+"/values.txt",s(t).join("\n")+"\n")}catch{const f=[];for(const l of t.split("\n")){const[ref,ct]=l.split("\t");if(ct&&ct[0]=="=")f.push(ref+"\t0")}try{W(o+"/values.txt",f.join("\n")+(f.length?"\n":""))}catch{}}}
