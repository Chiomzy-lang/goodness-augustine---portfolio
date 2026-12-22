const fs=require('fs'),path=require('path');
fs.rmSync('dist',{recursive:true,force:true});
fs.mkdirSync('dist/assets',{recursive:true});
fs.copyFileSync('index.html','dist/index.html');
function walk(dir){
  for(const name of fs.readdirSync(dir)){
    const p=path.join(dir,name);
    if(fs.statSync(p).isDirectory()){ walk(p); continue; }
    if(!name.endsWith('.b64')) continue;
    const rel=path.relative('.',p).slice(0,-4);
    fs.mkdirSync(path.dirname(path.join('dist',rel)),{recursive:true});
    fs.writeFileSync(path.join('dist',rel),Buffer.from(fs.readFileSync(p,'utf8'),'base64'));
  }
}
walk('assets');
console.log('built dist');
