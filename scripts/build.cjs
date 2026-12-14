#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path');
const [file,out,choice='cinema',...flags]=process.argv.slice(2);
const root=path.resolve(__dirname,'../templates');
const modules=Object.fromEntries(fs.readdirSync(root).filter(k=>/^[a-z][a-z0-9-]*$/.test(k)&&fs.existsSync(path.join(root,k,'module.json'))).map(k=>[k,require(path.join(root,k,'module.json'))]).sort((a,b)=>a[1].order-b[1].order));
const styles=Object.fromEntries(Object.entries(modules).map(([key,m])=>[key,m.name]));
for(const v of Object.values(styles))if(!v||/[\\/<>"]/.test(v))throw Error('模块名称无效');
const keys=Object.keys(styles),selected=choice==='all'?keys:choice.split(',');
const types=['cover','case','points','focus','scene','compare','cards'];
if(!file||!out||selected.some(s=>!keys.includes(s))||new Set(selected).size!==selected.length||flags.some(f=>f!=='--replace')){
 console.error('node build.cjs deck.json output/ [magazine|tech|bento|cinema|all|tech,bento] [--replace]');
 process.exit(2);
}
const asset=name=>path.resolve(__dirname,'../assets',name);
const read=name=>fs.readFileSync(asset(name),'utf8');
const spec=JSON.parse(fs.readFileSync(file,'utf8'));
if(!Array.isArray(spec.slides)||!spec.slides.length)throw Error('slides 必须是非空数组');
const pad=n=>String(n).padStart(2,'0');
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function image(src,fallback){
 const fn=src?path.resolve(path.dirname(file),src):fallback;
 const ext=path.extname(fn).slice(1).toLowerCase();
 if(!['jpg','jpeg','png','webp'].includes(ext))throw Error('请提供 PNG、JPEG 或 WebP 图片');
 return 'data:image/'+(ext==='jpg'?'jpeg':ext)+';base64,'+fs.readFileSync(fn).toString('base64');
}
function buildStyle(style){
 const mod=modules[style],dir=path.join(root,style);
 const load=name=>fs.readFileSync(path.join(dir,name),'utf8');
 const css=load('theme.css'),motion=load('motion.js');
 const transitions=fs.existsSync(path.join(dir,'transitions.json'))?JSON.parse(load('transitions.json')):[];
 if(fs.existsSync(path.join(dir,'transitions.json'))){
   if(!Array.isArray(transitions)||transitions.length<5||
      new Set(transitions.map(t=>JSON.stringify(t.frames))).size<5)
     throw Error(style+' 需要至少 5 种不同的动效');
   for(const t of transitions){
     if(!t.name||!Number.isFinite(t.ms)||t.ms<=0||t.ms>1200||!Array.isArray(t.frames)||t.frames.length<2)
       throw Error(style+' 动效配置无效 '+t.name);
   }
 }
 const shapes=fs.existsSync(path.join(dir,'shapes.cjs'))?require(path.join(dir,'shapes.cjs')):{};
 let boardIndex=0;
 const pages=spec.slides.map((raw,index)=>{
   const fail=msg=>{throw Error(style+' 第 '+(index+1)+' 页，'+msg)};
   const data={brand:spec.brand??'',label:'',...raw,...raw[style]};
   const type=data.type==='points'&&data.layout!=null?'cards':data.type;
   const {title}=data,kind=types.indexOf(type);
   if(kind<0)fail('未知 type '+type);
   if(!Array.isArray(title)||title.length!==2||title.some(v=>typeof v!=='string'||!v.trim()))fail('title 需为两段非空文字');
   if(type==='points'&&(!Array.isArray(data.items)||data.items.length!==3))fail('items 需为三行要点');
   const ms=Math.round((data.seconds??[6.1,7.7,9.6,6.4,6.8,8.2,8.4][kind])*1000);
   if(!Number.isFinite(ms)||ms<=0)fail('seconds 须大于零');
   data.index=index;
   data.counter=pad(index+1)+' / '+pad(spec.slides.length);
   const mode=data.motion??spec.motion??'full';
   if(!['full','soft','none'].includes(mode))fail('motion 只支持 full / soft / none');
   const requested=data.transition??spec.transition??'auto';
   const preset=requested==='auto'?(transitions.length?{cover:1,scene:2,focus:2,case:3,compare:4,points:5,cards:1}[type]:'classic'):requested;
   if(preset!=='classic'&&(!Number.isInteger(preset)||!transitions[preset-1]))fail('无效的 transition 编号 '+preset);
   let template;
   if(type!=='focus'){
     const fileName=type+'.html';
     template=fs.existsSync(path.join(dir,fileName))?load(fileName):read(fileName);
   }
   if(type==='cards'){
     if(!Array.isArray(data.items)||data.items.length!==3||data.items.some(row=>
        !Array.isArray(row)||row.length!==2||row.some(v=>typeof v!=='string'||!v.trim())))
       fail('cards 需要三组非空的 [标题, 说明]');
     const layout=data.layout??(boardIndex%5+1);
     boardIndex++;
     data.layout=layout;
     data.cardMotion??=layout;
     data.elementMotion??=layout;
     for(const key of ['layout','cardMotion','elementMotion']){
       if(!Number.isInteger(data[key])||data[key]<1||data[key]>5)fail(key+' 需为 1–5 的整数');
     }
     const icons=require(path.join(dir,'cards.cjs'));
     template=template.replace('@cards',icons.map((icon,i)=>`<article>
       <span class="serial">${pad(i+1)}</span>
       <svg viewBox="0 0 200 200" fill="currentColor" aria-hidden="true">${icon}</svg>
       <i></i><h3>{{items.${i}.0}}</h3><p>{{items.${i}.1}}</p>
     </article>`).join(''));
   }
   if(type==='compare'){
     const series=data.series;
     if(!Array.isArray(series)||series.length<2||series.length>4||series.some(r=>!Array.isArray(r)||typeof r[0]!=='string'||!Number.isFinite(r[1])||r[1]<0))fail('series 需 2–4 组 [标签, 非负数值]');
     const max=Math.max(...series.map(r=>r[1]))||1;
     template=template.replace('@measures',series.map((r,i)=>'<div class="measure"><span>{{series.'+i+'.0}}</span><strong>{{series.'+i+'.1}} {{unit}}</strong><div><i style="width:'+r[1]/max*100+'%"></i></div></div>').join(''));
   }
   if(type==='focus'){
     template='<section class="focus '+style+(data.image?' with-image':'')+'">'+
       (data.image?'<img class="bg" src="{{image}}" alt="">':'')+
       '<div class="en">{{label}}</div><h2>{{title.0}}<br><b>{{title.1}}</b></h2><p>{{message}}</p></section>';
   }
   if(template.includes('{{image}}')){
     const art=data.art??mod.images[type];
     if(!data.image&&(!art||!/^[a-z0-9-]+$/.test(art)))fail('缺少或无效的内置图片名');
     data.image=image(data.image,path.join(dir,'images',art+'.webp'));
   }
   return template.replace('<section ', '<section data-transition="'+preset+'" data-theme="'+style+'" data-type="'+type+'" data-motion="'+mode+'" data-width="'+(type==='cards'?1680:mod.width[type]??810)+'" data-ms="'+ms+'" data-taps="'+(data.taps===2?2:1)+'" ')
    .replace(/@(\w+)/g,(tag,key)=>shapes[key]??tag)
    .replace(/\{\{([.\w]+)\}\}/g,(_,key)=>{
      const value=key.split('.').reduce((a,k)=>a?.[k],data);
      if(typeof value!=='string'&&typeof value!=='number')fail('缺失或格式错误 '+key);
      if(key==='image')return value;
      const text=esc(value);
      return text.replace(/\r?\n/g,style==='bento'||style==='tech'||['focus','scene','compare','cards'].includes(type)?'<br>':'');
    });
 });
 return {style,css,motion,transitions,body:pages.join('\n')};
}
const parts=selected.map(buildStyle);
const count=spec.slides.length;
const title=esc(spec.name||spec.slides[0].title.join(''));
function documentFor(group){
 const nav=group.length>1?group.map(({style},i)=>
   '<button title="'+styles[style]+'" data-go="'+(count*i)+'">'+pad(i+1)+'<span>'+styles[style].replace(' Grid','')+'</span></button>').join(''):'';
 return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title} · ${group.length>1?'连播':styles[group[0].style]}</title>
<style>${read('base.css')}${read('cards.css')}${group.map(g=>g.css).join('\n')}</style>
</head>
<body>
<main id="screen" aria-label="${title}">${group.map(g=>g.body).join('\n')}</main>
<footer aria-label="演示控制">
  <div id="styles">${nav}</div>
  <button id="prev" title="上一页 (←)" aria-label="上一页"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
  <span id="counter" aria-live="polite"></span>
  <button id="next" title="下一页 (→)" aria-label="下一页"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
  <button id="play"></button>
  <button id="full" title="全屏 (F)" aria-label="切换全屏"><svg viewBox="0 0 24 24"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/></svg></button>
</footer>
<div id="time"></div>
<script>const transitions=${JSON.stringify(Object.fromEntries(group.map(g=>[g.style,g.transitions])))};
const themes={${group.map(g=>JSON.stringify(g.style)+':'+g.motion).join(',')}};
${read('cards.js')}
${read('show.js')}</script>
</body>
</html>`;
}
const outputs=parts.map(part=>[pad(keys.indexOf(part.style)+1)+' '+styles[part.style]+'.html',[part]]);
if(parts.length>1)outputs.push(['连播.html',parts]);
fs.mkdirSync(out,{recursive:true});
for(const [name] of outputs){
 const dest=path.join(out,name);
 if(fs.existsSync(dest)&&!flags.includes('--replace'))throw Error('文件已存在，改用新目录或 --replace 重新生成 '+dest);
}
for(const [name,group] of outputs){
 const dest=path.join(out,name);
 fs.writeFileSync(dest,documentFor(group));
 console.log(group.length*count+' 页  '+path.resolve(dest));
}
