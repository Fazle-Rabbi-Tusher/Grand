// Produces a single self-contained React page that also works from file://.
const fs = require('node:fs'), path = require('node:path'), esbuild = require('esbuild');
const read = f => fs.readFileSync(path.join(__dirname,f),'utf8');
const separate = process.argv.includes('--web');
const target=path.join(__dirname,separate?'web':'dist');
const media = f => {
  if(separate) {
    const from=path.join(__dirname,'assets',f),to=path.join(target,'assets',f);
    fs.mkdirSync(path.dirname(to),{recursive:true});
    fs.copyFileSync(from,to);
    return './assets/'+f;
  }
  const type={'.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.mp4':'video/mp4'}[path.extname(f)];
  return 'data:'+type+';base64,'+fs.readFileSync(path.join(__dirname,'assets',f)).toString('base64');
};
function build(){
 const files = fs.readdirSync(path.join(__dirname,'assets')).filter(n=>/\.(jpg|png)$/.test(n));
 const concepts = fs.readdirSync(path.join(__dirname,'assets/concepts')).filter(n=>n.endsWith('.webp')).map(n=>'concepts/'+n);
 const sources = Object.fromEntries([...files,...concepts].map(n=>[path.parse(n).name,media(n)]));
 sources.houseFilm = media('build.mp4') + (separate ? '?v=2' : '');
 sources.terraceFilm = media('terrace.mp4');
 sources.housePoster = media('house-start.webp');
 sources.terracePoster = media('terrace-start.webp');
 const js = esbuild.buildSync({absWorkingDir:__dirname,entryPoints:['./src/main.jsx'],jsx:'automatic',bundle:true,write:false,format:'iife',target:'es2020',minify:true,legalComments:'none',define:{'process.env.NODE_ENV':'"production"'}}).outputFiles[0].text;
 const css=read('src/layout.css').replace(/@asset\s*\((.*?)\)/g,(_,file)=>'url("'+media(file)+'")');
 const licences=['react','react-dom','scheduler'].map(name=>name+'\n'+read('node_modules/'+name+'/LICENSE')).concat(['dmsans','instrumentserif'].map(n=>read('assets/'+n+'.txt')));
 const result=`<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#20211e">
<title>Grand Construction Group — Sydney builders since 1972</title>
<meta name="description" content="Residential and commercial construction, renovation, restoration and property maintenance across Greater Sydney. Talk to the team at Grand Construction Group.">
<link rel="icon" href="${sources['cropped-gcg-gold-192x192']}">
${separate?'<link rel="preload" as="image" href="./assets/concepts/harbour.webp" fetchpriority="high">':''}
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<noscript>Grand Construction Group. Please enable JavaScript to explore the site. For enquiries call 1300 311 559 or email info@grandconstructiongroup.com.au.</noscript>
<script>window.GRAND=${JSON.stringify(sources)};</script>
<script>${js.replaceAll('</script','<'+String.fromCharCode(92)+'/script')}</script>
<!--
${[read('Image-credits.txt'),...licences].join('\n\n').replaceAll('--','–')}
-->
</body></html>`;
 fs.mkdirSync(target,{recursive:true});
 fs.writeFileSync(path.join(target,'index.html'),result);
 console.log('Built '+path.basename(target)+'/index.html — '+(Buffer.byteLength(result)/1048576).toFixed(2)+' MiB');
}
build();
if(process.argv.includes('--serve')){
 const http=require('node:http');
 http.createServer((req,res)=>{res.setHeader('Content-Type','text/html; charset=utf-8');res.setHeader('Cache-Control','no-store');fs.createReadStream(path.join(__dirname,'dist/index.html')).pipe(res)}).listen(4173,'127.0.0.1',()=>console.log('Local preview http://127.0.0.1:4173'));
 let debounce;
 fs.watch(path.join(__dirname,'src'),()=>{clearTimeout(debounce);debounce=setTimeout(()=>{try{build()}catch(error){console.error(error.message)}},120)});
}
