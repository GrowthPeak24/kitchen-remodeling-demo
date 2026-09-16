import sharp from 'sharp';
import {mkdir,writeFile} from 'node:fs/promises';
import {combinations,config,imagePath} from '../src/config.js';
await mkdir('public/images/kitchen',{recursive:true});
const poly=(pts,fill,extra='')=>`<polygon points="${pts}" fill="${fill}" ${extra}/>`;
const rect=(x,y,w,h,fill,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
for(const s of combinations){
 const cabinet=config.groups[0].options.find(o=>o.id===s.cabinet).color;
 const counter=config.groups[1].options.find(o=>o.id===s.countertop).color;
 const floor=config.groups[2].options.find(o=>o.id===s.floor).color;
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000"><defs><linearGradient id="wall" x2="1" y2="1"><stop stop-color="#f4f2e9"/><stop offset="1" stop-color="#d8ddd4"/></linearGradient><linearGradient id="shade"><stop stop-color="#000" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient><linearGradient id="glass" x2="0" y2="1"><stop stop-color="#b9c9bf"/><stop offset="1" stop-color="#e3e8d9"/></linearGradient><pattern id="wood" width="35" height="120" patternUnits="userSpaceOnUse"><rect width="35" height="120" fill="${cabinet}"/><path d="M4 0Q15 40 6 120M22 0Q12 70 24 120M30 0L31 120" stroke="#6b482d" opacity=".17" fill="none"/></pattern><pattern id="floor" width="190" height="120" patternUnits="userSpaceOnUse"><rect width="190" height="120" fill="${floor}"/><path d="M0 0H190V120H0Z" fill="none" stroke="#514a40" opacity=".25"/><path d="M0 24Q90 17 190 30M0 76Q110 95 190 80M0 110H190" stroke="#6b4c34" opacity="${s.floor==='stone'?0:.15}" fill="none"/></pattern><pattern id="marble" width="340" height="200" patternUnits="userSpaceOnUse"><rect width="340" height="200" fill="${counter}"/><path d="M-30 200L60 130 79 91 180 65 230 0M55 135L140 158 215 145 340 170" stroke="#9d9f96" stroke-width="3" opacity=".48" fill="none"/></pattern><filter id="shadow"><feGaussianBlur stdDeviation="13"/></filter></defs>`;
 const cab=s.cabinet==='oak'?'url(#wood)':cabinet;const top=s.countertop==='marble'?'url(#marble)':counter;
 svg+=rect(0,0,1600,1000,'url(#wall)');
 svg+=poly('0,0 1600,0 1430,110 280,110','#f0f0e8');
 svg+=poly('0,0 280,110 280,655 0,835','#d6dcd2');
 svg+=poly('0,835 280,655 1430,655 1600,745 1600,1000 0,1000','url(#floor)');
 svg+=poly('0,835 280,655 1430,655 1600,745 1600,1000 0,1000','url(#shade)');
 // The geometry and daylight remain identical in every placeholder.
 svg+=rect(380,157,362,291,'#c8cec2');svg+=rect(389,166,344,272,'url(#glass)');
 for(let i=0;i<6;i++)svg+=`<ellipse cx="${420+i*59}" cy="${355-i%3*45}" rx="52" ry="92" fill="#798e6c" opacity=".3"/>`;
 svg+=rect(550,163,9,277,'#f5f3e9');svg+=rect(385,293,351,8,'#f5f3e9');svg+=rect(376,437,371,13,'#f5f3e9');
 svg+=rect(790,165,120,198,cab);svg+=rect(920,165,120,198,cab);
 svg+=rect(795,170,110,188,'none','stroke="#334538" stroke-opacity=".15"');svg+=rect(925,170,110,188,'none','stroke="#334538" stroke-opacity=".15"');
 svg+=rect(898,295,3,35,'#53594d');svg+=rect(928,295,3,35,'#53594d');
 svg+=poly('1070,160 1210,160 1240,355 1040,355','#d0d3ca');svg+=rect(1039,350,203,16,'#a9aea4');
 svg+=rect(1273,151,161,500,cab);svg+=rect(1286,245,135,334,'#7c8780');svg+=rect(1291,250,60,323,'#a8b0a8');svg+=rect(1356,250,60,323,'#939f97');svg+=rect(1343,283,4,77,'#dfe4db');svg+=rect(1361,283,4,77,'#dfe4db');
 svg+=rect(302,476,959,175,cab);svg+=rect(302,628,959,24,'#414c41');
 for(let x=310;x<1260;x+=118){svg+=rect(x,485,108,138,'none','stroke="#384437" stroke-opacity=".24" stroke-width="2"');svg+=rect(x+39,499,34,3,'#636858');}
 svg+=rect(1050,485,155,130,'#333f37');svg+=rect(1061,517,132,80,'#14251d');svg+=rect(1062,499,130,4,'#c0c9bc');
 svg+=poly('300,463 1259,463 1270,480 292,480',top);svg+=rect(292,478,978,9,top);
 svg+=`<ellipse cx="524" cy="466" rx="56" ry="8" fill="#747f72"/><path d="M524 463V422C524 390 558 390 558 422" fill="none" stroke="#707c6c" stroke-width="8"/>`;
 svg+=rect(1072,465,109,4,'#354337');
 svg+=rect(935,416,42,46,'#c2b18e','rx="3"');svg+=`<path d="M955 418L947 375M955 415L970 379M955 416L959 363" stroke="#587050" stroke-width="4"/><ellipse cx="948" cy="380" rx="10" ry="22" fill="#637b58" transform="rotate(-28 948 380)"/><ellipse cx="968" cy="383" rx="10" ry="22" fill="#7e8f61" transform="rotate(28 968 383)"/>`;
 // One-point projection: depth edges meet at the room's central vanishing
 // point. Back-counter elevations set the island's physical counter height.
 const vp={x:800,y:321};
 const project=(x,y,depth)=>[vp.x+(x-vp.x)*depth,vp.y+(y-vp.y)*depth];
 const points=list=>list.map(p=>p.join(',')).join(' ');
 const near=1.58,far=1.30,left=623,right=1003;
 const slabY=478,undersideY=487,baseY=651;
 const rearLeft=project(left,slabY,far),rearRight=project(right,slabY,far);
 const frontLeft=project(left,slabY,near),frontRight=project(right,slabY,near);
 const lowerLeft=project(left,undersideY,near),lowerRight=project(right,undersideY,near);
 const bodyLeft=project(left+12,undersideY,near),bodyRight=project(right-12,undersideY,near);
 const footLeft=project(left+12,baseY,near),footRight=project(right-12,baseY,near);
 svg+=`<ellipse cx="820" cy="837" rx="323" ry="38" fill="#35412c" opacity=".19" filter="url(#shadow)"/>`;
 svg+=poly(points([bodyLeft,bodyRight,footRight,footLeft]),cab);
 svg+=rect(bodyLeft[0],footLeft[1]-15,bodyRight[0]-bodyLeft[0],15,'#414c41');
 const doorGap=11,doorWidth=(bodyRight[0]-bodyLeft[0]-5*doorGap)/4;
 for(let i=0;i<4;i++){
  const x=bodyLeft[0]+doorGap+i*(doorWidth+doorGap);
  svg+=rect(x,bodyLeft[1]+14,doorWidth,footLeft[1]-bodyLeft[1]-40,'none','stroke="#2c3f30" stroke-opacity=".27" stroke-width="2"');
  svg+=rect(x+(doorWidth-32)/2,bodyLeft[1]+28,32,3,'#59604c');
 }
 svg+=poly(points([rearLeft,rearRight,frontRight,frontLeft]),top);
 svg+=poly(points([frontLeft,frontRight,lowerRight,lowerLeft]),top);
 // Keep the same bowl and sage fruit, scaled to the shallower countertop.
 svg+=`<g transform="translate(170 50) scale(.8 .75)"><ellipse cx="844" cy="669" rx="70" ry="19" fill="#a2a48e"/><path d="M777 666Q842 722 910 666" fill="#d2c7aa"/><ellipse cx="827" cy="664" rx="19" ry="13" fill="#809258"/><ellipse cx="855" cy="660" rx="20" ry="15" fill="#8e9c62"/></g>`;
 for(const x of [646,1040]){svg+=rect(x,0,3,209,'#5e6558');svg+=`<path d="M${x-64} 256Q${x-55} 191 ${x} 198Q${x+55} 191 ${x+64} 256Z" fill="#c7b991"/><ellipse cx="${x}" cy="256" rx="64" ry="9" fill="#ece4c9"/>`;}
 svg+=poly('0,878 292,696 350,702 0,940','#eee9d5','opacity=".2"');svg+='</svg>';
 await sharp(Buffer.from(svg)).webp({quality:85}).toFile(`public${imagePath(s)}`);
}
await writeFile('public/images/kitchen/manifest.json',JSON.stringify(combinations.map(imagePath),null,2));
console.log('Created 27 matching 1600 × 1000 WebP placeholders.');
