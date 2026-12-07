export const sum=(a,f)=>a.reduce((s,x)=>s+Number(f(x)||0),0);
export const group=(a,key)=>Object.entries(a.reduce((m,x)=>{const k=key(x)||'—';m[k]=(m[k]||0)+Number(x.total||0);return m},{})).sort((p,q)=>q[1]-p[1]);
export const csvEscape=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
