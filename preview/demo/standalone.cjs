
// node preview/demo/standalone.cjs <destination.html>
const fs=require('node:fs'),path=require('node:path');
const output=process.argv[2];
if(!output)throw Error('Specify destination HTML');
const read=file=>fs.readFileSync(path.resolve(__dirname,file),'utf8');
const css=file=>read(file).replace(/url\(\.\.\/images\/(\w+\.woff2)\)/g,(_,name)=>{
 const encoded=fs.readFileSync(path.resolve(__dirname,'../../images',name)).toString('base64');
 return `url(data:font/woff2;base64,${encoded})`;
});
const flag='<script>window.__STANDALONE__=true;</script>';
const template=file=>read(file).replace('<head>','<head>'+flag).replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,name)=>`<style>${css(name)}</style>`);
const editor=template('editor.html').replace('<script src="logic.js"></script>',()=>`<script>${read('logic.js')}</script>`);
const app=read('app.js')
 .replace(/frame\.src='editor\.html'[^;]*;/,()=>`frame.srcdoc=${JSON.stringify(editor).replaceAll('<','\\u003c')};`);
const html=template('index.html').replace(/<script src="([^"]+)"><\/script>/g,(_,name)=>`<script>${name==='app.js'?app:read(name)}</script>`);
fs.writeFileSync(output,html);
