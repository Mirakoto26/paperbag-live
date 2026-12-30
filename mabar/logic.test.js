const M=require('./logic.js'),A=require('assert');
const ids=l=>l.map(e=>e.id).join('');const J=(s,...n)=>n.reduce((s,x)=>M.join(s,x,x),s);
let s=J(M.fresh(),'a');A.equal(s.q.length,0);           // tutup = tak diterima
s=M.setOpen(s,1);s=J(s,'a','b','c','d','e','f','a');A.equal(ids(s.q),'abcdef');
A.equal(ids(M.upcoming(s)),'abcd');s=M.next(s);A.equal(ids(s.now),'abcd');A.equal(ids(s.q),'ef');
s=J(s,'a');A.equal(ids(s.q),'ef');
let t=M.next(s);A.equal(ids(t.now),'efab');               // tak cukup: sambung
s=J(s,'g','h','i');s=M.addPaid(s,'i',5);A.equal(ids(M.upcoming(s)),'iefg');s=M.next(s);A.equal(ids(s.now),'iefg');A(s.now[0].charged);
s=J(s,'j','k','l','m');s=M.next(s);A.equal(ids(s.now),'ihjk');A.equal(s.now[0].paid,4);
// ramai bayar: paling banyak 2 tempat bila ada free tunggu
s=M.setOpen(M.fresh(),1);s=J(s,...'pqrabcd');for(const x of 'pqr')s=M.addPaid(s,x,2);s=M.next(s);A.equal(ids(s.now),'pqab');
s=M.next(s);A.equal(ids(s.now),'rpcd');A.equal(s.q.find(e=>e.id=='q').paid,1);
// tak ada orang tertinggal: potong tak ditolak
s=M.setOpen(M.fresh(),1);s=J(s,'p','a');s=M.addPaid(s,'p',1);s=M.next(s);A(!s.now[0].charged);s=M.next(s);A.equal(s.now.find(e=>e.id=='p').paid,1);
// bank dibawa ke live seterusnya
s=M.clear(s);A.equal(s.bank.p.paid,1);A.equal(s.now.length+s.q.length,0);s=JSON.parse(JSON.stringify(s));s=J(s,'p');A.equal(s.q[0].paid,1);A(!s.bank.p);
// tengah main tak boleh dipotong
s=M.setOpen(M.fresh(),1);s=J(s,...'abcdef');s=M.next(s);s=M.addPaid(s,'f',1);A.equal(ids(s.now),'abcd');
// keluar + isi kosong
s=M.remove(s,'b');s=M.fill(s);A.equal(s.now.length,4);A(s.now.some(e=>e.id=='f'));
// nama manual disatukan dengan chat
s=M.setOpen(M.fresh(),1);s=M.join(s,M.manualId('Zul 99'),'Zul 99',1);s=M.addPaid(s,'m:zul 99',5);s=M.join(s,'zul_x','Zul 99');A.equal(s.q.length,1);A.equal(s.q[0].id,'zul_x');A.equal(s.q[0].paid,5);
s=M.clear(M.setOpen(M.fresh(),1));
// undo simpan orang baru
s=M.setOpen(M.fresh(),1);s=J(s,...'abcde');const b=s;s=M.next(s);s=J(s,'z');s=M.undo(s,b,['z']);A.equal(ids(s.q),'abcdez');
for(const x of['!mabar','!MABAR','! mabar ','!mabar id 123'])A(M.isJoin(x));for(const x of['mabar','jom !mabar','!mabarr'])A(!M.isJoin(x));
A.equal(M.readChat('{"event":"chat","data":{"uniqueId":"Zul","nickname":"Z","comment":"!mabar"}}').id,'zul');A.equal(M.readChat('x'),null);A.equal(M.readChat('{"event":"gift","data":{}}'),null);
// MVP: kekal 1 game sahaja, tak ditolak dari game berbayar, seorang satu game
s=M.setOpen(M.fresh(),1);s=J(s,...'abcdefghijkl');s=M.next(s);s=M.setMvp(s,'a');s=M.setMvp(s,'b');A.deepEqual(s.now.filter(e=>e.mvp).map(e=>e.id),['b']);
A.equal(ids(M.upcoming(s)),'efg');s=M.next(s);A.equal(ids(s.now),'befg');s=M.setMvp(s,'b');A(!s.now[0].mvp);s=M.next(s);A.equal(ids(s.now),'hijk');
s=J(s,'b');A(!s.q.find(e=>e.id=='b').bonus);
s=M.setOpen(M.fresh(),1);s=J(s,...'abcdefghij');s=M.addPaid(s,'a',2);s=M.next(s);A(s.now[0].charged);s=M.setMvp(s,'a');s=M.next(s);A.equal(s.now[0].paid,1);A(!s.now[0].charged);
// Tak ada: turun ke belakang, orang seterusnya naik
s=M.setOpen(M.fresh(),1);s=J(s,...'abcdef');s=M.next(s);s=M.absent(s,'b');A.equal(ids(s.now),'acde');A.equal(ids(s.q),'fb');
s=M.absent(s,'a');s=M.absent(s,'c');A.equal(ids(s.now),'defb');A.equal(ids(s.q),'ac');
s=M.setOpen(M.fresh(),1);s=J(s,...'pabcdef');s=M.addPaid(s,'p',2);s=M.next(s);A.equal(s.now[0].id,'p');s=M.absent(s,'p');A(!s.now.some(e=>e.id=='p'));A.equal(s.q.at(-1).paid,2);A.equal(s.now.length,4);
s=M.setOpen(M.fresh(),1);s=J(s,...'abcd');s=M.next(s);s=M.absent(s,'a');A.equal(ids(s.now),'bcd');A.equal(ids(s.q),'a');
// susun naik turun
s=M.setOpen(M.fresh(),1);s=J(s,...'abcdef');s=M.move(s,'c',-1);A.equal(ids(s.q),'acbdef');s=M.move(s,'c',-1);s=M.move(s,'c',-1);A.equal(ids(s.q),'cabdef');s=M.move(s,'c',1);A.equal(ids(M.order(s)),'acbdef');
s=M.move(s,'f',-1);s=M.move(s,'f',-1);A.equal(ids(M.upcoming(s)),'acbf');s=M.next(s);A.equal(ids(s.now),'acbf');
s=M.setOpen(M.fresh(),1);s=J(s,...'pqrabcd');for(const x of 'pqr')s=M.addPaid(s,x,1);A.equal(ids(M.order(s)),'pqabrcd');s=M.move(s,'r',-1);A.equal(ids(M.order(s)),'pqarbcd'); // Bag boleh lawan had 2 tempat
s=M.move(s,'a',-1);s=M.move(s,'a',-1);A.equal(ids(M.order(s))[0],'a');s=M.next(s);A.equal(s.now[0].id,'a');
// potong lalu batal: balik ke tempat asal
s=M.setOpen(M.fresh(),1);s=J(s,...'abcde');s=M.addPaid(s,'d',1);A.equal(ids(s.q),'dabce');s=M.addPaid(s,'d',-1);A.equal(ids(s.q),'abcde');
// simpanan versi lama
s=M.migrate({open:true,now:[],q:[{id:'a',name:'a',paid:0},{id:'p',name:'p',paid:2}],bank:{}});A.equal(ids(s.q),'pa');s=J(s,'z');A.equal(ids(s.q),'paz');
// ID game
for(const [a,b] of [['!mabar 123456789','123456789'],['!mabar123456789','123456789'],['!MABAR',''],['! mabar: 123456789 (1234)','123456789 (1234)'],['!mabar id 123456789(1234)','123456789 (1234)'],['!mabar 1234567890 12345','1234567890 (12345)'],['!mabar 123 456 789','123456789'],['!mabar Zul99',''],['!mabar jom 2 game',''],['!mabar 1234567890123456','']])A.equal(M.joinGid(a),b,a);
s=M.setGid(s,'a','12345678');s=M.setGid(s,'a','');A.equal(s.gid.a.v,'12345678');s=M.setGid(s,'a','87654321 1234',true);s=M.setGid(s,'a','11111111');A.equal(s.gid.a.v,'87654321 (1234)');s=M.setGid(s,'a','',true);A(!s.gid.a);
s=M.setGid(s,'m:kawan','55555555',true);s=M.join(s,'m:kawan','Kawan',1);s=M.join(s,'kawan_x','Kawan');A.equal(s.gid.kawan_x.v,'55555555');s=M.clear(s);A.equal(s.gid.kawan_x.v,'55555555');
// rawak: tiada pendua, party tak lebih 4, orang free tak pernah tersisih oleh >2 bayar, baki tak hilang
for(let k=0;k<3000;k++){let s=M.setOpen(M.fresh(),1);for(let i=0;i<60;i++){const r=Math.random(),x='u'+(Math.random()*12|0);
 if(r<.5)s=J(s,x);else if(r<.65)s=M.addPaid(s,x,1+(Math.random()*5|0));else if(r<.75)s=M.remove(s,x);else if(r<.8)s=M.fill(s);else if(r<.87)s=M.setMvp(s,x);else if(r<.92)s=M.absent(s,x);else if(r<.94){const o=M.order(s).map(e=>e.id),d=Math.random()<.5?-1:1,i=o.indexOf(x),j=i+d;s=M.move(s,x,d);if(i>=0&&o[j]){[o[i],o[j]]=[o[j],o[i]];A.deepEqual(M.order(s).map(e=>e.id),o)}}
 else{const sum=s=>s.now.concat(s.q).reduce((a,e)=>a+e.paid,0)+Object.values(s.bank).reduce((a,e)=>a+e.paid,0);const moved=s.q.some(e=>e.pin),ch=s.now.filter(e=>e.charged).length,b4=sum(s),fw=s.q.filter(e=>!e.paid).length;
  s=M.next(s);A.equal(sum(s),b4-ch);if(!moved&&s.q.some(e=>!e.paid)){A(s.now.filter(e=>e.charged).length<=2);A(s.now.filter(e=>!e.charged&&!e.mvp).length>=2)};}
 const all=s.now.concat(s.q).map(e=>e.id);A.equal(new Set(all).size,all.length);A(s.now.length<=4);A(!all.some(i=>s.bank[i]));}}
console.log('ok');
