// Local spot-colour illustrations. Shared shapes use a 100 × 100 drawing area.
const poster=(()=>{
 const ink='var(--key)',red='var(--red)',paper='var(--paperInk)',mid='var(--mid)',ground='var(--ground)',dots='url(#screenInk)';
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const path=(d,f='none',w=2,s=ink)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const line=(d,w=2,c=ink)=>path(d,'none',w,c);
 const circle=(x,y,r,f=paper,w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+ink+'" stroke-width="'+w+'"/>';
 const rect=(x,y,w,h,c=paper,r=3,b=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+ink+'" stroke-width="'+b+'"/>';
 const g=(transform,body)=>'<g transform="'+transform+'">'+body+'</g>';
 const rotate=(a,body,x=50,y=50)=>g('rotate('+a+' '+x+' '+y+')',body);
 const use=(k,x=0,y=0,size=100,a=0)=>g('translate('+x+' '+y+') scale('+size/100+') rotate('+a+' 50 50)','<use href="#print-'+k+'"/>');
 const point=(x,y)=>circle(x,y,3,ink,0);
 const star=path('M50 1Q55 45 98 50Q55 55 50 98Q45 55 2 50Q45 45 50 1Z',ink,0);
 const sheet=rect(18,6,64,86,red)+rect(13,10,64,86,paper)+rect(22,19,28,9,ink,0,0)+many(5,i=>line('M22 '+(38+i*10)+'h'+[43,46,38,42,21][i],2));
 const screen=rect(7,13,89,75,ink,6)+rect(4,9,89,75,paper,6)+line('M4 24H93')+many(3,i=>point(12+i*8,17));
 const hills=path('M7 82L35 41L54 63L68 48L91 82Z',red)+path('M35 41L43 82H7Z',dots,0);
 const glass=circle(40,39,31,mid,3)+circle(40,39,24,paper)+path('M20 45l28-28 10 6-31 33Z',dots,0)+line('M25 34l10-10m0 13 7-7',3)+line('M61 61l29 30',12)+line('M69 69l20 21',6,red);
 const face=(x,y,r,c)=>circle(x,y,r,c)+circle(x-3,y,1.5,ink,0)+circle(x+3,y,1.5,ink,0);
 const person=(x,y,c)=>path('M'+(x-19)+' '+(y+32)+'q1-22 19-22t19 22Z',c)+face(x,y,13,paper)+path('M'+(x-13)+' '+y+'q-2-17 13-16t13 13l-8-5q-6 8-18 8Z',ink);
 const flower=many(10,j=>rotate(j*36,rect(43,6,14,38,red,7),50,50))+circle(50,50,16,paper);
 const art={
 book:path('M4 24Q32 14 50 29Q73 12 96 23V89Q72 81 50 94Q26 82 4 89Z',ink)+path('M3 16Q23 9 50 23Q78 7 96 16V81Q72 74 50 88Q27 74 3 81Z',paper)+path('M50 23Q78 7 96 16V81Q72 74 50 88Z',mid)+path('M50 23L66 16L55 84L50 88Z',dots,0)+path('M73 11L84 9V51L79 46L73 53Z',red)+many(6,i=>line('M10 '+(28+i*8)+'q17-4 32 4',i?1.6:5)),
 doc:sheet,copy:rotate(-14,sheet)+rotate(9,sheet),
 shelf:rect(4,15,20,66,red)+rect(25,7,19,74,paper)+rect(45,22,14,59,ink)+rotate(-16,rect(68,14,18,67,mid)+rect(72,24,10,21,dots,0,0))+line('M8 23h12M29 68h11M2 84h96',4)+circle(14,73,4,paper,0),
 lens:glass,
 web:screen+rect(11,31,32,45,red)+circle(27,50,10,paper)+line('M51 36H83M51 44H76M51 52H82',3)+rect(51,61,24,10,ink,5),
 code:screen+rect(9,28,79,51,ink,2,0)+line('M31 40L17 53L31 66M65 40L79 53L65 66',5,paper)+line('M55 34L41 72',5,mid),
 board:line('M50 6V94M49 56L18 96M51 56L83 96',5)+rect(4,12,92,59,red)+rect(8,16,84,50,ink,1)+line('M16 55Q27 23 44 44T83 24',3,paper)+line('M14 28H36M14 34H24',2,mid)+rect(62,63,19,5,paper),
 grid:many(9,i=>rect(6+i%3*30,6+Math.floor(i/3)*30,27,27,[ink,red,paper,mid,paper,red,paper,ink,dots][i],3)),
 cube:path('M50 4L94 28V74L50 97L6 74V28Z',paper)+path('M6 28L50 52V97L6 74Z',red)+path('M94 28L50 52V97L94 74Z',mid)+path('M94 28L50 52V97L94 74Z',dots,0)+line('M28 16L72 40V85M28 85V40L72 16M6 51L50 74L94 51',1.3),
 photo:rect(3,10,94,80,paper,2)+rect(8,15,84,67,ground,0,0)+circle(67,32,12,red,0)+hills,
 camera:rect(26,13,45,22,red)+rect(6,24,88,57,ink,7)+rect(6,29,88,16,paper,0)+circle(49,53,27,red)+circle(49,53,20,ink)+circle(43,46,8,paper,0)+point(82,36),
 phone:rect(23,3,56,94,red,9)+rect(19,3,56,94,paper,9)+rect(24,15,46,65,mid,3)+line('M40 9h14',3)+point(47,88)+use('photo',26,16,42)+line('M30 61h32M30 67h23',3),
 pen:rotate(34,path('M39 17H61V76L50 98L39 76Z',paper)+rect(39,8,22,67,red,1)+rect(39,6,22,13,mid)+line('M46 22V73M55 22V73M39 68H61',1.2)+path('M46 89H54L50 98Z',ink)),
 type:rect(6,12,88,78,red,1)+rect(10,8,88,78,paper,1)+path('M19 20H88L90 38H84L78 26H61V68L71 71V76H36V71L46 68V26H30L24 38H18Z',ink,0)+line('M13 15H94M13 80H94',1,red),
 swatch:many(6,i=>rotate(i*23-57,rect(39,12,22,78,[paper,ground,mid,red,ink,paper][i],5)+circle(50,24,4,i===4?paper:ink,0),50,79))+circle(50,79,5,paper),
 slider:many(3,i=>rect(5,16+i*28,90,10,paper,5)+rect(5,16+i*28,[61,23,47][i],10,red,5)+circle([66,28,52][i],21+i*28,10,mid)),
 chart:line('M7 9V89H97',3)+many(4,i=>rect(15+i*20,88-[24,44,31,65][i],15,[24,44,31,65][i],[red,mid,dots,ink][i],0))+line('M19 48L42 27L62 38L87 10M73 9L88 8L89 22',3),
 hill:path('M2 24Q30 9 45 65Q57 101 97 31V89H2Z',red)+path('M2 24Q30 9 45 65Q57 101 97 31V89H2Z',dots,0)+circle(39,36,11,paper)+line('M49 29Q74 40 63 68M57 57L63 69L75 62',3)+line('M7 12L16 15M23 5L27 14',2),
 math:path('M7 86L80 7L94 86Z',mid)+path('M37 72L71 37L78 72Z',paper)+many(8,i=>line('M'+(14+i*10)+' 86v-'+(i%2?5:9),1.8))+circle(24,29,16,red)+line('M17 29H31M24 22V36',3,paper),
 globe:circle(50,50,44,mid)+circle(50,50,43,dots,0)+line('M6 50H94M13 27Q49 39 87 27M13 73Q49 61 87 73M50 6V94M50 6C17 22 17 78 50 94C83 78 83 22 50 6',1.6)+path('M8 37L20 21L33 25L38 38L28 44L34 54L47 56L38 68L33 82L24 60L24 47Z M65 19L82 27L93 43L71 39L69 50L56 43L60 32Z',red,1),
 map:path('M6 22L34 10L64 22L94 9V78L64 90L34 78L6 90Z',paper)+path('M34 10L64 22V90L34 78Z',mid)+line('M14 70Q38 27 52 59T86 39',3)+path('M66 56C28 10 94-4 83 28Q80 42 66 56Z',red)+circle(67,26,7),
 net:many(3,i=>many(4,j=>line('M12 '+(20+i*30)+'L50 '+(11+j*26)+'L88 '+(20+i*30),1.5)))+many(3,i=>circle(12,20+i*30,9,paper)+circle(88,20+i*30,9,ink))+many(4,i=>circle(50,11+i*26,9,red)),
 focus:path('M2 50Q49 -15 98 50Q49 115 2 50Z',paper,3)+circle(50,50,24,red)+circle(50,50,13,ink)+circle(55,44,5,paper,0)+line('M50 6v11M26 11l6 10M74 11l-6 10M50 84v10M26 90l6-10M74 90l-6-10',3),
 tokens:many(4,j=>rect(4+j%2*48,15+Math.floor(j/2)*37,44,32,[ink,paper,red,mid][j],6)+line('M'+(13+j%2*48)+' '+(31+Math.floor(j/2)*37)+'h26',5,j?ink:paper)),
 queue:many(4,i=>rect(6+i*9,9+i*16,60,29,[ink,red,paper,mid][i])+line('M'+(15+i*9)+' '+(23+i*16)+'h27',3,i?ink:paper)),
 brain:path('M48 17Q35 2 24 20Q11 20 12 37Q-1 45 10 61Q6 75 27 78Q31 96 50 84Q69 96 75 78Q95 78 91 61Q104 40 88 35Q88 20 75 19Q64 3 48 17Z',mid)+path('M48 17Q35 2 24 20Q11 20 12 37Q-1 45 10 61Q6 75 27 78Q31 96 50 84Z',red)+line('M24 20Q18 32 36 34M10 61Q15 44 31 51M27 78Q19 65 38 64M75 19Q61 25 70 42M87 35Q85 50 68 54M75 78Q86 62 62 67M50 50h10',3),
 chip:many(6,j=>line('M'+(24+j*10)+' 5v90M5 '+(24+j*10)+'h90',4))+rect(15,15,70,70,ink,6)+rect(24,24,52,52,mid)+rect(34,34,32,32,red)+point(29,30),
 tree:line('M50 22V49H14V73M50 49H86V73M50 49V73',4)+rect(31,9,38,25,ink)+many(3,i=>rect(2+i*36,64,24,24,[paper,red,mid][i])),
 route:path('M5 63Q43 65 41 29L31 29L50 5L69 29H59Q57 87 5 84Z',red)+path('M69 89L69 79L90 80L89 58L80 65L61 45L55 64Z',paper),
 bot:line('M50 32V12M9 45v20M91 45v20',7)+circle(50,11,7,red)+rect(12,25,76,64,paper,15)+rect(19,36,62,31,ink,12)+circle(34,51,6,mid,0)+circle(65,51,6,mid,0)+line('M39 76h22',4,red),
 team:person(22,40,red)+person(78,40,red)+person(50,27,ink)+person(50,58,mid),
 chat:path('M27 41H96V82H83L86 97L63 82H27Z',red)+path('M5 8H82V62H40L14 80L16 62H5Z',paper)+many(3,i=>circle(25+i*17,35,5,ink,0)),
 film:rect(5,17,90,66,ink,5)+many(7,i=>rect(10+i*12,21,7,6,paper,1,0)+rect(10+i*12,73,7,6,paper,1,0))+rect(9,31,82,38,red,0,0)+path('M41 35L65 50L41 65Z',paper),
 play:circle(50,50,41,ink)+circle(47,46,40,red)+path('M36 23L73 46L36 70Z',paper),
 motion:many(5,i=>rotate(12*i-24,rect(9+i*11,24,42,54,[paper,ground,mid,red,ink][i],5)))+path('M67 38L85 49L66 61Z',paper,0),
 sound:many(11,i=>{const h=[16,34,62,32,48,86,67,43,59,24,12][i];return rect(4+i*8.6,50-h/2,6,h,i%3?ink:red,3,0)}),
 pulse:rect(5,16,90,68,ink,7)+line('M8 51H27L38 27L50 74L61 36L71 51H92',5,mid),
 cloud:path('M23 77C-4 77-3 40 20 39C23 6 70 7 75 34C101 33 105 78 80 77Z',paper)+line('M50 34V82M34 68L50 85L66 68',7,red),
 gear:many(8,j=>rotate(j*45,rect(40,6,20,30,ink,0)))+circle(50,50,35,red)+circle(50,50,21,dots)+circle(50,50,13,paper),
 plug:rotate(32,line('M36 8V39M64 8V39M50 63V95',8)+path('M20 32H80Q78 77 50 77T20 32Z',red)+line('M22 43H78',4)+line('M38 53H62',4,paper)),
 game:rect(4,20,92,59,mid,22)+line('M19 49H46M32 36V62',8)+circle(64,55,7,red)+circle(79,39,7,paper),
 shield:path('M50 6L92 21Q90 74 50 95Q10 74 8 21Z',ink)+path('M50 12L85 25Q83 68 50 86Z',red)+line('M29 46L45 61L71 32',6,paper),
 bug:many(3,i=>line('M5 '+(29+22*i)+'L50 53L95 '+(29+22*i),4))+circle(50,28,18,ink)+rect(22,28,56,62,red,27)+line('M50 28V90M28 6L48 25L72 6',3)+many(2,i=>point(36,48+i*19)+point(64,48+i*19)),
 check:circle(51,52,41,red)+circle(46,47,40,paper)+line('M24 46L42 65L81 20',10),
 badge:rect(11,15,78,77,mid,7)+rect(40,5,20,22,paper)+person(50,49,red),
 clock:circle(51,51,44,red)+circle(49,48,37,paper)+many(12,i=>rotate(i*30,line('M50 16v6',2)))+line('M50 30V50L66 58',4)+point(50,50),
 box:path('M12 37H87L80 90H19Z',mid)+path('M12 37L25 13H75L87 37Z',paper)+path('M42 13H59L62 60L52 55L42 60Z',red)+line('M25 80H46',4),
 factory:path('M8 85V42L33 24V42L58 24V42L74 33L76 12H86L92 85Z',red)+many(3,i=>rect(17+i*24,53,14,21,paper,0))+line('M78 5Q68 11 58 6',4),
 tools:rotate(43,path('M39 44Q16 26 41 6V26H60V6Q82 23 61 44L60 88Q50 99 39 88Z',mid)+point(50,83))+use('pen',9,9,82,-76),
 cut:circle(20,76,14,red,4)+circle(55,83,13,red,4)+path('M30 66L83 9Q91 22 71 35L38 72Z',paper)+path('M45 74L14 8Q29 10 36 29L54 71Z',mid)+point(43,55),
 food:path('M6 46H94Q86 88 50 88Q13 85 6 46Z',red)+line('M8 54H92M29 90H71',4)+line('M28 36Q18 29 28 20T28 4M50 36Q40 29 50 20T50 4M72 36Q62 29 72 20T72 4',3),
 cart:line('M3 14H16L29 73H84',4)+path('M19 28H95L83 62H26Z',mid)+circle(35,84,7,ink)+circle(75,84,7,ink)+line('M44 44H65M55 33V55',4),
 dna:many(9,i=>line('M'+(50+31*Math.cos(i*.78))+' '+(10+i*10)+'H'+(50-31*Math.cos(i*.78)),3))+line('M19 8C19 36 81 21 81 50S19 67 19 92',8)+line('M81 8C81 36 19 21 19 50S81 67 81 92',8,red),
 scroll:rotate(-8,path('M8 14H86L94 28H74V88H15V26Z',paper)+rect(7,10,86,16,mid,8)+rect(7,75,72,17,red,8)+line('M25 38h36M25 48h28M25 58h36',3)),
 spark:flower,burst:path(many(24,i=>(i?'L':'M')+(50+Math.cos(i*Math.PI/12)*(i%2?29:48))+' '+(50+Math.sin(i*Math.PI/12)*(i%2?29:48)))+'Z',red)+circle(50,50,24,dots,0),
 wheel:many(12,i=>rotate(i*30,path('M50 50V7A43 43 0 0 1 71.5 12.8Z',[ink,red,mid,paper][i%4],1)))+circle(50,50,17,paper),
 pair:circle(33,50,30,red)+circle(67,50,30,mid)+path('M50 25Q76 50 50 75Q26 50 50 25Z',ink),
 ray:star,
 hand:path('M-12 63L20 30Q29 22 41 22L94 30Q103 34 96 43Q92 47 77 45L53 42L65 62Q68 71 58 73Q61 81 50 84Q48 93 34 93L7 102L-12 114Z',red,2.4)+path('M-9 78Q20 65 30 45Q27 69 59 77L47 90L0 109Z',dots,0)+line('M53 42Q38 41 33 51M59 73L45 60M50 84L36 73M82 32L80 40L93 40',2)
 };
 const colors=[
 ['#ffbd91','#661d23','#ff5435','#ff8c5f','#fff1cd'],
 ['#ffd998','#49232c','#f26638','#ffb239','#fff3cf'],
 ['#b5dcfa','#102955','#3467d7','#78a9f4','#fff4d9'],
 ['#c9baf3','#291d55','#7050bd','#aa8ade','#fff1d0'],
 ['#b4e1cc','#113f3a','#13957e','#6bc2a1','#fff1cd'],
 ['#ffc2cf','#681a39','#e53655','#fb8992','#fff0d1'],
 ['#f6d9ab','#392223','#e64024','#f29240','#fff6df'],
 ['#c3e3e1','#14373c','#007a96','#60b6c2','#fff4cd']
 ];
 const recipes=__RECIPES__;
 const fallback=[[/颜色|配色|调色|color/i,'swatch.slider'],[/字体|排版|font/i,'type.pen'],[/视频|动画|motion/i,'film.motion'],[/机器人|智能体|agent/i,'bot.tree'],[/神经|模型|机器学习/,'net.book'],[/代码|编程|开发/,'code.tools'],[/设计|界面/,'web.pen'],[/论文|数据/,'chart.lens'],[/课程|教育|教材/,'book.board']];
 const defs=document.createElementNS('http://www.w3.org/2000/svg','svg');
 defs.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
 defs.setAttribute('aria-hidden','true');
 defs.innerHTML='<defs><pattern patternUnits="userSpaceOnUse" id="screenInk" width="3.5" height="3.5" patternTransform="rotate(27)"><circle cx="1.8" cy="1.8" r=".85" fill="#271127" opacity=".48"/></pattern>'+Object.entries(art).map(([id,d])=>'<g id="print-'+id+'" stroke-linejoin="round" stroke-linecap="round">'+d+'</g>').join('')+'</defs>';
 document.body.append(defs);
 // Single shared two-tone noise tile, never re-created by search or filtering.
 const tile=document.createElement('canvas');tile.width=tile.height=192;
 const c=tile.getContext('2d'),data=c.createImageData(192,192);
 let seed=753;
 for(let i=0;i<data.data.length;i+=4){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const l=seed&256?255:0;
  data.data.set([l,l,l,seed%13===0?130:seed%65],i)
 }
 c.putImageData(data,0,0);
 document.documentElement.style.setProperty('--print-grain','url('+tile.toDataURL()+')');
 const hashKey=s=>Array.from(s).reduce((n,t)=>Math.imul(n^t.charCodeAt(0),16777619)>>>0,2166136261);
 // Each plate is drawn in the cover's coordinate system, including the bleed.
 const plateKeys={
  "https://oyc.yale.edu/": "yale",
  "https://www.mysimulator.uk/algorithms/attention-mechanisms": "attention",
  "https://ambientcg.com/": "materials",
  "https://pictorx.com/gradient-descent?lang=zh-Hans": "descent",
  "https://curated.design/": "gallery",
  "https://learn-inference.com/chapters/models/neural-networks": "neural",
  "https://mobbin.com/": "mobile",
  "https://theodinproject.com/": "odin",
  "https://visualgo.net/": "sort",
  "https://github.com/codecrafters-io/build-your-own-x": "build",
  "https://github.com/morluto/rea": "inspect",
  "https://github.com/freeCodeCamp/freeCodeCamp": "camp",
  "https://github.com/EbookFoundation/free-programming-books": "books",
  "https://github.com/donnemartin/system-design-primer": "servers",
  "https://github.com/nilbuild/developer-roadmap": "road",
  "https://github.com/jwasham/coding-interview-university": "interview",
  "https://github.com/practical-tutorials/project-based-learning": "projects",
  "https://github.com/TheAlgorithms/Python": "algorithms"
};
 const label=(x,y,s,size=13,c=ink)=>'<text x="'+x+'" y="'+y+'" font-family="monospace" font-size="'+size+'" font-weight="bold" fill="'+c+'">'+s+'</text>';
 const crowd=(n,y,dx,c)=>many(n,i=>g('translate('+(i*47+dx)+' '+y+')',circle(0,0,12,c)+path('M-24 36Q-24 9 0 9T24 36Z',c)));
 const waves=(y,c)=>many(11,i=>path('M'+(i*40-28)+' '+y+'q20 24 40 0v55h-40',c,0)+line('M'+(i*40-28)+' '+y+'q20 24 40 0'));
 const wire=(x,y,X,Y,w=2,c=ink)=>line('M'+x+' '+y+'L'+X+' '+Y,w,c);
 const tower=(x,y,c)=>many(3,i=>rect(x,y+i*23,66,22,c,3)+circle(x+11,y+11+i*23,4,ink)+line('M'+(x+30)+' '+(y+11+i*23)+'h28',4));
 const shelves=(x,y,arr)=>arr.map((t,i)=>g('translate('+(x+i*40)+' '+y+')',rect(0,0,39,98,[red,paper,mid,ink][i%4],4)+rect(6,9,27,50,paper,0)+rotate(90,label(12,32,t,11),20,32)+line('M4 81h31m-31 6h31',2,paper))).join('');
 const plates={
 yale:()=>rect(59,10,239,90,ink)+line('M79 81h107M95 88V32M98 76Q118 27 139 55T185 36',2,paper)+label(151,32,'f(x)',14,paper)+path('M221 105V65Q234 45 261 64L275 104Z',red)+circle(244,44,14,paper)+path('M229 41Q230 19 256 31L257 47L246 36Z',ink)+wire(226,69,183,48,6,red)+rect(204,79,86,51,mid)+rect(197,75,99,9,paper)+crowd(9,113,3,paper)+crowd(8,141,26,ink),
 attention:()=>many(6,i=>path('M'+(50+49*i)+' 102 Q'+(120+24*i)+' '+[-56,0,26,58,62,4][i]+' 246 102','none',[2,6,3,1,8,3][i],i%2?red:ink))+['The','cat','sat','on','its','mat'].map((t,i)=>rect(29+i*49,101,44,26,i===4?red:paper)+label(39+i*49,119,t,12)).join('')+circle(246,97,6,red)+line('M86 51Q146 8 208 55',1),
 materials:()=>rect(0,110,360,55,mid,0,0)+many(10,i=>wire(179,80,90*i-230,165,1))+many(3,i=>wire(0,116+i*i*7,360,116+i*i*7,1))+circle(91,90,38,paper)+many(8,i=>rotate(i*22.5,line('M91 52v76',1),91,90))+circle(259,84,44,ink)+path('M216 81Q265 69 290 53Q313 84 294 109Q277 84 216 86Z',paper,0)+circle(175,75,62,red)+circle(175,75,62,dots,0)+many(6,i=>circle(163,71,7+i*7,'none',1.6))+circle(147,40,9,paper,0),
 descent:()=>path('M-5 13C110 8 83 151 194 142S270 38 370 63V180H-5Z',mid)+many(7,i=>g('translate(0 '+i*6+')',line('M-5 13C110 8 83 151 194 142S270 38 370 63',1)))+line('M57 22L98 65L129 108L153 126L184 131',3,red)+[[57,22],[98,65],[129,108],[153,126],[184,131]].map(([x,y],i)=>circle(x,y,5+i, i===4?red:paper)).join('')+label(168,52,'−∇L',25)+line('M220 67l-19 36m-4-13 4 13 13-7',3),
 gallery:()=>rotate(-8,rect(47,21,152,127,paper)+label(61,59,'Aa',36)+many(5,i=>wire(63,76+i*9,169-i%2*27,76+i*9))+circle(152,49,24,red),110,80)+rotate(9,rect(179,12,121,132,ink)+rect(186,20,107,94,mid)+circle(255,48,18,paper)+path('M185 109L227 57L244 84L260 66L293 108Z',red)+label(192,132,'FOLIO  /  01',12,paper),225,70),
 neural:()=>many(4,i=>many(5,j=>wire(77,35+i*30,178,16+j*32,1+(i+j)%3,i===j?red:ink)))+many(5,j=>many(2,k=>wire(178,16+j*32,286,52+k*56,j===2?5:1.4)))+many(4,i=>circle(77,35+i*30,11,paper))+many(5,j=>circle(178,16+j*32,12,j===2?red:mid))+circle(286,52,16,red)+circle(286,108,16,paper)+line('M277 52l7 7 11-15',3,paper),
 mobile:()=>many(3,i=>g('translate('+(54+i*90)+' '+(22-i*6)+')',rect(0,0,71,128,ink,10)+rect(4,5,63,118,paper,7)+rect(24,8,22,4,ink)+[circle(35,48,19,mid)+line('M16 85h38m-38-10h26',4),many(6,j=>rect(10+j%2*27,24+Math.floor(j/2)*25,23,22,j===3?red:mid)),circle(35,62,23,red)+line('M21 62l10 10 19-22',5,paper)][i]+rect(11,102,48,13,red,6)))+use('hand',188,94,88,-36),
 odin:()=>circle(213,71,61,paper,0)+line('M175 5v114',5)+path('M121 19H230Q210 62 235 91H127Q106 59 121 19Z',red)+label(135,66,'&lt;/&gt;',37,paper)+path('M60 81Q95 131 268 98Q283 88 264 68L291 53L300 71L285 68Q304 136 216 142H117Z',ink)+many(5,i=>circle(117+i*31,116,12,i%2?red:paper))+waves(126,mid)+waves(143,red),
 sort:()=>many(9,i=>{const h=[30,52,107,71,83,42,91,106,119][i];return rect(47+i*30,141-h,23,h,[2,5].includes(i)?red:paper,0)+label(54+i*30,134,String([1,3,8,4,5,2,6,7,9][i]))})+line('M119 30Q170 -19 209 62m-14-6 14 6 2-15',3),
 build:()=>many(3,i=>g('translate(0 '+i*39+')',path('M77 40L181 8L278 37L174 72Z',[paper,mid,red][i])+path('M77 40L174 72L278 37V46L174 81L77 48Z',ink)))+label(147,48,'{ x }',22)+many(3,i=>line('M'+(49+i*12)+' 66v43',1))+use('tools',241,67,87,11),
 inspect:()=>many(7,i=>label(31,38+i*17,['01 10 11 00','FF 3D 1A 08','04 0C AF FF'][i%3],13))+circle(176,76,64,ink)+circle(176,76,57,paper)+many(4,i=>line('M139 '+(46+i*20)+'h18v10h39v-10h16',3,i%2?red:ink))+line('M221 119l55 44',18)+wire(226,117,281,161,5,red)+many(3,i=>rect(262,42+i*21,60-i*9,12,i===0?red:mid)),
 camp:()=>circle(178,73,60,dots,0)+path('M0 141L74 56L148 141L252 33L360 141Z',mid)+many(7,i=>path('M'+(i*54)+' 77l-26 67h52Z',ink))+rect(0,139,360,29,ink,0,0)+path('M183 139C97 119 178 66 151 14Q204 36 195 77L221 48Q248 125 183 139Z',red)+label(147,117,'&lt;/&gt;',32,paper)+line('M139 153l90-22m-90 0 90 22',8,paper),
 books:()=>shelves(43,40,['C++','RUST','JAVA','HTML','CSS'])+rotate(-21,shelves(260,33,['GO']),280,80)+rect(0,138,360,26,ink,0,0),
 servers:()=>many(3,i=>line('M180 56V72H'+(72+i*107)+'V97',3))+rect(104,15,152,41,ink)+label(117,41,'LOAD BALANCER',16,paper)+many(3,i=>g('translate('+(43+i*107)+' 85) scale(.88)',tower(0,0,i===1?red:paper))),
 road:()=>path('M0 130Q80 15 164 92T350 38','none',31,ink)+path('M0 130Q80 15 164 92T350 38','none',24,paper)+['HTML','CSS','JS','API'].map((t,i)=>g('translate('+(60+i*77)+' '+[66,69,121,76][i]+')',line('M0 6v21',4)+rect(-25,-20,50,28,i%2?mid:red)+label(-17,0,t,13,paper))).join(''),
 interview:()=>rect(89,15,165,144,paper)+rect(132,7,76,20,ink)+['ARRAY','TREE','GRAPH','SORT'].map((t,i)=>rect(104,39+i*29,19,19,mid)+label(134,55+i*29,t,17)+(i<3?line('M107 '+(47+i*29)+'l7 8 15-22',4,red):'')).join('')+use('clock',202,52,115,8),
 projects:()=>rect(0,114,360,50,mid,0,0)+rect(58,22,150,89,ink)+label(72,54,'> build',21,paper)+rect(72,73,117,11,paper)+rect(72,73,80,11,red)+path('M58 111H208L229 135H36Z',paper)+use('cube',208,37,111,7),
 algorithms:()=>many(3,i=>line('M180 30L'+(80+i*100)+' 82l-34 47m34-47 33 47',3))+circle(180,28,19,ink)+label(170,35,'Py',17,paper)+many(3,i=>circle(80+i*100,82,16,red)+label(75+i*100,87,''+(i+1))+circle(46+i*100,129,11,paper)+circle(113+i*100,129,11,mid)),
 };
 const terminal=(a,b)=>rect(53,17,254,127,ink,9)+many(3,i=>circle(68+i*13,30,4,[red,mid,paper][i],0))+label(76,73,a,18,paper)+label(76,113,b,17,mid);
 const strip=(y,n,c)=>rect(0,y,360,51,ink,0)+many(20,i=>rect(i*19,y+3,10,4,paper,0,0)+rect(i*19,y+44,10,4,paper,0,0))+many(n,i=>rect(i*360/n,y+8,360/n-2,35,i%2?paper:c,0)+circle(i*360/n+14+i*5,y+31-i*2,8,red));
 const grid=(x,y,m,n,c)=>many(n,i=>many(m,j=>rect(x+17*j,y+i*17,15,15,c(i,j),0,1)));
 const windowBox=(x,y,w,h,c=paper)=>rect(x,y,w,h,c,6)+line('M'+x+' '+(y+15)+'h'+w)+many(3,i=>point(x+8+i*8,y+8));
 const nodes=(arr)=>arr.map(([x,y,k],i)=>rect(x,y,88,32,i%2?mid:paper)+label(x+11,y+21,k,13)).join('');
 const layers=(arr)=>arr.map((t,i)=>g('translate('+(52+16*i)+' '+(105-i*32)+')',path('M0 0h169l31 16H31Z',paper)+rect(31,16,169,18,i%2?mid:red,0)+label(61,30,t,13,paper))).join('');
 const cardShape=(x,y,k,c)=>rect(x,y,79,98,c,5)+use(k,x+6,y+7,67)+line('M'+(x+14)+' '+(y+84)+'h51',4);
 const panels=(a,b,c)=>rotate(-12,cardShape(48,41,a,mid),90,80)+rotate(14,cardShape(228,38,c,red),262,80)+cardShape(139,14,b,paper);
 const row=(a,b,c)=>line('M80 77H280',4)+[a,b,c].map((k,i)=>circle(75+105*i,77,42,[mid,red,paper][i])+use(k,48+105*i,50,54)).join('');
 const spiral=(r,n)=>many(n,i=>rotate(i*360/n,circle(180+r,80,33,'none',1.4),180,80));
 const flow=(a,b,c,d)=>line('M95 78H180V39H270M180 78V121H270')+nodes([[25,62,a],[137,62,b],[231,23,c],[231,105,d]]);
 const bars=(x,y,n)=>many(n,i=>{let h=Math.abs(Math.sin(i*.31)*Math.cos(i*.16))*36+3;return wire(x+5*i,y-h,x+5*i,y+h,3,i%9===0?red:ink)});
 const extras={
 "https://github.com/NationalSecurityAgency/ghidra":()=>path('M0 130L107 30L189 95L265 32L360 144',dots)+use('chip',45,21,115)+line('M151 78H202V34H270M202 78V124H270',4)+many(3,i=>rect(220,19+i*45,85,30,i===1?paper:mid)+line('M234 '+(34+i*45)+'h51',4)),
 "https://github.com/skylot/jadx":()=>use('phone',42,10,138,-9)+rect(96,57,61,33,red)+label(108,79,'DEX',18,paper)+line('M165 76H214l-12-12m12 12-12 12',4)+rotate(7,use('doc',205,18,131)+label(235,87,'JAVA',20),255,75),
 "https://github.com/x64dbg/x64dbg":()=>windowBox(45,15,270,130)+line('M181 30v113M45 99H315')+circle(65,58,6,red)+many(4,i=>wire(81,43+i*14,160-i%2*32,43+i*14,4))+label(198,75,'x64',31)+line('M70 121h62l10-14 19 29 9-15h104',3,red),
 "https://github.com/WerWolv/ImHex":()=>rect(30,16,300,128,ink)+many(6,i=>label(44,i*19+37,['AF 2C 3D 11 00 00 FF','04 11 9B 70 31 BB CC'][i%2],13,i===3?mid:paper))+grid(220,30,6,6,(i,j)=>[paper,mid,red][(i*j+i+j)%3]),
 "https://github.com/OpenCut-app/OpenCut":()=>strip(26,6,mid)+rect(0,83,137,27,red)+rect(138,83,192,27,paper)+bars(0,131,70)+wire(137,6,137,158,4,red)+use('cut',136,19,112,-15),
 "https://github.com/Comfy-Org/ComfyUI":()=>line('M110 48C163 48 117 92 160 92M110 114Q149 114 148 80M180 93Q219 97 264 74',4)+nodes([[29,32,'PROMPT'],[29,98,'MODEL']])+use('slider',121,40,86)+use('photo',210,18,129,5),
 "https://github.com/mrdoob/three.js":()=>many(16,i=>wire(180,70,42*i-128,160,1))+many(5,i=>wire(0,84+i*i*5,360,84+i*i*5,1))+use('cube',92,-1,164,6)+line('M174 131V17M174 131L53 93M174 131L292 95',3,red)+label(161,26,'Y')+label(41,91,'Z')+label(296,95,'X'),
 "https://github.com/pbakaus/impeccable":()=>windowBox(60,13,226,135)+label(83,83,'Aa',52)+line('M69 48H304M69 83H304M78 36V134',1,red)+many(4,i=>wire(86,96+i*10,187,96+i*10))+use('check',182,39,117,-9),
 "https://github.com/heygen-com/hyperframes":()=>rotate(-8,strip(90,7,mid),180,80)+label(48,65,'&lt;html&gt;',28)+path('M181 30Q230 11 240 56L260 43L242 82L213 51L229 54Q220 30 181 30',red),
 "https://github.com/remotion-dev/remotion":()=>spiral(36,7)+circle(180,80,22,red)+path('M174 68l18 12-18 12Z',paper)+rect(29,134,302,9,ink)+circle(248,138,9,mid),
 "https://github.com/FFmpeg/FFmpeg":()=>strip(7,9,paper)+path('M44 66H316L221 103V115H137V103Z',mid)+rect(90,114,183,38,red)+label(124,141,'EXPORT MP4',19,paper),
 "https://github.com/HKUDS/DeepTutor":()=>use('book',29,9,159,-8)+use('chat',157,0,116)+label(202,59,'?',26)+rect(211,93,116,47,paper)+label(224,122,'x + 2 = 5',16),
 "https://github.com/3b1b/manim":()=>line('M45 126H319M71 144V12')+many(14,i=>rect(76+i*16,125-94*Math.sin(i*.22),16,94*Math.sin(i*.22),i%2?mid:paper,0,1))+path('M76 125Q185 -63 301 126','none',4,red)+label(248,37,'∫ f(x)',17),
 "https://github.com/anthropics/claude-code":()=>terminal('$ claude','> review changes')+use('spark',222,34,73),
 "https://github.com/anthropics/skills":()=>['PDF','DOCX','PPTX'].map((t,i)=>rotate((i-1)*12,use('doc',35+90*i,9,137)+rect(48+i*90,78,76,31,red)+label(60+i*90,100,t,19,paper),90+i*90,132)).join(''),
 "https://github.com/modelcontextprotocol/servers":()=>line('M62 50H170V120H285M170 82H285')+use('plug',119,24,122,-15)+use('clock',24,14,90)+label(36,128,'UTC')+use('globe',238,20,95)+label(245,133,'UTC +8'),
 "https://github.com/openai/codex":()=>terminal('$ codex','+ 24    − 8')+rect(206,56,116,66,paper)+many(4,i=>wire(217,69+i*12,293+i%2*18,69+i*12,5,i===1?red:mid))+use('check',260,86,64),
 "https://github.com/ChromeDevTools/chrome-devtools-mcp":()=>windowBox(41,20,277,120)+grid(54,49,6,4,(i,j)=>i===j?red:mid)+use('pulse',170,37,102)+use('lens',220,56,100),
 "https://github.com/openai/whisper":()=>bars(38,54,57)+rect(62,99,236,39,ink)+label(77,125,'00:01  Hello world',19,paper),
 "https://github.com/tt-a1i/archify":()=>layers(['DATABASE','SERVICE','CLIENT']),
 "https://github.com/Nutlope/hallmark":()=>label(38,114,'Ag',97)+line('M29 47H185M29 116H185',1,red)+many(8,i=>wire(192,42+i*11,293-i%3*12,42+i*11,i===0?7:2)),
 "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill":()=>windowBox(37,20,195,124)+label(54,93,'Aa',52)+many(4,i=>circle(68+i*33,118,13,[ink,mid,red,paper][i]))+use('slider',192,17,132,7),
 "https://github.com/cathrynlavery/diagram-design":()=>flow('START','IF','YES','NO')+use('pen',62,83,73),
 "https://github.com/Leonxlnx/taste-skill":()=>rotate(-8,use('photo',46,0,158),112,80)+rotate(11,rect(178,14,111,131,paper)+label(194,58,'Art',36)+rect(192,68,80,48,mid)+circle(238,92,19,red),222,82),
 "https://github.com/rasbt/LLMs-from-scratch":()=>layers(['TOKENIZER','ATTENTION','GPT']),
 "https://github.com/jingyaogong/minimind":()=>use('clock',31,26,112,-11)+use('brain',140,12,141)+rect(225,89,90,41,red)+label(241,118,'64M',27,paper),
 "https://github.com/karpathy/nanoGPT":()=>grid(38,26,7,7,(i,j)=>j>i?paper:mid)+line('M171 35q30 119 134 86',5,red)+label(211,62,'GPT',25),
 "https://github.com/karpathy/nanochat":()=>nodes([[23,24,'TO'],[23,65,'KEN'],[23,106,'S']])+line('M114 40L178 80L114 122M114 80H211',3)+use('chat',194,12,145),
 "https://github.com/microsoft/generative-ai-for-beginners":()=>rect(40,21,142,118,paper)+grid(51,40,7,3,(i,j)=>i+j===8?red:mid)+label(57,119,'21 LESSONS')+use('spark',190,7,145),
 "https://github.com/microsoft/ML-For-Beginners":()=>many(40,i=>circle(50+(i*41)%251,33+(i*29)%100,5,((i*41)%251)>((i*29)%100)*2?red:paper))+line('M43 19L307 150',3),
 "https://github.com/datawhalechina/hello-agents":()=>use('bot',40,14,140)+path('M169 18H310V95H207L157 117L169 86Z',paper)+label(183,69,'Hello!',28),
 "https://github.com/mlabonne/llm-course":()=>row('tokens','net','code'),
 "https://github.com/rohitg00/ai-engineering-from-scratch":()=>path('M34 147V111H131V76H228V41H330V147Z',mid)+use('tools',41,27,85)+use('code',137,4,76)+use('cloud',228,1,94),
 "https://github.com/microsoft/ai-agents-for-beginners":()=>use('team',114,15,135)+many(6,i=>circle(42+Math.floor(i/3)*272,36+i%3*44,14,i%2?red:mid))+line('M56 36L117 80L56 124M300 36L242 80L300 124',3),
 "https://github.com/dair-ai/Prompt-Engineering-Guide":()=>flow('PROMPT','RAG','CONTEXT','ANSWER'),
 "https://github.com/openai/openai-cookbook":()=>path('M80 74Q80 155 179 155T279 74Z',red)+rect(68,66,223,16,paper)+label(115,61,'{ API }',32)+line('M245 69l58-59',10)+label(144,117,'&lt;/&gt;',29,paper),
 "https://github.com/microsoft/AI-For-Beginners":()=>grid(56,26,6,4,(i,j)=>[paper,mid,red][(i+j)%3])+label(62,124,'12 WEEKS',17)+use('brain',177,16,131),
 "https://github.com/bojieli/ai-agent-book":()=>use('book',69,28,223)+use('bot',134,3,91)+line('M78 23l37 24M279 23l-40 25',4),
 "https://github.com/GokuMohandas/Made-With-ML":()=>many(3,i=>rotate(i*120,line('M122 50Q180 -15 238 50l-19-4m19 4-5-21',3),180,80))+label(159,92,'ML',33)+use('cloud',232,50,83)+use('chart',37,45,85),
 "https://github.com/ossu/computer-science":()=>path('M40 64L180 12L320 64L180 119Z',ink)+path('M100 89V126Q175 165 255 126V91L180 119Z',red)+label(144,76,'C S',36,paper)+line('M291 75V131',4)+circle(291,131,7,red),
 "https://github.com/trekhleb/javascript-algorithms":()=>line('M60 87H297M60 87Q180 -44 297 87',3)+many(4,i=>rect(39+i*79,63,49,49,i%2?paper:mid)+label(53+i*79,94,['JS','03','05','08'][i],18))+label(102,137,'LINKED LIST',15),
 "https://github.com/VoltAgent/awesome-design-md":()=>shelves(58,29,['IBM','FIGMA','LINEAR','APPLE','SLACK','STRIPE'])+rect(97,66,163,43,ink)+label(114,94,'DESIGN.md',24,paper),
 "https://github.com/excalidraw/excalidraw":()=>rotate(-9,rect(54,36,100,81,paper),100,80)+line('M57 45l94-16 9 80-98 15Z',1)+path('M136 78Q202 14 232 78l-22-6m22 6-4-23','none',3)+circle(264,83,43,mid)+circle(266,85,44,'none',1)+use('pen',90,75,99,32),
 "https://github.com/shadcn-ui/ui":()=>rect(51,22,132,46,ink,15)+label(79,51,'Button',20,paper)+rect(201,22,103,46,red,23)+circle(280,45,19,paper)+rect(51,84,253,49,paper,7)+line('M71 109h213',4)+circle(163,109,14,mid),
 "https://github.com/nexu-io/open-design":()=>windowBox(49,12,265,136)+rect(58,36,41,104,mid)+use('photo',114,32,114)+path('M226 57l35 19-19 5-7 19Z',red)+path('M130 104l-35-19 19-5 7-19Z',ink),
 "https://github.com/bradtraversy/design-resources-for-developers":()=>panels('photo','web','code'),
 "https://github.com/penpot/penpot":()=>path('M56 120C109 -88 258 231 305 35','none',5)+line('M56 120L109 12M258 148L305 35',2,red)+circle(109,12,7,red)+circle(258,148,7,red)+use('pen',111,2,146,16),
 "https://github.com/DavidHDev/react-bits":()=>many(8,i=>rotate(-28+i*8,rect(88+i*16,39,78,78,i===7?red:'none',15),180,80))+label(223,91,'R',32,paper),
 "https://github.com/tldraw/tldraw":()=>many(14,i=>many(6,j=>point(12+i*26,16+j*26)))+rotate(-12,rect(58,24,101,100,mid),111,70)+line('M80 56h60M80 75h44',4)+path('M135 103Q207 145 227 86l-20 9m20-9 3 23','none',4)+use('photo',191,0,130,7),
 "https://github.com/Nutlope/inspo":()=>many(3,i=>windowBox(36+i*35,13+i*15,166,90,[mid,paper,red][i]))+use('photo',120,53,85)+use('lens',190,25,137,-4),
 "https://github.com/joaorrios/awesome-ai-design":()=>panels('grid','spark','motion'),
 "https://github.com/emilkowalski/skills":()=>use('slider',41,19,128)+line('M188 124C235 124 229 33 308 33',4)+circle(240,76,10,red)+wire(187,124,309,124)+wire(187,124,187,33),
 "https://github.com/processing/p5.js":()=>many(41,i=>rotate(i*9,rect(150,11,74,138,i===0?mid:'none',26,1),180,80))+circle(180,80,29,red),
 "https://github.com/guanmo-ai/design-style":()=>strip(106,6,paper)+rect(108,8,144,99,paper)+rect(108,8,144,21,ink)+label(128,89,'DAY',53)+circle(244,71,31,red)+path('M237 54l23 17-23 16Z',paper)
 };
 return function poster(x){
  const key=x.url||x.name;
  if(key==='https://github.com/adobe/leonardo')return '<div class="cover print-original" aria-hidden="true"><img src="data:image/webp;base64,__LEONARDO__" alt=""></div>';
  const n=hashKey(key);
  const [a,b]= (recipes[key]||fallback.find(([test])=>test.test([x.name,x.tags,x.summary].join(' ')))?.[1]||'doc.lens').split('.');
  const color=colors[n%colors.length],v=(n>>>5)%5,angle=(n>>>10)%15-7;
  const vars=color.map((v,i)=>['--ground','--key','--red','--mid','--paperInk'][i]+':'+v).join(';');
  const plate=extras[key]||plates[plateKeys[key]];
  if(plate)return '<div class="cover print-cover" aria-hidden="true"><svg style="'+vars+'" viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice"><rect width="360" height="160" fill="'+ground+'"/>'+plate()+'</svg></div>';
  let scene='';
  const detail=use('ray',279,107,20)+use('ray',293,95,10);
  const rays=rotate(angle,many(4,i=>rotate(i*18,line('M50 1V16',4),50,50)),50,50);
  const marks=(x,y)=>g('translate('+x+' '+y+') scale(.54)',rays);
  const panel=(shape,x,y,w,h)=>g('translate('+x+' '+y+') scale('+(w/100)+' '+(h/100)+')',shape);
  const backdrop=rect(9,10,84,80,paper,5)+line('M10 24H92')+point(17,17)+point(24,17)+point(31,17);
  const wave=(x,y)=>g('translate('+x+' '+y+')',many(4,j=>line('M0 '+(j*7)+'q20-23 42 0t42 0',2)));
  const arrows=many(3,j=>circle(154+j*10,80,2.4,ink,0));
  if(v===0)scene=use('hand',-12,68,128,-12)+use(a,105,13,136,angle-8)+use(b,225,41,85,13)+marks(254,15);
  if(v===1)scene=use(a,47,14,129,angle-9)+use(b,187,26,111,12)+marks(23,24)+detail;
  if(v===2)scene=use(b,40,35,82,-12)+arrows+use(a,172,12,137,angle)+marks(99,12)+wave(-19,126);
  if(v===3)scene=use(a,87,9,143,angle)+use(b,208,45,92,angle+8)+use('hand',-15,59,132,4)+marks(193,11)+detail;
  if(v===4)scene=rotate(-6,panel(backdrop,64,0,219,155)+use(a,82,36,94)+use(b,187,44,77,angle),180,80)+marks(42,16)+detail;
  if(a==='net'||a==='focus'||a==='tokens'){
   const bridges=many(6,j=>path('M94 '+(43+15*j)+'Q'+(124+(n>>>11)%49)+' '+(j*40-16)+' 183 80T300 '+(34+16*j),'none',j===v?5:1.6,j===v?red:ink));
   scene=bridges+use(b,21,43,84,angle)+use(a,118,11,137,-angle)+many(4,j=>rect(274,31+25*j,37,18,[paper,red,mid,ink][(j+v)%4],5))+marks(60,11);
   if(v%2===0)scene=use(a,65,12,139,angle)+use(b,211,35,98,-9)+marks(43,4)+wave(-30,119)+detail;
  }
  if(a==='hill'){
   scene=path('M-4 55Q47 -18 114 87T250 82T378 40V178H-4Z',mid)+path('M-4 55Q47 -18 114 87T250 82T378 40V178H-4Z',dots,0)+many(6,j=>circle(59+j*17,28+Math.round(j*14),5+j, j===v?red:paper,1.7))+use(b,190,10,116,angle)+marks(45,1);
  }
  if(a==='swatch'||a==='slider'){
   scene=use('swatch',110,3,151,angle)+many(5,j=>circle(77,34+j*21,9,[paper,ground,mid,red,ink][j]))+use(b==='swatch'?'slider':b,234,58,81,8)+marks(104,14);
  }
  if(['book','shelf','board'].includes(a)&&v!==0){
   scene=use(a,107,6,150,angle)+use(b,37,30,86,-13)+marks(18,12)+use('pen',249,34,82,-12)+detail;
  }
  if(a==='web'||a==='code'){
   scene=rotate(angle,panel(art[a],43,3,194,159),150,80)+use(b,198,44,112,13)+marks(32,10)+use('ray',301,85,15);
  }
  const bg=[circle(110+n%140,81,69,dots,0)+circle(82+n%195,77,62,mid,0),rotate(-10,rect(77,31,194,99,dots,0,0),180,80),circle(176,79,74,mid,0)+circle(211,81,70,dots,0),rotate(8,rect(67,31,213,96,mid,1,0)+rect(98,44,199,82,dots,0,0),180,80)][(n>>>16)%4];
  return '<div class="cover print-cover" aria-hidden="true"><svg style="'+vars+'" viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice"><rect width="360" height="160" fill="'+ground+'"/>'+bg+scene+'</svg></div>';
 }
})();
