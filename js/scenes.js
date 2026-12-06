/* Ilustrasi sederhana pengganti foto untuk TOEIC Part 1 (SVG, tanpa file gambar). */
window.SCENES = (function(){
  const skin=['#c98b62','#8d5a3b','#e2b48c','#a86f4c'];
  const P=(x,y,shirt,s=0,opt={})=>{ // orang: kepala (x,y), tubuh di bawahnya
    const k=skin[s%4], sit=opt.sit, arm=opt.arm||'down';
    let g=`<g>`;
    if(!sit) g+=`<rect x="${x-7}" y="${y+40}" width="6" height="30" rx="3" fill="#2f3440"/><rect x="${x+1}" y="${y+40}" width="6" height="30" rx="3" fill="#2f3440"/>`;
    g+=`<rect x="${x-11}" y="${y+10}" width="22" height="${sit?28:34}" rx="8" fill="${shirt}"/>`;
    if(arm==='up') g+=`<path d="M${x-9} ${y+16} L${x-16} ${y-6} M${x+9} ${y+16} L${x+16} ${y-6}" stroke="${shirt}" stroke-width="6" stroke-linecap="round"/>`;
    else if(arm==='fwd') g+=`<path d="M${x+8} ${y+16} L${x+26} ${y+24} M${x-6} ${y+18} L${x+20} ${y+28}" stroke="${shirt}" stroke-width="6" stroke-linecap="round"/>`;
    else g+=`<path d="M${x-10} ${y+16} L${x-14} ${y+38} M${x+10} ${y+16} L${x+14} ${y+38}" stroke="${shirt}" stroke-width="6" stroke-linecap="round"/>`;
    g+=`<circle cx="${x}" cy="${y}" r="10" fill="${k}"/><path d="M${x-10} ${y-2} q10 -14 20 0" fill="#2a2522"/></g>`;
    return g;
  };
  const wrap=(bg,inner,label)=>`<svg class="scene" viewBox="0 0 320 200" role="img" aria-label="${label}"><rect width="320" height="200" fill="${bg}"/>${inner}</svg>`;
  return {
    laptop: wrap('#e9eef2',
      `<rect x="0" y="0" width="320" height="120" fill="#dfe7ee"/><rect x="200" y="18" width="80" height="56" fill="#bcd3e6" stroke="#fff" stroke-width="4"/>
       <rect x="40" y="120" width="250" height="10" fill="#8a6a4f"/><rect x="56" y="130" width="8" height="70" fill="#6e5440"/><rect x="266" y="130" width="8" height="70" fill="#6e5440"/>
       ${P(110,70,'#3c7d8f',2,{sit:true,arm:'fwd'})}<rect x="135" y="84" width="58" height="36" rx="3" fill="#2a2f38"/><rect x="139" y="88" width="50" height="28" fill="#8fc3e8"/><rect x="128" y="118" width="74" height="4" fill="#555"/>
       <rect x="230" y="104" width="14" height="16" rx="2" fill="#d6334a"/>`, 'Seorang wanita mengetik di laptop di meja'),
    crane: wrap('#cfe6f2',
      `<rect x="0" y="140" width="320" height="60" fill="#3b7aa0"/><path d="M30 140 h190 l-12 26 h-166z" fill="#2f3440"/>
       <rect x="50" y="116" width="34" height="24" fill="#d6334a"/><rect x="86" y="116" width="34" height="24" fill="#3c7d8f"/><rect x="122" y="116" width="34" height="24" fill="#e0a43a"/><rect x="68" y="92" width="34" height="24" fill="#5a8f3c"/>
       <rect x="240" y="30" width="10" height="160" fill="#e0a43a"/><rect x="160" y="24" width="140" height="10" fill="#e0a43a"/><line x1="190" y1="34" x2="190" y2="70" stroke="#333" stroke-width="2"/>
       <rect x="172" y="70" width="36" height="22" fill="#d6334a"/><path d="M175 70 l15 -10 l15 10" fill="none" stroke="#333" stroke-width="1.5"/>`, 'Derek mengangkat kontainer ke kapal'),
    meeting: wrap('#efe9e1',
      `<rect x="0" y="0" width="320" height="110" fill="#e6ddd0"/>${P(90,62,'#3c7d8f',0,{sit:true})}${P(160,52,'#d6334a',1,{sit:true})}${P(230,62,'#5a8f3c',2,{sit:true})}
       <ellipse cx="160" cy="130" rx="130" ry="32" fill="#8a6a4f"/><ellipse cx="160" cy="126" rx="130" ry="30" fill="#a7825f"/>
       <rect x="120" y="116" width="26" height="16" fill="#fff" transform="rotate(-8 133 124)"/><rect x="190" y="118" width="22" height="14" fill="#fff"/>`, 'Orang-orang duduk mengelilingi meja'),
    shelves: wrap('#ece8df',
      `<rect x="20" y="20" width="160" height="170" fill="none" stroke="#6e5440" stroke-width="6"/><rect x="20" y="75" width="160" height="6" fill="#6e5440"/><rect x="20" y="130" width="160" height="6" fill="#6e5440"/>
       <rect x="30" y="45" width="40" height="30" fill="#c79a62"/><rect x="74" y="50" width="34" height="25" fill="#b88a52"/><rect x="30" y="100" width="44" height="30" fill="#c79a62"/><rect x="80" y="104" width="38" height="26" fill="#b88a52"/><rect x="126" y="100" width="40" height="30" fill="#c79a62"/>
       ${P(235,70,'#3c7d8f',3,{arm:'up'})}<rect x="206" y="34" width="56" height="34" fill="#c79a62" stroke="#8a6a4f"/>`, 'Pria menaruh kotak di rak'),
    cafe: wrap('#f3ede4',
      `<rect x="0" y="150" width="320" height="50" fill="#d8cbb8"/>
       ${[60,160,260].map(x=>`<rect x="${x-34}" y="110" width="68" height="6" fill="#6e5440"/><rect x="${x-3}" y="116" width="6" height="40" fill="#6e5440"/>
       <g fill="#2f3440"><rect x="${x-26}" y="96" width="20" height="5"/><rect x="${x-26}" y="70" width="3" height="26"/><rect x="${x-9}" y="70" width="3" height="26"/>
       <rect x="${x+6}" y="96" width="20" height="5"/><rect x="${x+6}" y="70" width="3" height="26"/><rect x="${x+23}" y="70" width="3" height="26"/></g>`).join('')}
       <rect x="110" y="16" width="100" height="40" rx="4" fill="#fff" stroke="#d8cbb8"/><text x="160" y="42" font-size="14" text-anchor="middle" fill="#888" font-family="sans-serif">CLOSED</text>`, 'Kafe kosong, kursi terbalik di atas meja'),
    bikes: wrap('#e5efe6',
      `<rect x="0" y="150" width="320" height="50" fill="#b9c4b8"/><rect x="0" y="40" width="320" height="8" fill="#9aa79a"/>
       ${[50,120,190,260].map((x,i)=>`<g stroke="${['#d6334a','#3c7d8f','#2f3440','#e0a43a'][i]}" stroke-width="4" fill="none"><circle cx="${x-20}" cy="140" r="16"/><circle cx="${x+20}" cy="140" r="16"/><path d="M${x-20} 140 L${x-4} 112 L${x+14} 112 L${x+20} 140 M${x-4} 112 L${x} 140 L${x+14} 112 M${x-8} 106 h10 M${x+14} 112 l4 -10"/></g>`).join('')}`, 'Sepeda diparkir berjajar')
  };
})();
