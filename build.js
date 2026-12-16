const fs=require('fs'),path=require('path');
fs.rmSync('dist',{recursive:true,force:true});
fs.mkdirSync('dist/assets',{recursive:true});
fs.copyFileSync('index.html','dist/index.html');
for(const name of fs.readdirSync('assets')){
  if(!name.endsWith('.b64')) continue;
  const out=name.slice(0,-4);
  fs.writeFileSync(path.join('dist/assets',out),Buffer.from(fs.readFileSync(path.join('assets',name),'utf8'),'base64'));
}
console.log('built dist');
