/* Parse into an inert template and rebuild only the note editor's supported
   elements. Never transfer original elements or executable attributes. */
function sanitizeNote(html){
  const source=document.createElement('template');source.innerHTML=String(html??'');
  const out=document.createElement('div');
  const allowed=new Set('p div h1 h2 ul ol li b strong i em u s strike mark br blockquote table tbody tr td'.split(' '));
  const discard=new Set('script style iframe frame object embed link meta base template svg math noscript'.split(' '));
  function copy(node,parent){
    if(node.nodeType===3){parent.append(document.createTextNode(node.data));return}
    if(node.nodeType!==1)return;
    const tag=node.localName.toLowerCase();
    if(discard.has(tag)||node.namespaceURI!=='http://www.w3.org/1999/xhtml')return;
    if(!allowed.has(tag)){for(const child of node.childNodes)copy(child,parent);return}
    const el=document.createElement(tag);
    for(const token of ['check','done'])if(node.classList.contains(token))el.classList.add(token);
    for(const child of node.childNodes)copy(child,el);
    parent.append(el);
  }
  for(const child of source.content.childNodes)copy(child,out);
  return out.innerHTML;
}

;
/* Icons from Lucide (lucide.dev), ISC licence. */
const P={
  help:'<circle cx="12" cy="12" r="10"/><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"/><path d="M12 17h.01"/>',
  back:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  menu:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
  more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  chev:'<path d="m9 18 6-6-6-6"/>',
  all:'<path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/>',
  star:'<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
  in:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11"/>',
  bin:'<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  card:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
  grid:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  list:'<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',
  undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"/>',
  redo:'<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"/>',
  pen:'<path d="M13 21h8"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
  hi:'<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',
  er:'<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/><path d="m5.082 11.09 8.828 8.828"/>',
  lasso:'<path d="M3.704 14.467a10 8 0 1 1 3.115 2.375"/><path d="M7 22a5 5 0 0 1-2-3.994"/><circle cx="5" cy="16" r="2"/>',
  shape:'<path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"/><rect x="3" y="14" width="7" height="7" rx="1"/><circle cx="17.5" cy="17.5" r="3.5"/>',
  text:'<path d="M12 4v16"/><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/><path d="M9 20h6"/>',
  tape:'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
  cam:'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',
  img:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  laser:'<path d="M22 14a8 8 0 0 1-8 8"/><path d="M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/><path d="M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1"/><path d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10"/><path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  hand:'<path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
  minus:'<path d="M5 12h14"/>',
  pages:'<path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"/><path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z"/><path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"/>',
  copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  paste:'<path d="M12 14h8"/><path d="M16 4h2a2 2 0 0 1 2 2v2.37"/><path d="m17 17 3-3-3-3"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
  ul:'<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',
  ol:'<path d="M11 5h10"/><path d="M11 12h10"/><path d="M11 19h10"/><path d="M4 4h1v5"/><path d="M4 9h2"/><path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"/>',
  chk:'<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',
  tbl:'<path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/>',
  quote:'<path d="M17 5H3"/><path d="M21 12H8"/><path d="M21 19H8"/><path d="M3 12v7"/>',
  home:'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  clock:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  arch:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  plan:'<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',
  tpl:'<rect width="18" height="7" x="3" y="3" rx="1"/><rect width="9" height="7" x="3" y="14" rx="1"/><rect width="5" height="7" x="16" y="14" rx="1"/>',
  set:'<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/>',
  bak:'<path d="M10 18h.01"/><path d="M12 2v8"/><path d="m15 7-3 3-3-3"/><path d="M6 18h.01"/><rect x="2" y="14" width="20" height="8" rx="2"/>',
  find:'<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  side:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
  shelf:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
  fav:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>',
  sliders:'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  up:'<path d="m18 15-6-6-6 6"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  warn:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  doc:'<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  tag:'<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
  folderplus:'<path d="M12 10v6"/><path d="M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  select:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m16 9-5.5 5.5L8 12"/>',
  zap:'<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>',
  calculator:'<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
  atom:'<circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5"/>',
  flask:'<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"/><path d="M6.453 15h11.094"/><path d="M8.5 2h7"/>',
  book:'<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>',
  briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  receipt:'<path d="M12 17V7"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/>',
  cpu:'<path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
  code:'<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  palette:'<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',
  music:'<path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"/><circle cx="18" cy="16" r="3"/><circle cx="6" cy="19" r="3"/>',
  pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  trophy:'<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"/><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"/><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/>',
  leaf:'<path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"/><path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"/>',
  landmark:'<path d="M10 18v-7"/><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
  ruler:'<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
};

;
/* Satchel core: helpers, preferences, storage, recovery and version history */
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const I=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]||P.folder}</svg>`;
const ib=(a,ic,l,x='')=>`<button class="ic ${x}" data-a="${a}" aria-label="${l}" title="${l}">${I(ic)}</button>`;
const FC=['#ff8f8f','#ffb35c','#ffdc2e','#86dd9a','#6fd6e6','#8fb4ff','#c3a2ff','#ff9fd2','#c9ccd9'];
const FI=['folder','calculator','ruler','atom','flask','book','briefcase','receipt','cpu','code','landmark','globe','leaf','palette','music','trophy'];
const PC=['ink','#1f35d8','#d42434','#0b8a4b','#e8720c','#7a35d1','#0b86a8','#ffffff'],HC=['#ffe100','#7dff6b','#5fe3ff','#ff8ad1','#ffab4a','#b99bff'];
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('satchel_'+k));localStorage.setItem('satchel_'+k,JSON.stringify(v))}catch{return null}};
const S0={tool:'pen',pk:'fountain',pc:'ink',pw:4,hc:HC[0],hw:26,ek:'stroke',ew:24,sc:'ink',sw:4,tc:'#ffb35c',xc:'ink',xs:26,finger:true,sawPen:false,paper:'ruled',tone:'white',
  sort:'m',lib:'grid',thumb:160,theme:'dark',accent:'#ffd43b',font:'Inter',scale:100,dense:false,motion:true,side:null,sideW:264,
  dtype:'ink',press:true,smooth:0,dfont:'Inter',dsize:18,dline:1.6,limit:60,recent:[],tfav:[],trec:[],keys:{},dash:null,backup:0,tour:{}};
const S={...S0,...(ls('prefs')||{})};
const keep=()=>ls('prefs',S);
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;try{t.hidePopover()}catch{}try{t.showPopover()}catch{}clearTimeout(tt);tt=setTimeout(()=>{try{t.hidePopover()}catch{}},3200)};
const day=(t=Date.now())=>{const d=new Date(t);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const when=t=>{const d=new Date(t),n=new Date();return day(t)===day()?d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}):d.toLocaleDateString([],{day:'numeric',month:'short',year:d.getFullYear()===n.getFullYear()?undefined:'numeric'})};

/* ---------- look ---------- */
const FONTS={Inter:'Inter',Figtree:'Figtree',Lexend:'Lexend','Atkinson Hyperlegible':'Atkinson Hyperlegible',Lora:'Lora',System:'system-ui'};
const ACC={Yellow:'#ffd43b',Mint:'#5eead4',Sky:'#7dd3fc',Coral:'#ff9b85',Violet:'#c4b5fd',Lime:'#bef264'};
function look(){
  const r=document.documentElement,sys=r.dataset.theme==='light'||(r.dataset.theme!=='dark'&&matchMedia('(prefers-color-scheme:light)').matches)?'light':'dark';
  const t=S.theme==='system'?sys:S.theme;if(r.dataset.look!==t)r.dataset.look=t;
  r.style.setProperty('--acc',S.accent);r.style.setProperty('--ui',`"${FONTS[S.font]||'Inter'}"`);r.style.fontSize=S.scale+'%';
  r.style.setProperty('--dfont',`"${FONTS[S.dfont]||'Inter'}"`);r.style.setProperty('--dsize',S.dsize+'px');r.style.setProperty('--dline',S.dline);
  r.classList.toggle('dense',S.dense);r.classList.toggle('still',!S.motion);
}
look();matchMedia('(prefers-color-scheme:light)').addEventListener('change',look);
new MutationObserver(look).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

/* ---------- on-device database, same calls as the account one ---------- */
async function deviceDB(){
  let idb=null;const M=new Map(),subs=new Set();
  try{idb=await new Promise((y,n)=>{const q=indexedDB.open('satchel-pwa-v1',1);q.onupgradeneeded=()=>['docs','files','drafts'].forEach(s=>q.result.createObjectStore(s));q.onsuccess=()=>y(q.result);q.onerror=()=>n(q.error);q.onblocked=()=>n(Error('blocked'));setTimeout(()=>n(Error('timeout')),5000)})}catch{idb=null}
  const run=(st,mode,f)=>new Promise((y,n)=>{if(!idb)return n(Error('No device storage'));const t=idb.transaction(st,mode),q=f(t.objectStore(st));t.oncomplete=()=>y(q?.result);t.onerror=t.onabort=()=>n(t.error||Error('Storage failed'))});
  const all=async st=>{if(!idb)return[];const o=[];await new Promise((y,n)=>{const q=idb.transaction(st).objectStore(st).openCursor();q.onsuccess=()=>{const c=q.result;if(!c)return y();o.push([c.key,c.value]);c.continue()};q.onerror=()=>n(q.error)});return o};
  for(const[k,v]of await all('docs').catch(()=>[]))M.set(k,v);
  const files=new Map(await all('files').catch(()=>[]));
  const snap=(p,b)=>({id:p.split('/').pop(),exists:!!b,data:()=>b,metadata:{fromCache:false}}),tell=()=>subs.forEach(f=>f());
  const wr=async(p,b)=>{if(idb)await run('docs','readwrite',s=>b?s.put(b,p):s.delete(p)).catch(e=>{throw{code:/quota/i.test(e?.name)?'quota_exceeded':'unavailable',message:e?.message}});b?M.set(p,b):M.delete(p);setTimeout(tell)};
  const doc=p=>({id:p.split('/').pop(),get:async()=>snap(p,M.get(p)),set:b=>wr(p,JSON.parse(JSON.stringify(b))),delete:()=>wr(p,null)});
  const col=(p,w)=>{const read=()=>{const n=p.length+1,docs=[];for(const[k,v]of M)if(k.startsWith(p+'/')&&!k.slice(n).includes('/')&&(!w||v[w[0]]===w[1]))docs.push(snap(k,v));return{docs,size:docs.length,metadata:{fromCache:false}}};
    return{doc:i=>doc(p+'/'+i),where:(a,_,b)=>col(p,[a,b]),get:async()=>read(),onSnapshot:f=>{const g=()=>f(read());subs.add(g);setTimeout(g);return()=>subs.delete(g)}}};
  const urls=new Map();
  return{ok:!!idb,doc,collection:p=>col(p),
    assets:{device:true,upload:async b=>{const id='L'+uid();if(idb)await run('files','readwrite',s=>s.put(b,id));files.set(id,b);return{id}},delete:async id=>{files.delete(id);if(idb)await run('files','readwrite',s=>s.delete(id))}},
    blob:id=>files.get(id),url:id=>{const b=files.get(id);if(!b)return'';if(!urls.has(id))urls.set(id,URL.createObjectURL(b));return urls.get(id)},
    draft:(k,v)=>run('drafts','readwrite',s=>v?s.put(v,k):s.delete(k)).catch(()=>{}),drafts:()=>all('drafts').catch(()=>[])};
}

/* ---------- store: one document per note, folder, page, exam or month of activity ---------- */
let db,assets,dl,me,dev,mode='',ready=false,mem=false,failed=false,savedAt=0;
const notes=new Map(),folders=new Map(),events=new Map(),acts=new Map(),pend=new Map(),busy=new Set(),born=new Set(),made=new Set();
const base=()=>`data/users/${me}`,meta=id=>db.doc(`${base()}/${id}`),pcol=()=>db.collection(`${base()}/lists/pages`),vcol=()=>db.collection(`${base()}/lists/versions`);
const refOf=k=>k[0]==='p'?pcol().doc(k.slice(2)):k[0]==='v'?vcol().doc(k.slice(2)):meta(k.slice(2));
const srcOf=a=>/^data:image\//.test(a)?a:dev?.url(a)||'';
/* a pending value is a function returning the body, or null to delete */
const put=(k,f,ms=700)=>{const o=pend.get(k);clearTimeout(o?.t);const e={f,t:0,u:Date.now()};pend.set(k,e);e.t=setTimeout(()=>push(k),ms);stat()};
async function push(k){
  const e=pend.get(k);if(!e)return stat();
  if(!db||busy.has(k)){clearTimeout(e.t);e.t=setTimeout(()=>push(k),500);return}
  busy.add(k);
  try{
    const b=e.f&&{...e.f(),u:e.u},dk=me+' '+k;
    /* keep a copy on this device until the account has confirmed the save */
    if(mode==='account'&&b&&k[0]!=='v')dev?.draft(dk,b);
    b?await refOf(k).set(b):await refOf(k).delete();
    if(pend.get(k)===e)pend.delete(k);
    if(mode==='account')dev?.draft(dk,null);
    failed=false;savedAt=Date.now();
  }catch(x){
    if(k[0]==='v'){pend.delete(k)}
    else{failed=true;if(x?.code==='quota_exceeded')toast('Your notes storage is full. Empty the bin to make room.');clearTimeout(e.t);if(pend.get(k)===e)e.t=setTimeout(()=>push(k),6000)}
  }
  busy.delete(k);stat();
}
const flush=()=>{for(const[k,e]of pend){clearTimeout(e.t);push(k)}};
const settle=async()=>{flush();for(let i=0;i<60&&(pend.size||busy.size);i++)await new Promise(r=>setTimeout(r,150));return!pend.size};
addEventListener('visibilitychange',()=>{if(document.hidden){if(cur&&!born.has(cur.id))thumb();flush()}});addEventListener('pagehide',flush);
const saveWord=()=>mode==='none'?'Not saving':failed?'Not saved, retrying':pend.size?'Saving…':savedAt?'Saved '+when(savedAt):mode?'Saved':'';
const stat=()=>{const s=$('#st');if(s){s.textContent=saveWord();s.className=failed||mode==='none'?'bad':''}const f=$('#foot');if(f){f.textContent=(mode==='device'?'On this device. ':'')+saveWord();f.className=failed||mode==='none'?'bad':''}};
const saveN=(n,edit)=>{if(edit)n.m=Date.now();if(born.delete(n.id)&&cur===n)pgs.forEach(savePg);put('m:'+n.id,()=>{const{id,...b}=n;return JSON.parse(JSON.stringify(b))})};
const saveF=f=>put('m:'+f.id,()=>{const{id,...b}=f;return b},100);
const label=n=>n.title?.trim()||(n.txt||'').split('\n').map(s=>s.trim()).find(s=>s.length>1)?.slice(0,70)||(n.t==='ink'?`${PAPERS[n.paper]||'Notebook'}, ${new Date(n.c).toLocaleDateString([],{day:'numeric',month:'short'})}`:'Untitled note');

/* ---------- version history: the page as it was before each spell of editing ---------- */
const stateOf=p=>({items:p.items,html:p.html,paper:p.paper,tone:p.tone,bg:p.bg,h:p.h});
function keepVersion(p){
  const o=p.prev,now=Date.now();p.prev=stateOf(p);
  if(!o||!(o.items.length||o.html)||now-(p.vt||0)<6e5)return;
  p.vt=now;const n=p.n,id=p.id;put('v:'+uid(),()=>({p:id,n,at:now,html:o.html||'',paper:o.paper||'',tone:o.tone||'',bg:o.bg||'',h:o.h||1414,items:o.items.map(packI)}),1500);
  vcol&&db&&vcol().where('p','==',id).get().then(q=>q.docs.map(d=>[d.id,d.data().at]).sort((a,b)=>b[1]-a[1]).slice(5).forEach(([i])=>put('v:'+i,null,50))).catch(()=>{});
}
async function versionsDlg(p){
  dlg('<h2>Earlier versions</h2><p>Looking…</p>');let L;
  try{await settle();L=(await vcol().where('p','==',p.id).get()).docs.map(d=>d.data()).sort((a,b)=>b.at-a.at)}catch{return dlg('<h2>Earlier versions</h2><p>These couldn\'t be loaded just now.</p><div class="end"><button class="btn" data-d="x">Close</button></div>')}
  dlg(`<h2>Earlier versions</h2>${L.length?'<p>Each one is the page as it was before you started changing it. Restoring keeps your current page as a version too.</p>':'<p>There are none yet. Satchel keeps up to six older copies of a page as you edit it.</p>'}<div class="vers">${L.map((v,i)=>`<button data-d="v" data-i="${i}">${cur.t==='ink'?`<canvas width="320" height="${Math.round(.32*(v.h||1414))}"></canvas>`:`<span class="vt">${esc(new DOMParser().parseFromString(v.html,'text/html').body.textContent.slice(0,260))}</span>`}<b>${new Date(v.at).toLocaleString([],{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}</b></button>`).join('')}</div><div class="end"><button class="btn" data-d="x">Close</button></div>`,{v(b){
    const v=L[b.dataset.i];D.close();p.vt=0;
    if(cur.t==='doc'){p.html=v.html;docP.innerHTML=clean(v.html);sv()}else{desel();Object.assign(p,{paper:v.paper,tone:v.tone,bg:v.bg,h:v.h});change(p,v.items.map(openI));size()}
    toast('Earlier version restored')}},1);
  if(cur.t==='ink')D.querySelectorAll('.vers canvas').forEach((c,i)=>drawPg(c.getContext('2d'),{...L[i],items:L[i].items.map(openI)},320));
}

/* ---------- compact strokes ---------- */
const A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',R64={};[...A64].forEach((c,i)=>R64[c]=i);
const enc=p=>{let s='',l=[0,0,0];for(let i=0;i<p.length;i++){const v=Math.round(p[i]*(i%3===2?20:4));let n=v-l[i%3];l[i%3]=v;n=n<0?-n*2-1:n*2;do{let d=n&31;n>>>=5;if(n)d|=32;s+=A64[d]}while(n)}return s};
const dec=s=>{const o=[],l=[0,0,0];let n=0,sh=0;for(const c of s){const d=R64[c];n|=(d&31)<<sh;sh+=5;if(!(d&32)){const v=n&1?-(n+1)/2:n/2,j=o.length%3;l[j]+=v;o.push(l[j]/(j===2?20:4));n=0;sh=0}}return o};
const packI=it=>{if(it.t!=='s')return it;it.e??=enc(it.p);const{e,p,...r}=it;return{...r,p:e}};
const openI=it=>it.t==='s'?{...it,p:dec(it.p),e:it.p}:{...it};
const sizeI=a=>a.reduce((n,it)=>n+(it.t==='s'?(it.e??=enc(it.p)).length+80:JSON.stringify(it).length+10),0);

/* ---------- boot ---------- */
const start=async h=>{
  render();
  if(h?.pend)h.pend.forEach(([k,b])=>put(k,b&&(()=>b),1500));
  const slow=setTimeout(()=>{if(!ready)say('Still opening your saved notes. Please wait.')},10000);
  dev=await deviceDB();
  me='local';db=dev;assets=dev.assets;mode=dev.ok?'device':'none';
  if(mode==='none')say('Nothing is being saved. This browser is blocking storage, so download a backup before you close Satchel.',['Back up now','backup']);
  if(mode==='account')recover();
  let first=true;
  db.collection(base()).onSnapshot(q=>{
    const seen=new Set();
    q.docs.forEach(d=>{seen.add(d.id);if(pend.has('m:'+d.id))return;const b={...JSON.parse(JSON.stringify(d.data())),id:d.id},m={f:folders,e:events,a:acts}[b.k];if(m)m.set(d.id,b);else if(b.k==='n'){if(cur?.id===d.id){for(const k in cur)if(!(k in b))delete cur[k];Object.assign(cur,b)}else notes.set(d.id,b)}});
    if(!q.metadata.fromCache)for(const m of[notes,folders,events,acts])for(const id of m.keys())if(!seen.has(id)&&!born.has(id)&&!pend.has('m:'+id)&&!busy.has('m:'+id))m.delete(id);
    if(!q.metadata.fromCache||q.size){if(!ready){ready=true;clearTimeout(slow);if(mode!=='none')say('');tellMode()}}
    if(!cur)render();
    if(first&&ready){first=false;if(h?.open&&notes.has(h.open)&&!cur)openNote(h.open);else if(!h?.pend?.length)offerTour()}
  },()=>{clearTimeout(slow);say('Your saved notes can\'t be reached right now. Close the page and open it again.')});
};
/* put back anything that was written but never confirmed, unless a newer copy is already saved */
async function recover(){
  let n=0;for(const[dk,b]of await dev.drafts()){const[w,k]=dk.split(' ');if(w!==me)continue;try{const s=await refOf(k).get(),o=s.exists?s.data():null;if(!pend.has(k)&&(!o||(b.u||0)>(o.u||0))){put(k,()=>b,200);n++}else dev.draft(dk,null)}catch{}}
  if(n)toast('Recovered changes that hadn\'t finished saving');
}
function tellMode(){
  if(mode==='device'){if(!S.hush)say('Your notes save on this device only. They won\'t show up anywhere else, so keep a backup.',['Back up now','backup'])}
  else if(mode==='account'&&!ls('moved')){const n=dev.collection('data/users/local');n.get().then(q=>{const c=q.docs.filter(d=>d.data().k==='n').length;if(c)say(`${c} note${c>1?'s were':' was'} saved on this device before you signed in.`,['Copy to my account','movein'])})}
}
const say=(m,b)=>{const e=$('#note');e.innerHTML=m?`${I('warn')}<span>${esc(m)}</span>${b?`<button class="btn" data-a="${b[1]}">${b[0]}</button>`:''}${b&&b[1]==='backup'&&mode!=='none'?ib('hush','x','Hide this message'):''}`:'';e.hidden=!m};

;
/* Satchel library: sidebar, dashboard, note lists, folders, menus and dialogs */
let view={k:'home'},openF=new Set(ls('open')||[]),picking=false,picked=new Set(),capN=120;
const kids=p=>[...folders.values()].filter(f=>(folders.has(f.p)?f.p:'')===(p||'')).sort((a,b)=>(!!b.fav-!!a.fav)||a.name.localeCompare(b.name));
const under=id=>{const s=new Set([id]);const go=i=>kids(i).forEach(f=>{if(!s.has(f.id)){s.add(f.id);go(f.id)}});go(id);return s};
const countIn=(id,L=live())=>{const u=under(id);return L.filter(n=>u.has(n.f)).length};
const every=()=>[...notes.values()].filter(n=>!n.x&&!born.has(n.id)),live=()=>every().filter(n=>!n.ar);
const tagsOf=n=>[...new Set([...(n.tags||[]),...((n.txt||'')+' '+n.title).match(/#[\p{L}][\p{L}\d_-]*/gu)?.map(t=>t.slice(1).toLowerCase())||[]])];
const chain=id=>{const o=[];let f=folders.get(id),g=0;while(f&&g++<20){o.unshift(f);f=folders.get(f.p)}return o},pathOf=id=>chain(id).map(f=>f.name).join(' / ');
const pagesN=n=>n.t==='ink'?n.pages?.length||1:1;
const NAMES={home:'Home',all:'All notes',recent:'Recent',pin:'Pinned',un:'Unfiled',arch:'Archive',study:'Flashcards',plan:'Planner',tpl:'Templates',bin:'Bin',set:'Settings',help:'Help'};
const lists={all:()=>live(),recent:()=>live(),pin:()=>live().filter(n=>n.pin),un:()=>live().filter(n=>!folders.has(n.f)),arch:()=>every().filter(n=>n.ar),bin:()=>[...notes.values()].filter(n=>n.x),f:()=>live().filter(n=>n.f===view.id),tag:()=>live().filter(n=>tagsOf(n).includes(view.id))};

function nav(){
  const L=live(),on=(k,id)=>view.k===k&&view.id===id?'on':'',due=dueOf(L).length,soon=openTasks().length;
  const r=(k,ic,c,drop)=>`<div class="row ${on(k)}" ${drop!=null?`data-drop="${drop}"`:''}><button data-a="go" data-k="${k}" title="${NAMES[k]}" ${on(k)?'aria-current="page"':''}>${I(ic)}<span class="n">${NAMES[k]}</span>${c?`<small>${c}</small>`:''}</button></div>`;
  const tree=(p,d)=>kids(p).map(f=>{const ch=kids(f.id).length,op=openF.has(f.id),i=esc(f.id);return`<div class="row ${on('f',f.id)}" draggable="true" data-fid="${i}" data-drop="${i}" style="--d:${Math.min(d,5)}"><button data-a="go" data-k="f" data-id="${i}" title="${esc(f.name)}"><span class="fi" style="color:${esc(f.c)}">${I(f.ic||'folder')}</span><span class="n">${esc(f.name)}</span>${f.fav?`<span class="fv">${I('fav')}</span>`:''}<small>${countIn(f.id,L)||''}</small></button>${ch?`<button class="tw ${op?'op':''}" data-a="twist" data-id="${i}" aria-expanded="${op}" aria-label="${op?'Close':'Open'} ${esc(f.name)}">${I('chev')}</button>`:''}</div>${ch&&op?tree(f.id,d+1):''}`}).join('');
  const tags=[...new Set(L.flatMap(tagsOf))].sort(),top=$('#nav').scrollTop;
  $('#nav').innerHTML=`${r('home','home')}${r('all','all',L.length)}${r('recent','clock')}${r('pin','star',L.filter(n=>n.pin).length)}${r('un','in',L.filter(n=>!folders.has(n.f)).length,'')}
<h2>Study</h2>${r('study','card',due)}${r('plan','plan',soon)}
<h2>Workspace${ib('newfolder','plus','New folder')}</h2>${tree('',0)}${r('tpl','tpl')}
${tags.length?`<div class="tags">${tags.map(t=>`<button class="tag ${on('tag',t)}" data-a="go" data-k="tag" data-id="${esc(t)}">#${esc(t)}</button>`).join('')}</div>`:''}
<h2>System</h2>${r('arch','arch',every().length-L.length,'arch')}${r('bin','bin',lists.bin().length,'bin')}${r('set','set')}${r('help','help')}`;
  $('#nav').scrollTop=top;
}
const coverOf=n=>{const c=n.cv?.c||folders.get(n.f)?.c||'#8fb4ff',own=n.cv?.on||S.lib==='shelf';return`<span class="cov ${own?'own':''}" style="--c:${esc(c)}">${own?`<span class="ci">${I(n.cv?.i||folders.get(n.f)?.ic||(n.t==='doc'?'doc':'all'))}</span><em>${esc(label(n))}</em>`:n.th&&/^data:image\//.test(n.th)?`<img src="${esc(n.th)}" alt="" draggable="false" loading="lazy">`:`<span class="tx">${esc((n.txt||'').slice(0,320))}</span>`}${n.pin?`<span class="pin">${I('star')}</span>`:''}</span>`};
const card=n=>{const i=esc(n.id),t=esc(label(n)),k=picked.has(n.id);return`<div class="nc ${k?'pk':''}" draggable="${!picking}" data-id="${i}"><button class="op" data-a="${picking?'pick':view.k==='bin'?'nmenu':'open'}" data-id="${i}" ${picking?`aria-pressed="${k}"`:''}>${coverOf(n)}<b>${t}</b><small>${when(view.k==='recent'?n.o||n.m:n.m)}${n.t==='ink'?`, ${pagesN(n)} page${pagesN(n)>1?'s':''}`:''}${view.k!=='f'&&folders.has(n.f)?', '+esc(folders.get(n.f).name):''}</small>${n.ds?`<small class="ds">${esc(n.ds)}</small>`:''}</button>${picking?`<span class="ck">${k?I('check'):''}</span>`:`<button class="ic mo" data-a="nmenu" data-id="${i}" aria-label="Options for ${t}">${I('more')}</button>`}</div>`};
const SORTS={m:'Last edited',c:'Date created',t:'Name',s:'Subject',o:'Recently opened',p:'Page count'};
const order2=L=>L.sort((a,b)=>view.k==='recent'?(b.o||b.m)-(a.o||a.m):(!!b.pin-!!a.pin)||(S.sort==='t'?label(a).localeCompare(label(b),undefined,{numeric:true}):S.sort==='s'?(pathOf(a.f)||'~').localeCompare(pathOf(b.f)||'~')||b.m-a.m:S.sort==='p'?pagesN(b)-pagesN(a):(b[S.sort]||b.m)-(a[S.sort]||a.m)));
const grid=L=>`<div class="${S.lib==='list'?'lst':S.lib==='shelf'?'shf':''}"><div class="grid" style="--t:${S.thumb/16}rem">${L.slice(0,capN).map(card).join('')}</div>${L.length>capN?`<button class="btn" data-a="morenotes">Show ${Math.min(120,L.length-capN)} more</button>`:''}</div>`;
const EMPTY={bin:['bin','The bin is empty','Notes you delete wait here until you empty it.'],pin:['star','Nothing pinned yet','Open a note\'s options and choose Pin to top to keep it here.'],un:['in','Everything is filed','Notes that aren\'t in a folder show up here.'],arch:['arch','Nothing archived','Archive a finished note to hide it from your lists without deleting it.'],tag:['tag','No notes use this tag','Add tags from a note\'s options.'],f:['folder','This folder is empty','Notes you make here are filed here automatically.'],all:['all','No notes yet','Make your first one.'],recent:['clock','Nothing opened yet','Notes you open show up here, newest first.']};
const blankMsg=k=>{const[i,t,p]=EMPTY[k];return`<div class="empty">${I(i)}<h3>${t}</h3><p>${p}</p>${/^(f|all|recent)$/.test(k)?`<button class="btn pri" data-a="new">${I('plus')}New note</button>`:''}</div>`};

function render(){
  if(view.k==='f'&&!folders.has(view.id)&&ready)view={k:'all'};
  nav();stat();
  const f=folders.get(view.id),isList=!!lists[view.k];
  $('#ttl').innerHTML=view.k==='f'?`<nav aria-label="Folder path">${chain(view.id).slice(0,-1).map(x=>`<button data-a="go" data-k="f" data-id="${esc(x.id)}">${esc(x.name)}</button>${I('chev')}`).join('')}</nav><span>${esc(f?.name)}</span>`:`<span>${esc(view.k==='tag'?'#'+view.id:NAMES[view.k])}</span>`;
  document.body.classList.toggle('picking',picking);
  $('#bar2').hidden=!isList||!ready;
  if(isList)$('#bar2').innerHTML=picking?`<b>${picked.size} selected</b><span class="sp"></span>${view.k==='bin'?`<button class="btn" data-a="bulk" data-b="back" ${picked.size?'':'disabled'}>Put back</button><button class="btn bad" data-a="bulk" data-b="kill" ${picked.size?'':'disabled'}>Delete forever</button>`:[['move','Move'],['pin','Pin'],['arch',view.k==='arch'?'Unarchive':'Archive'],['bin','Move to bin']].map(([b,l])=>`<button class="btn ${b==='bin'?'bad':''}" data-a="bulk" data-b="${b}" ${picked.size?'':'disabled'}>${l}</button>`).join('')}<button class="btn" data-a="pickall">Select all</button><button class="btn pri" data-a="pickoff">Done</button>`
    :`${view.k==='f'?`<button class="btn" data-a="subf">${I('folderplus')}Subfolder</button><button class="btn" data-a="editf">${I('pencil')}Edit</button>`:''}${view.k==='bin'&&lists.bin().length?'<button class="btn bad" data-a="emptybin">Empty bin</button>':''}<span class="sp"></span>${view.k==='recent'?'':`<select id="srt" aria-label="Sort notes">${Object.entries(SORTS).map(([k,l])=>`<option value="${k}" ${S.sort===k?'selected':''}>${l}</option>`).join('')}</select>`}<button class="ic" data-a="pickon" aria-label="Select several notes" title="Select several notes">${I('select')}</button><div class="seg" role="group" aria-label="Layout">${[['grid','Grid'],['list','List'],['shelf','Bookshelf']].map(([k,l])=>`<button class="${S.lib===k?'on':''}" data-a="lib" data-v="${k}" aria-pressed="${S.lib===k}" aria-label="${l}" title="${l}">${I(k)}</button>`).join('')}</div>${S.lib==='list'?'':`<input type="range" id="tsz" min="110" max="260" step="10" value="${S.thumb}" aria-label="Cover size">`}`;
  if(document.activeElement?.closest?.('#list')&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
  let h='';
  if(!ready)h='<div class="skel">'+'<i></i>'.repeat(6)+'</div>';
  else if(view.k==='home')h=homeView();else if(view.k==='study')h=studyView();else if(view.k==='plan')h=planView();else if(view.k==='set')h=setView();else if(view.k==='tpl')h=tplView();else if(view.k==='help')h=helpView();
  else{
    const L=order2(lists[view.k]()),fs=view.k==='all'?kids(''):view.k==='f'?kids(view.id):[];
    if(view.k==='f'&&f?.ds)h+=`<p class="lead">${esc(f.ds)}</p>`;
    if(fs.length)h+=`<div class="fgrid">${fs.map(foldCard).join('')}</div>`;
    h+=L.length?grid(L):fs.length&&view.k==='f'?'':blankMsg(view.k);
  }
  $('#list').innerHTML=h;
  if(view.k==='tpl')drawTpl();
}
const foldCard=x=>{const c=countIn(x.id),i=esc(x.id);return`<button class="fold" draggable="true" data-fid="${i}" data-drop="${i}" data-a="go" data-k="f" data-id="${i}" style="--c:${esc(x.c)}"><span class="fi">${I(x.ic||'folder')}</span><b>${esc(x.name)}</b><small>${c} note${c===1?'':'s'}</small></button>`};
const go=v=>{view=v;picking=false;picked.clear();capN=120;drawer(false);render();$('#list').scrollTop=0};

/* ---------- home ---------- */
const WID={cont:'Continue editing',today:'Today',folders:'Subjects',recent:'Recent notes',exams:'Coming up',week:'This week\'s study',subj:'Subject progress',pins:'Pinned notes'};
const OFF=['exams','week','subj','pins'];
/* a layout someone has already customised keeps its order and choices; new parts slot in after the ones above them */
const dash=()=>{const d=(S.dash||[]).filter(w=>WID[w.id]).map(w=>({...w})),ids=Object.keys(WID);ids.forEach((id,i)=>{if(d.some(w=>w.id===id))return;const p=d.findIndex(w=>w.id===ids[i-1]);d.splice(p<0?(i?d.length:0):p+1,0,{id,on:!OFF.includes(id)})});return d};
const lastUsed=()=>live().sort((a,b)=>(b.o||b.m)-(a.o||a.m)),featured=()=>dash().find(w=>w.id==='cont').on?lastUsed()[0]:null;
const nextExam=()=>[...events.values()].filter(e=>e.t==='exam'&&e.date>=day()).sort((a,b)=>a.date.localeCompare(b.date))[0];
const mini=L=>`<div class="strip">${L.map(card).join('')}</div>`;
const wid={
  cont:()=>{const n=featured();if(!n)return'';const f=folders.get(n.f);return`<button class="cont" data-a="open" data-id="${esc(n.id)}"><span class="ct" style="--c:${esc(f?.c||'#8fb4ff')}">${I(n.t==='doc'?'doc':'pen')}</span><span class="cn"><b>${esc(label(n))}</b><small>${esc(pathOf(n.f)||'Unfiled')}</small></span><span class="btn">Open note</span></button>`},
  today:()=>{const d=dueOf(live()).length,T=openTasks().filter(e=>e.date<=day()),x=nextExam(),nx=x?`<button class="nx" data-a="go" data-k="plan">Next exam: ${esc(x.title)}, ${away(x.date).toLowerCase()}</button>`:'';if(!d&&!T.length)return`<p class="dim">Nothing due.</p>${nx}`;return`${d?`<div class="line">${I('card')}<span>${d} flashcard${d>1?'s':''} due</span><button class="btn" data-a="study">Study</button></div>`:''}${T.map(evRow).join('')}${nx}`},
  folders:()=>{const L=kids('');return L.length?`<div class="fgrid">${L.map(foldCard).join('')}</div>`:'<button class="btn" data-a="newfolder">Add a subject folder</button>'},
  exams:()=>{const L=[...events.values()].filter(e=>!e.done&&(e.date>day()||e.t==='exam'&&e.date===day())).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,5);return(L.length?L.map(evRow).join(''):'<p class="dim">Add your exams and assignments to see a countdown.</p>')+'<div class="acts"><button class="btn" data-a="addev" data-t="exam">Add exam</button><button class="btn" data-a="addev" data-t="task">Add assignment</button></div>'},
  week:()=>{const w=weekAct(),m=Math.max(30,...w.map(d=>d.min)),t=w.reduce((a,d)=>a+d.min,0),c=w.reduce((a,d)=>a+d.c,0);return`<p class="big">${dur(t)}</p><p class="dim">in notes over the last 7 days${c?`, ${c} card${c>1?'s':''} reviewed`:''}</p>${t?`<div class="bars">${w.map(d=>`<div title="${dur(d.min)}"><i style="height:${d.min?Math.max(4,d.min/m*100):0}%"></i><span>${d.l}</span></div>`).join('')}</div>`:''}`},
  subj:()=>{const L=kids('').map(f=>{const u=under(f.id),c=live().filter(n=>u.has(n.f)).flatMap(n=>n.cards||[]);return{f,t:c.length,k:c.filter(x=>norm(x).iv>=7).length}}).filter(x=>x.t);return L.length?`<p class="dim">Cards you've remembered well enough to wait a week or more.</p>`+L.map(x=>`<div class="prog"><span>${esc(x.f.name)}</span><small>${x.k} of ${x.t}</small><i><u style="width:${x.k/x.t*100}%;background:${esc(x.f.c)}"></u></i></div>`).join(''):'<p class="dim">Add flashcards to notes in a subject folder to see how many you know.</p>'},
  recent:()=>{const x=featured(),L=lastUsed().filter(n=>n!==x).slice(0,6);return L.length?`<div class="lst"><div class="grid">${L.map(card).join('')}</div></div>`:''},
  pins:()=>{const L=live().filter(n=>n.pin).slice(0,8);return L.length?mini(L):''}};
function homeView(){
  if(!notes.size&&!folders.size)return`<div class="start"><h3>Your satchel is empty</h3><p>Tap Create to start your first note, or set up a folder for each subject first.</p><label for="subs">Subject folders</label><p class="dim">Edit this list, then add them all at once.</p><textarea id="subs" class="fld" rows="4">Mathematics, Additional Mathematics, Physics, Chemistry, Principles of Accounts, Principles of Business, Information Technology, English Literature, Computer Science</textarea><div class="acts"><button class="btn" data-a="seed">Add these folders</button><button class="btn" data-a="restore">Restore a backup</button></div></div>`;
  const old=S.backup?Math.floor((Date.now()-S.backup)/864e5):null,nag=(old===null||old>14)&&live().length>4;
  return`${S.tour.seen?'':`<div class="nag">${I('help')}<span>New: short lessons that show you how Satchel works.</span><button class="btn" data-a="tour" data-k="home">Start</button>${ib('tourhide','x','Hide this')}</div>`}${nag?`<div class="nag">${I('bak')}<span>${old===null?'You haven\'t made a backup yet.':`Your last backup was ${old} days ago.`}</span><button class="btn" data-a="backup">Back up now</button></div>`:''}<div class="dash">${dash().filter(w=>w.on).map(w=>{const b=wid[w.id]();return b?`<section class="w-${w.id}"><h3>${WID[w.id]}${w.id==='recent'?'<button class="lk" data-a="go" data-k="recent">See all</button>':''}</h3>${b}</section>`:''}).join('')}</div><button class="btn" data-a="dashedit">${I('sliders')}Customise Home</button>`;
}
function dashDlg(){const d=dash();dlg(`<h2>Customise Home</h2><div>${d.map((w,i)=>`<div class="line"><label class="tg"><input type="checkbox" data-i="${i}" ${w.on?'checked':''}><span>${WID[w.id]}</span></label><button class="ic" data-d="mv" data-i="${i}" data-s="-1" ${i?'':'disabled'} aria-label="Move ${WID[w.id]} up">${I('up')}</button><button class="ic" data-d="mv" data-i="${i}" data-s="1" ${i<d.length-1?'':'disabled'} aria-label="Move ${WID[w.id]} down">${I('down')}</button></div>`).join('')}</div><div class="end"><button class="btn pri" data-d="x">Done</button></div>`,{mv(b){const i=+b.dataset.i,s=+b.dataset.s;d.splice(i+s,0,d.splice(i,1)[0]);S.dash=d;keep();dashDlg();render()}});
  D.querySelectorAll('input').forEach(c=>c.onchange=()=>{d[c.dataset.i].on=c.checked;S.dash=d;keep();render()})}

/* ---------- menus and dialogs ---------- */
let mact=[];
function menu(at,items){
  items=items.filter(Boolean);mact=items;const m=$('#menu');try{m.hidePopover()}catch{}
  m.innerHTML=items.map((x,i)=>`<button role="menuitem" data-m="${i}" class="${x[2]||''}">${x[3]?I(x[3]):''}${esc(x[0])}</button>`).join('');m.style.left=m.style.top='0';m.showPopover();
  const r=at.getBoundingClientRect(),b=m.getBoundingClientRect(),g=8;let y=r.bottom+6;if(y+b.height>innerHeight-g)y=r.top-6-b.height>g?r.top-6-b.height:innerHeight-b.height-g;
  m.style.left=Math.max(g,Math.min(innerWidth-b.width-g,r.right-b.width))+'px';m.style.top=Math.max(g,y)+'px';m.firstElementChild?.focus({preventScroll:true});
}
const point=e=>({getBoundingClientRect:()=>({left:e.clientX,right:e.clientX+230,top:e.clientY,bottom:e.clientY})});
$('#menu').onclick=e=>{const b=e.target.closest('[data-m]');if(b){$('#menu').hidePopover();mact[b.dataset.m][1]()}};
$('#menu').onkeydown=e=>{const k={ArrowDown:1,ArrowUp:-1}[e.key];if(k){e.preventDefault();const L=[...$('#menu').children];L[(L.indexOf(document.activeElement)+k+L.length)%L.length].focus()}};
const D=$('#dlg');let dact={};
const dlg=(h,acts={},wide)=>{dact=acts;D.className=wide?'wide':'';D.innerHTML=h;if(!D.open)D.showModal()};
const closeAll=()=>{if(D.open)D.close();if($('#find').open)$('#find').close();try{$('#menu').hidePopover()}catch{}};
D.onclick=e=>{if(e.target===D&&!D.querySelector('textarea,input:not([type=checkbox])'))return D.close();const b=e.target.closest('[data-d]');if(!b)return;const k=b.dataset.d;if(k==='x')D.close();else dact[k]?.(b)};
D.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input:not([type=checkbox])')){e.preventDefault();D.querySelector('.pri')?.click()}});
D.addEventListener('close',()=>{D.onclose2?.();D.onclose2=null});
const sure=(t,p,b,f)=>dlg(`<h2>${esc(t)}</h2><p>${esc(p)}</p><div class="end"><button class="btn" data-d="x">Cancel</button><button class="btn bad" data-d="y">${esc(b)}</button></div>`,{y(){D.close();f()}});
const swat=(c,on,d='c')=>`<button class="sw ${c===on?'on':''}" data-d="${d}" data-c="${c}" aria-label="Colour ${c}"><span style="background:${c}"></span></button>`;
const icos=on=>`<div class="cols">${FI.map(i=>`<button class="ic ${i===on?'on':''}" data-d="i" data-i="${i}" aria-label="${i} icon">${I(i)}</button>`).join('')}</div>`;
const mark=(b,q)=>D.querySelectorAll(q).forEach(s=>s.classList.toggle('on',s===b));
function folderDlg(f,parent=''){
  let c=f?.c||FC[folders.size%FC.length],ic=f?.ic||'folder';const bad=f?under(f.id):new Set();
  dlg(`<h2>${f?'Edit folder':'New folder'}</h2><label for="fn">Name</label><input id="fn" class="fld" maxlength="80" value="${esc(f?.name)}"><label for="fd">Description</label><input id="fd" class="fld" maxlength="160" value="${esc(f?.ds)}"><label>Colour</label><div class="cols">${FC.map(x=>swat(x,c)).join('')}</div><label>Icon</label>${icos(ic)}<label for="fp">Inside</label><select id="fp" class="fld"><option value="">Top level</option>${[...folders.values()].filter(x=>!bad.has(x.id)).map(x=>[pathOf(x.id),x.id]).sort().map(([n,i])=>`<option value="${esc(i)}" ${i===(f?f.p:parent)?'selected':''}>${esc(n)}</option>`).join('')}</select><div class="end">${f?'<button class="btn bad" data-d="del">Delete folder</button>':''}<button class="btn" data-d="x">Cancel</button><button class="btn pri" data-d="ok">${f?'Save':'Add folder'}</button></div>`,{
    c(b){c=b.dataset.c;mark(b,'.sw')},i(b){ic=b.dataset.i;mark(b,'[data-i]')},
    ok(){const n=$('#fn').value.trim();if(!n)return $('#fn').focus();const o=f||{id:'f'+uid(),k:'f'};Object.assign(o,{name:n,c,ic,ds:$('#fd').value.trim(),p:$('#fp').value});folders.set(o.id,o);if(o.p)openF.add(o.p);saveF(o);D.close();render()},
    del(){delFolder(f)}});
  if(!f)$('#fn').focus();
}
const delFolder=f=>sure('Delete this folder?','Its notes move to Unfiled and its subfolders move up a level. No notes are deleted.','Delete folder',()=>{kids(f.id).forEach(k=>{k.p=f.p||'';saveF(k)});notes.forEach(n=>{if(n.f===f.id){n.f='';saveN(n)}});folders.delete(f.id);put('m:'+f.id,null,50);go({k:'all'})});
const folderMenu=(at,f)=>menu(at,[['Open',()=>go({k:'f',id:f.id})],[f.fav?'Remove from favourites':'Add to favourites',()=>{f.fav=!f.fav;saveF(f);render()}],['Edit name, colour and icon',()=>folderDlg(f)],['Add subfolder',()=>folderDlg(null,f.id)],['Delete folder',()=>delFolder(f),'bad']]);
const places=(t,f)=>dlg(`<h2>${t}</h2><button class="mv" data-d="to" data-id="">${I('in')}Unfiled</button>${[...folders.values()].map(f=>[pathOf(f.id),f]).sort((a,b)=>a[0].localeCompare(b[0])).map(([p,x])=>`<button class="mv" data-d="to" data-id="${esc(x.id)}"><span style="color:${esc(x.c)}">${I(x.ic||'folder')}</span>${esc(p)}</button>`).join('')}<div class="end"><button class="btn" data-d="x">Cancel</button></div>`,{to(b){D.close();f(b.dataset.id)}});
const moveDlg=n=>places('Move to',i=>moveTo(n,i));
const moveTo=(n,f)=>{if(!n)return;if(f==='bin')return trash(n);if(f==='arch')return archive(n,true);n.f=f;saveN(n);toast(f?`Moved to ${folders.get(f)?.name}`:'Moved to Unfiled');if(!cur)render()};
const archive=(n,on)=>{n.ar=on||undefined;saveN(n);if(cur===n)closeNote();else render();toast(on?'Archived':'Back in your notes')};
const trash=n=>{const i=n.id;n.x=Date.now();saveN(n);if(cur===n)closeNote();render();toast('Moved to the bin')};
async function erase(n){for(const[k,e]of pend)if(k[0]==='v'&&e.f?.().n===n.id)put(k,null,50);try{const q=await pcol().where('n','==',n.id).get();for(const d of q.docs){const b=d.data();for(const a of[b.bg,...(b.items||[]).map(i=>i.a)])if(a&&assets&&![...notes.values()].some(o=>o!==n&&o.shareA?.includes(a))&&!n.shareA)Promise.resolve(assets.delete(a)).catch(()=>{});put('p:'+d.id,null,50)}(await vcol().where('n','==',n.id).get()).docs.forEach(d=>put('v:'+d.id,null,50))}catch{return toast('Couldn\'t delete that just now. Try again.')}(n.pages||[]).forEach(p=>put('p:'+p,null,50));notes.delete(n.id);put('m:'+n.id,null,50);render()}
const tagDlg=n=>dlg(`<h2>Tags</h2><label for="tg">Separate tags with spaces</label><input id="tg" class="fld" value="${esc((n.tags||[]).join(' '))}" placeholder="exam formulas homework" autocapitalize="off"><div class="end"><button class="btn" data-d="x">Cancel</button><button class="btn pri" data-d="ok">Save tags</button></div>`,{ok(){n.tags=[...new Set($('#tg').value.toLowerCase().split(/[\s,#]+/).filter(Boolean))];saveN(n);D.close();if(!cur)render()}});
function detailDlg(n){let{c,i,on}=n.cv||{};c??=folders.get(n.f)?.c||FC[5];
  dlg(`<h2>Name and cover</h2><label for="rn">Title</label><input id="rn" class="fld" maxlength="160" value="${esc(n.title)}" placeholder="${esc(label(n))}"><label for="rd">Description</label><input id="rd" class="fld" maxlength="200" value="${esc(n.ds)}"><label class="tg"><input type="checkbox" id="rc" ${on?'checked':''}><span>Use a coloured cover instead of the first page</span></label><label>Colour</label><div class="cols">${FC.map(x=>swat(x,c)).join('')}</div><label>Icon</label>${icos(i)}<div class="end"><button class="btn" data-d="x">Cancel</button><button class="btn pri" data-d="ok">Save</button></div>`,{c(b){c=b.dataset.c;mark(b,'.sw')},i(b){i=b.dataset.i;mark(b,'[data-i]')},ok(){n.title=$('#rn').value.trim();n.ds=$('#rd').value.trim();n.cv={c,i:i||'',on:$('#rc').checked};saveN(n);D.close();if(cur===n)$('#nt').value=n.title;else render()}})}
async function dupe(n){
  let ps;try{await settle();ps=(await pcol().where('n','==',n.id).get()).docs.map(d=>({id:d.id,...d.data()}))}catch{return toast('Couldn\'t copy that note just now.')}
  const c={...JSON.parse(JSON.stringify(n)),id:'n'+uid(),title:label(n)+' copy',c:Date.now(),m:Date.now(),pin:false},map={};
  const as=ps.flatMap(p=>[p.bg,...(p.items||[]).map(i=>i.a)]).filter(Boolean);if(as.length){c.shareA=n.shareA=[...new Set([...(n.shareA||[]),...as])];saveN(n)}
  ps.forEach(p=>{const{id,...b}=JSON.parse(JSON.stringify(p));map[id]=uid();put('p:'+map[id],()=>({...b,n:c.id}),50)});
  c.pages=(n.pages||[]).map(p=>map[p]).filter(Boolean);notes.set(c.id,c);saveN(c);render();toast('Copy made');
}
const noteItems=n=>n.x?[['Put back',()=>{delete n.x;saveN(n);render()}],['Delete forever',()=>sure('Delete this note forever?','This can\'t be undone.','Delete forever',()=>erase(n)),'bad']]:[[n.pin?'Unpin':'Pin to top',()=>{n.pin=!n.pin;saveN(n);cur?toast(n.pin?'Pinned':'Unpinned'):render()}],['Name and cover',()=>detailDlg(n)],['Move to folder',()=>moveDlg(n)],['Tags',()=>tagDlg(n)],['Flashcards',()=>cardsDlg(n)],cur!==n&&['Make a copy',()=>dupe(n)],['Save an editable copy',()=>exportNotebook(n)],[n.ar?'Unarchive':'Archive',()=>archive(n,!n.ar)],['Move to bin',()=>trash(n),'bad']];
const noteMenu=(at,n)=>menu(at,noteItems(n));

/* ---------- templates ---------- */
let tq='';
const tplCard=k=>`<div class="tc"><button data-a="usetpl" data-k="${k}"><canvas data-s="${k}" width="520" height="620"></canvas><b>${esc(PAPERS[k])}</b></button><button class="ic ${S.tfav.includes(k)?'fa':''}" data-a="tfav" data-k="${k}" aria-pressed="${S.tfav.includes(k)}" aria-label="Favourite ${esc(PAPERS[k])}">${I('fav')}</button></div>`;
const tplBody=()=>{const q=tq.toLowerCase(),sec=(t,L)=>L.length?`<h3>${t}</h3><div class="tgrid">${L.map(tplCard).join('')}</div>`:'';if(q){const L=Object.keys(PAPERS).filter(k=>(PAPERS[k]+' '+GRP[k]).toLowerCase().includes(q));return sec('Matches',L)||'<p class="dim">No template has that name.</p>'}return sec('Favourites',S.tfav.filter(k=>PAPERS[k]))+sec('Recently used',S.trec.filter(k=>PAPERS[k]))+Object.entries(SHEETS).map(([g,o])=>sec(g,Object.keys(o))).join('')};
const tplView=()=>`<input id="tq" class="fld" type="search" placeholder="Search templates" aria-label="Search templates" value="${esc(tq)}"><div id="tb">${tplBody()}</div>`;
const tio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){tio.unobserve(e.target);drawSheet(e.target,e.target.dataset.s,'white')}}),{root:$('#list'),rootMargin:'300px'});
const drawTpl=()=>{tio.disconnect();$('#list').querySelectorAll('canvas[data-s]').forEach(c=>tio.observe(c))};

;
/* Satchel study: flashcards with spaced repetition, planner, recorded activity */
const DAY=864e5,GAP=[0,1,3,7,14,30,60];
/* cards made before the four-answer system keep their place in the schedule */
const norm=c=>{if(c.ef==null){c.ef=2.5;c.iv=GAP[c.b||0]||0;c.rp=c.b?1:0;c.lp=0}return c};
const dueOf=ns=>ns.flatMap(n=>(n.cards||[]).filter(c=>(c.d||0)<=Date.now()).map(c=>({n,c})));
/* SM-2 style: ease moves with each answer and the gap grows by it */
function plan(c,g){norm(c);let{ef,iv,rp}=c;if(g===0)return{ef:Math.max(1.3,ef-.2),iv:0,rp:0};
  if(g===1)return{ef:Math.max(1.3,ef-.15),iv:rp?Math.max(1,Math.round(iv*1.2)):1,rp:rp+1};
  if(g===2)return{ef,iv:!rp?1:iv<2?3:Math.round(iv*ef),rp:rp+1};
  return{ef:Math.min(3,ef+.15),iv:!rp?4:Math.max(4,Math.round(iv*ef*1.3)),rp:rp+1}}
const gapWord=d=>d===0?'this session':d<30?`${d} day${d>1?'s':''}`:d<365?`${Math.round(d/30)} month${d>=45?'s':''}`:`${(d/365).toFixed(1)} years`;
function cardsDlg(n){
  n.cards??=[];const N=n.cards.length;let ed=-1;
  dlg(`<h2>Flashcards</h2><p class="dim">${esc(label(n))}</p><label for="cq">Question</label><textarea id="cq" class="fld" rows="2"></textarea><label for="ca">Answer</label><textarea id="ca" class="fld" rows="2"></textarea><label class="tg"><input type="checkbox" id="cr"><span>Also ask it the other way round</span></label><div class="end"><button class="btn pri" data-d="add">Add card</button><button class="btn" data-d="go" ${N?'':'disabled'}>Study all${N?' '+N:''}</button><button class="btn" data-d="x">Done</button></div><div>${n.cards.map((c,i)=>`<div class="fc"><div><b>${esc(c.q)}</b><p>${esc(c.a)}</p></div><button class="ic" data-d="ed" data-i="${i}" aria-label="Edit card">${I('pencil')}</button><button class="ic" data-d="rm" data-i="${i}" aria-label="Delete card">${I('bin')}</button></div>`).join('')}</div>`,{
    add(b){const q=$('#cq').value.trim(),a=$('#ca').value.trim();if(!q||!a)return $(q?'#ca':'#cq').focus();if(ed>=0)Object.assign(n.cards[ed],{q,a});else{n.cards.unshift({q,a,d:Date.now(),ef:2.5,iv:0,rp:0,lp:0});if($('#cr').checked)n.cards.splice(1,0,{q:a,a:q,d:Date.now(),ef:2.5,iv:0,rp:0,lp:0})}saveN(n);cardsDlg(n);$('#cq').focus()},
    ed(b){ed=+b.dataset.i;$('#cq').value=n.cards[ed].q;$('#ca').value=n.cards[ed].a;D.querySelector('[data-d=add]').textContent='Save card';D.scrollTop=0;$('#cq').focus()},
    rm(b){n.cards.splice(+b.dataset.i,1);saveN(n);cardsDlg(n)},go(){study(n.cards.map(c=>({n,c})))}});
}
function study(q){
  q=[...q].sort(()=>Math.random()-.5);if(!q.length)return;const tot=q.length,tally=[0,0,0,0];let done=0,back=false;
  const show=()=>{
    if(!q.length){D.onkey=null;dlg(`<h2>Session finished</h2><p>You went through ${tot} card${tot>1?'s':''}.</p><div class="tally">${['Again','Hard','Good','Easy'].map((l,i)=>`<div><b>${tally[i]}</b><span>${l}</span></div>`).join('')}</div><div class="end"><button class="btn pri" data-d="x">Finish</button></div>`);if(!cur)render();return}
    const{c,n}=q[0];norm(c);
    dlg(`<div class="line"><span class="dim">${done} of ${tot} done</span><button class="btn" data-d="x">Stop</button></div><button id="big" class="${back?'a':''}" data-d="flip"><span>${esc(back?c.a:c.q)}</span></button><p class="dim">${back?'How well did you know it?':'Tap the card, or press space, to see the answer.'} From <button class="lk" data-d="src">${esc(label(n))}</button></p>${back?`<div class="rate">${['Again','Hard','Good','Easy'].map((l,i)=>`<button class="btn r${i}" data-d="r" data-v="${i}"><b>${l}</b><small>${gapWord(plan(c,i).iv)}</small></button>`).join('')}</div>`:''}`,{flip(){back=!back;show()},src(){D.close();openNote(n.id)},r(b){rate(+b.dataset.v)}});
    $('#big').focus({preventScroll:true});
    D.onkey=e=>{if(e.key===' '){e.preventDefault();back=!back;show()}else if(back&&'1234'.includes(e.key)){e.preventDefault();rate(e.key-1)}};
  };
  const rate=g=>{const x=q.shift(),{c,n}=x;Object.assign(c,plan(c,g));c.d=Date.now()+c.iv*DAY;tally[g]++;if(g)done++;else{c.lp=(c.lp||0)+1;q.push(x)}logAct(n.f,0,1,g?1:0);saveN(n);back=false;show()};
  D.onclose2=()=>{D.onkey=null;if(!cur)render()};show();
}
addEventListener('keydown',e=>{if(D.open)D.onkey?.(e)},true);
const hardOnes=()=>live().flatMap(n=>(n.cards||[]).filter(c=>(c.lp||0)>=3||norm(c).ef<1.8).map(c=>({n,c})));
const doneToday=()=>(acts.get('a'+day().slice(0,7))?.d?.[day().slice(8)]?.c)||0;
function studyView(){
  const L=live().filter(n=>n.cards?.length),A=L.flatMap(n=>n.cards),d=dueOf(L).length,h=hardOnes().length,left=Math.max(0,S.limit-doneToday()),now=Math.min(d,left);
  if(!A.length)return`<div class="empty">${I('card')}<h3>No flashcards yet</h3><p>Open a note, tap its flashcards button and add a question and answer. They come back for review just before you'd forget them.</p></div>`;
  const next=Array.from({length:7},(_,i)=>{const t=new Date();t.setHours(24*(i+1),0,0,0);const a=i?t-DAY:0;return{l:i?new Date(a).toLocaleDateString([],{weekday:'short'}):'Today',n:A.filter(c=>c.d<t&&c.d>=a).length}}),m=Math.max(1,...next.map(x=>x.n));
  const dk=[...new Set(L.map(n=>n.f))].map(f=>{const ns=L.filter(n=>n.f===f);return{f,name:folders.has(f)?pathOf(f):'Unfiled',t:ns.flatMap(n=>n.cards).length,d:dueOf(ns).length}}).sort((a,b)=>b.d-a.d||a.name.localeCompare(b.name));
  return`<div class="dash"><section><h3>Due now</h3><p class="big">${d}</p><p class="dim">${d&&!left?`You've reached your daily limit of ${S.limit}. Change it in Settings.`:`${doneToday()} reviewed today`}</p><div class="acts"><button class="btn pri" data-a="study" ${now?'':'disabled'}>${now?`Study ${now} card${now>1?'s':''}`:'Nothing to study'}</button><button class="btn" data-a="hard" ${h?'':'disabled'}>${h?`Practise ${h} difficult`:'No difficult cards'}</button></div></section><section><h3>Next 7 days</h3><div class="bars">${next.map(x=>`<div title="${x.n} cards"><em>${x.n||''}</em><i style="height:${x.n/m*100}%"></i><span>${x.l}</span></div>`).join('')}</div></section></div><h3>Decks</h3><div class="rows">${dk.map(x=>`<div class="line"><span>${esc(x.name)}<small>${x.t} card${x.t>1?'s':''}</small></span><b>${x.d?x.d+' due':''}</b><button class="btn" data-a="deck" data-id="${esc(x.f)}">${x.d?'Study due':'Study all'}</button></div>`).join('')}</div><h3>Notes with flashcards</h3>${grid(order2(L))}`;
}

/* ---------- planner ---------- */
const openTasks=()=>[...events.values()].filter(e=>e.t==='task'&&!e.done).sort((a,b)=>a.date.localeCompare(b.date));
const daysTo=d=>Math.round((new Date(d+'T12:00')-new Date(day()+'T12:00'))/DAY),away=d=>{const n=daysTo(d);return n===0?'Today':n===1?'Tomorrow':n<0?`${-n} day${n<-1?'s':''} ago`:`${n} days`};
const evRow=e=>{const f=folders.get(e.f),i=esc(e.id),late=!e.done&&daysTo(e.date)<0;return`<div class="line ev">${e.t==='task'?`<button class="tick ${e.done?'on':''}" data-a="evdone" data-id="${i}" aria-pressed="${!!e.done}" aria-label="${e.done?'Mark as not done':'Mark as done'}: ${esc(e.title)}">${e.done?I('check'):''}</button>`:`<span style="color:${esc(f?.c||'var(--acc2)')}">${I('plan')}</span>`}<button class="et ${e.done?'dn':''}" data-a="evedit" data-id="${i}"><span>${esc(e.title)}</span><small>${esc([f?.name,new Date(e.date+'T12:00').toLocaleDateString([],{weekday:'short',day:'numeric',month:'short'})].filter(Boolean).join(', '))}</small></button><b class="${late?'bad':''}">${e.done?'Done':away(e.date)}</b></div>`};
function evDlg(e,t){t=e?.t||t;const x=t==='exam';dlg(`<h2>${e?'Edit':'Add'} ${x?'exam':'assignment'}</h2><label for="en">${x?'Exam':'What needs doing'}</label><input id="en" class="fld" maxlength="140" value="${esc(e?.title)}" placeholder="${x?'Physics Paper 2':'Accounts worksheet 4'}"><label for="ed8">Date</label><input id="ed8" class="fld" type="date" value="${esc(e?.date||day())}"><label for="ef">Subject</label><select id="ef" class="fld"><option value="">None</option>${[...folders.values()].map(f=>[pathOf(f.id),f.id]).sort().map(([p,i])=>`<option value="${esc(i)}" ${i===e?.f?'selected':''}>${esc(p)}</option>`).join('')}</select><div class="end">${e?'<button class="btn bad" data-d="del">Delete</button>':''}<button class="btn" data-d="x">Cancel</button><button class="btn pri" data-d="ok">Save</button></div>`,{
  ok(){const title=$('#en').value.trim(),date=$('#ed8').value;if(!title||!/^\d{4}-\d\d-\d\d$/.test(date))return $(title?'#ed8':'#en').focus();const o=e||{id:'e'+uid(),k:'e',t};Object.assign(o,{title,date,f:$('#ef').value});events.set(o.id,o);saveF(o);D.close();render()},
  del(){events.delete(e.id);put('m:'+e.id,null,50);D.close();render()}});if(!e)$('#en').focus()}
function planView(){
  const A=[...events.values()],by=(a,b)=>a.date.localeCompare(b.date),X=A.filter(e=>e.t==='exam'),up=X.filter(e=>e.date>=day()).sort(by),past=X.filter(e=>e.date<day()).sort(by).reverse(),T=openTasks(),dn=A.filter(e=>e.done).sort((a,b)=>b.done-a.done).slice(0,40),n=up[0];
  return`<div class="acts"><button class="btn pri" data-a="addev" data-t="exam">${I('plus')}Exam</button><button class="btn" data-a="addev" data-t="task">${I('plus')}Assignment</button></div><div class="dash"><section><h3>Exams</h3>${n?`<p class="big">${away(n.date)}</p><p class="dim">until ${esc(n.title)}</p>`:'<p class="dim">Add your exam dates to see a countdown.</p>'}${up.map(evRow).join('')}</section><section><h3>Assignments</h3>${T.length?T.map(evRow).join(''):'<p class="dim">Nothing to hand in.</p>'}</section></div>${dn.length?`<details><summary>Finished assignments (${dn.length})</summary>${dn.map(evRow).join('')}</details>`:''}${past.length?`<details><summary>Past exams (${past.length})</summary>${past.map(evRow).join('')}</details>`:''}`;
}

/* ---------- activity, only what really happened: time with a note open and in use, cards answered ---------- */
let seenIn=Date.now();for(const e of['pointerdown','keydown','wheel','touchstart'])addEventListener(e,()=>seenIn=Date.now(),{passive:true,capture:true});
function logAct(f,sec,c,r){const t=day(),id='a'+t.slice(0,7),a=acts.get(id)||{id,k:'a',d:{}},d=a.d[t.slice(8)]??={s:{},c:0,r:0};if(sec){const k=f||'none';d.s[k]=(d.s[k]||0)+sec}d.c+=c||0;d.r+=r||0;acts.set(id,a);put('m:'+id,()=>{const{id,...b}=a;return b},4000)}
setInterval(()=>{if(ready&&cur&&!document.hidden&&Date.now()-seenIn<9e4)logAct(cur.f,30)},3e4);
const actOn=t=>{const d=acts.get('a'+t.slice(0,7))?.d?.[t.slice(8)];return{min:Math.round(Object.values(d?.s||{}).reduce((a,b)=>a+b,0)/60),c:d?.c||0,r:d?.r||0}};
const weekAct=()=>Array.from({length:7},(_,i)=>{const t=new Date();t.setDate(t.getDate()-6+i);return{...actOn(day(t)),l:t.toLocaleDateString([],{weekday:'narrow'})}});
const dur=m=>m<60?`${m} min`:`${Math.floor(m/60)} h${m%60?` ${m%60} min`:''}`;

;
/* Satchel search: everything (Ctrl+K) and inside the open note (Ctrl+F) */
const F=$('#find');let fq='',ft='all',fw='any',fs='',hits=[],hi=0;
const hl=(t,ws)=>{let h=esc(t);const w=ws.filter(Boolean).map(x=>esc(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));return w.length?h.replace(new RegExp(`(${w.join('|')})(?![^&]*;)`,'gi'),'<mark>$1</mark>'):h};
const snip=(t,w)=>{const i=t.toLowerCase().indexOf(w);return i<0?'':(i>40?'…':'')+t.slice(Math.max(0,i-40),i+90).replace(/\s+/g,' ')};
function look4(){
  const q=fq.trim().toLowerCase(),ws=q.split(/\s+/).filter(Boolean),has=t=>{t=t.toLowerCase();return ws.every(w=>t.includes(w))},o=[],inS=f=>!fs||under(fs).has(f),new4=t=>fw==='any'||t>Date.now()-fw*DAY;
  if(!ws.length)return[];
  const T=k=>ft==='all'||ft===k;
  if(T('note'))for(const n of every()){if(!inS(n.f)||!new4(n.m))continue;const lb=label(n),tg=tagsOf(n),tagHit=ws.every(w=>w[0]==='#'?tg.some(t=>t.startsWith(w.slice(1))):has(lb+' '+(n.txt||'')+' '+(n.ds||'')));if(tagHit)o.push({s:has(lb)?0:2,ic:n.t==='doc'?'doc':'all',t:lb,sub:snip(n.txt||'',ws[0])||[pathOf(n.f)||'Unfiled',n.ar&&'archived',when(n.m)].filter(Boolean).join(', '),go(){openNote(n.id);if(!has(lb)&&ws[0][0]!=='#')setTimeout(()=>findBar(true,fq.trim()),700)}})}
  if(T('card'))for(const n of every())if(inS(n.f)&&new4(n.m))for(const c of n.cards||[])if(has(c.q+' '+c.a))o.push({s:3,ic:'card',t:c.q,sub:`${c.a.slice(0,80)} (${label(n)})`,go(){openNote(n.id);cardsDlg(n)}});
  if(T('folder')&&fw==='any')for(const f of folders.values())if(has(f.name)&&inS(f.id))o.push({s:1,ic:f.ic||'folder',t:f.name,sub:chain(f.id).slice(0,-1).map(x=>x.name).join(' / ')||'Folder',go(){go({k:'f',id:f.id})}});
  if(ft==='all'&&fw==='any'&&!fs){for(const t of new Set(live().flatMap(tagsOf)))if(has('#'+t))o.push({s:1,ic:'tag',t:'#'+t,sub:'Tag',go(){go({k:'tag',id:t})}});
    for(const e of events.values())if(has(e.title))o.push({s:2,ic:'plan',t:e.title,sub:(e.t==='exam'?'Exam, ':'Assignment, ')+away(e.date),go(){go({k:'plan'});evDlg(e)}})}
  if(T('tpl')&&fw==='any'&&!fs)for(const k in PAPERS)if(has(PAPERS[k]))o.push({s:4,ic:'tpl',t:PAPERS[k],sub:'Template, '+GRP[k],go(){act.usetpl({dataset:{k}})}});
  return o.sort((a,b)=>a.s-b.s).slice(0,60);
}
const quickL=()=>[...live().sort((a,b)=>(b.o||b.m)-(a.o||a.m)).slice(0,6).map(n=>({ic:n.t==='doc'?'doc':'all',t:label(n),sub:'Opened '+when(n.o||n.m),go(){openNote(n.id)}})),{ic:'plus',t:'New notebook',sub:'Create',go:()=>notebookDlg()},{ic:'doc',t:'New typed note',sub:'Create',go:()=>make('doc')},{ic:'set',t:'Settings',sub:'Go to',go:()=>go({k:'set'})}];
function finds(){const q=fq.trim();hits=q?look4():quickL();hi=0;const ws=q.toLowerCase().split(/\s+/);
  $('#fr').innerHTML=(!q&&S.recent.length?`<p class="dim">Recent searches</p><div class="cols">${S.recent.map(r=>`<button class="chip" data-r="${esc(r)}">${esc(r)}</button>`).join('')}</div>`:'')+(!q?'<p class="dim">Jump to</p>':'')+(hits.length?hits.map((h,i)=>`<button class="hit ${i?'':'on'}" role="option" data-h="${i}">${I(h.ic)}<span><b>${hl(h.t,ws)}</b><small>${hl(h.sub||'',ws)}</small></span></button>`).join(''):`<p class="dim">Nothing matches that. Handwriting and the words inside PDFs and photos can't be searched, so give those notes clear titles or tags.</p>`)}
function openFind(){
  if(F.open)return;closeAll();fq='';ft='all';fw='any';fs='';
  F.innerHTML=`<div class="fh">${I('find')}<input id="fq" type="search" placeholder="Search notes, flashcards, folders and templates" aria-label="Search everything" autocomplete="off"><button class="ic" data-x aria-label="Close search">${I('x')}</button></div><div class="ff"><div class="cols">${[['all','All'],['note','Notes'],['card','Flashcards'],['folder','Folders'],['tpl','Templates']].map(([k,l])=>`<button class="chip ${k===ft?'on':''}" data-t="${k}">${l}</button>`).join('')}</div><select id="fsj" aria-label="Subject"><option value="">Any folder</option>${kids('').map(f=>`<option value="${esc(f.id)}">${esc(f.name)}</option>`).join('')}</select><select id="fwn" aria-label="When"><option value="any">Any time</option><option value="1">Last day</option><option value="7">Last week</option><option value="30">Last month</option></select></div><div id="fr" role="listbox" aria-label="Results"></div>`;
  F.showModal();$('#fq').focus();finds();
  $('#fq').oninput=e=>{fq=e.target.value;finds()};$('#fsj').onchange=e=>{fs=e.target.value;finds()};$('#fwn').onchange=e=>{fw=e.target.value;finds()};
}
const run=i=>{const h=hits[i];if(!h)return;const q=fq.trim();if(q){S.recent=[q,...S.recent.filter(r=>r!==q)].slice(0,6);keep()}F.close();if(cur&&!/tpl/.test(h.ic))closeNote();h.go()};
F.onclick=e=>{if(e.target===F||e.target.closest('[data-x]'))return F.close();const b=e.target.closest('button');if(!b)return;if(b.dataset.h)run(+b.dataset.h);else if(b.dataset.t){ft=b.dataset.t;F.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x===b));finds()}else if(b.dataset.r){fq=$('#fq').value=b.dataset.r;finds()}};
F.onkeydown=e=>{const k={ArrowDown:1,ArrowUp:-1}[e.key];if(k&&hits.length){e.preventDefault();hi=(hi+k+hits.length)%hits.length;F.querySelectorAll('.hit').forEach((h,i)=>{h.classList.toggle('on',i===hi);if(i===hi)h.scrollIntoView({block:'nearest'})})}else if(e.key==='Enter'&&e.target.id==='fq'){e.preventDefault();run(hi)}};

/* inside one note */
let fm=[],fi=0;
function findBar(on,q=''){const b=$('#fbar');if(!on){b.hidden=true;fm=[];try{CSS.highlights?.clear()}catch{}return}if(!cur)return;
  b.innerHTML=`<input id="fin" class="fld" type="search" placeholder="Find in this note" aria-label="Find in this note" value="${esc(q)}"><span id="fct" aria-live="polite"></span>${ib('fprev','up','Previous match')}${ib('fnext','down','Next match')}${ib('fclose','x','Close')}`;b.hidden=false;const i=$('#fin');i.focus();i.oninput=()=>{fi=0;scan()};i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();step(e.shiftKey?-1:1)}else if(e.key==='Escape'){e.stopPropagation();findBar(false)}};if(q)scan()}
function scan(){const q=$('#fin').value.trim().toLowerCase();fm=[];if(q){if(cur.t==='doc'){const w=document.createTreeWalker(docP,NodeFilter.SHOW_TEXT);while(w.nextNode()){const t=w.currentNode.data.toLowerCase();for(let i=t.indexOf(q);i>=0;i=t.indexOf(q,i+q.length)){const r=document.createRange();r.setStart(w.currentNode,i);r.setEnd(w.currentNode,i+q.length);fm.push(r)}}}else pgs.forEach(p=>p.items.forEach(it=>{if(it.t==='x'&&it.text.toLowerCase().includes(q))fm.push({p,it})}))}show4(q)}
function show4(q){$('#fct').textContent=q?fm.length?`${fi+1} of ${fm.length}`:'No matches':'';const m=fm[fi];try{CSS.highlights?.clear();if(window.Highlight&&fm[0] instanceof Range){CSS.highlights.set('found',new Highlight(...fm));if(m)CSS.highlights.set('here',new Highlight(m))}}catch{}
  if(!m){if(cur.t==='ink')desel();return}if(m instanceof Range){const r=m.getBoundingClientRect(),s=$('#scroll'),b=s.getBoundingClientRect();s.scrollTop+=r.top-b.top-b.height/3}else{m.p.el.scrollIntoView();$('#scroll').scrollTop+=m.it.y*m.p.el.clientWidth/1000-120;select(m.p,[m.it.i])}}
const step=k=>{if(!fm.length)return;fi=(fi+k+fm.length)%fm.length;show4($('#fin').value.trim())};

;
/* Satchel backup: one portable file with notes, strokes, pictures, folders, flashcards, planner, activity and settings */
const b64=b=>new Promise((y,n)=>{const r=new FileReader();r.onload=()=>y(r.result);r.onerror=()=>n(r.error);r.readAsDataURL(b)});
const unb64=u=>{const m=/^data:([\w/+.-]+);base64,(.*)$/s.exec(u);if(!m)throw Error('A picture in this file is damaged.');const s=atob(m[2]),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new Blob([a],{type:m[1]})};
async function picData(id,src){const l=src.dev?.blob(id);if(l)return b64(l);
  const im=new Image();im.src=srcOf(id);await im.decode();const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);return c.toDataURL('image/jpeg',.92)}
async function collect(ids,tell=()=>{},src={db,dev,base:base()}){
  const own=src.db===db;if(own&&!await settle())throw Error('Some changes haven\'t finished saving yet. Check your connection and try again.');
  const all=(await src.db.collection(src.base).get()).docs.map(d=>({...JSON.parse(JSON.stringify(d.data())),id:d.id})),by=k=>all.filter(x=>x.k===k);
  const N=by('n').filter(n=>!ids||ids.includes(n.id)),o={app:'satchel',version:1,made:new Date().toISOString(),notes:N,folders:ids?[]:by('f'),events:ids?[]:by('e'),activity:ids?[]:by('a'),prefs:ids?null:{...S},pages:[],pictures:{},missing:0};
  for(let i=0;i<N.length;i++){tell(`Reading note ${i+1} of ${N.length}`);const q=await src.db.collection(src.base+'/lists/pages').where('n','==',N[i].id).get();q.docs.forEach(d=>o.pages.push({...JSON.parse(JSON.stringify(d.data())),id:d.id}))}
  const P=[...new Set(o.pages.flatMap(p=>[p.bg,...(p.items||[]).map(i=>i.a)]).filter(a=>a&&!a.startsWith('data:')))];
  for(let i=0;i<P.length;i++){tell(`Adding picture ${i+1} of ${P.length}`);try{o.pictures[P[i]]=await picData(P[i],src)}catch{o.missing++}}
  return o;
}
/* hand a file to the person; visitors to a shared page can't download, so they get text to copy */
async function saveFile(name,data){
  if(dl){try{await dl.save({filename:name,data});return true}catch(e){if(e?.code==='declined'){toast('Not saved. You closed the download.');return false}if(!/unavailable|not_granted|disabled|removed/.test(e?.code||''))throw e}}
  if(!window.claude){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data]));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);return true}
  if(typeof data!=='string'){dlg(`<h2>Downloads aren't available here</h2><p>Files can only be downloaded by the owner of this page or people they've invited. You can still copy a backup as text from Settings.</p><div class="end"><button class="btn" data-d="x">Close</button></div>`);return false}
  return new Promise(y=>{let ok=false;dlg(`<h2>Copy your backup</h2><p>Downloads aren't available in this view. Copy this text and paste it somewhere safe, such as a file or an email to yourself. You can paste it back in with Restore.</p><textarea id="bt" class="fld" rows="6" readonly></textarea><div class="end"><button class="btn" data-d="x">Close</button><button class="btn pri" data-d="cp">Copy all of it</button></div>`,{cp(){$('#bt').select();navigator.clipboard.writeText(data).then(()=>{ok=true;toast('Copied')}).catch(()=>{if(document.execCommand('copy')){ok=true;toast('Copied')}else toast('Copying was blocked. Select the text and copy it yourself.')})}});$('#bt').value=data;D.onclose2=()=>y(ok)});
}
const busyDlg=(t,m)=>dlg(`<h2>${t}</h2><p id="bm">${m}</p>`),bm=m=>{const e=$('#bm');if(e)e.textContent=m};
async function backup(){busyDlg('Backing up','Getting everything together…');try{const o=await collect(null,bm);D.close();const lost=o.missing;if(await saveFile(`Satchel backup ${day()}.json`,JSON.stringify(o))){S.backup=Date.now();keep();toast(lost?`Backed up, but ${lost} picture${lost>1?'s':''} couldn't be read`:`Backed up ${o.notes.length} note${o.notes.length===1?'':'s'}`)}if(!cur)render()}catch(e){dlg(`<h2>The backup didn't finish</h2><p>${esc(e?.message||'Something went wrong.')}</p><div class="end"><button class="btn" data-d="x">Close</button></div>`)}}
async function exportNotebook(n){if(cur===n)endText();busyDlg('Saving a copy','Reading the note…');try{const o=await collect([n.id],bm);D.close();if(await saveFile(`${label(n).replace(/[^\p{L}\d _-]/gu,'').trim()||'Note'}.satchel.json`,JSON.stringify(o)))toast('Saved. Open it again with Restore.')}catch(e){dlg(`<h2>That note couldn't be saved</h2><p>${esc(e?.message||'')}</p><div class="end"><button class="btn" data-d="x">Close</button></div>`)}}

/* check a file before anything in it is used */
function check(o){
  const bad=m=>{throw Error(m)},id=x=>typeof x==='string'&&/^[\w.~@+-]{1,150}$/.test(x),hex=c=>/^#[\da-f]{3,8}$/i.test(c||'')?c:'#8fb4ff',num=v=>Number.isFinite(v)?v:0,str=(v,n)=>typeof v==='string'?v.slice(0,n):'';
  if(!o||typeof o!=='object'||o.app!=='satchel')bad('This isn\'t a Satchel backup.');if(!(o.version<=1))bad('This backup was made by a newer version of Satchel.');
  for(const k of['notes','pages'])if(!Array.isArray(o[k]))bad('This backup is damaged: its notes are missing.');
  const R={notes:[],pages:[],folders:[],events:[],activity:[],pictures:{},prefs:o.prefs&&typeof o.prefs==='object'?o.prefs:null,skipped:0};
  for(const f of o.folders||[])id(f?.id)?R.folders.push({...f,k:'f',name:str(f.name,80)||'Folder',c:hex(f.c),p:id(f.p)?f.p:'',ic:FI.includes(f.ic)?f.ic:'folder',ds:str(f.ds,160)}):R.skipped++;
  const pg=new Map();
  for(const p of o.pages){if(!id(p?.id)||!id(p.n)||(p.items&&!Array.isArray(p.items))){R.skipped++;continue}
    const it=(p.items||[]).filter(i=>i&&(i.t==='s'?typeof i.p==='string'&&/^[\w-]*$/.test(i.p):i.t==='x'?typeof i.text==='string':'it'.includes(i.t)&&i.t));it.forEach(i=>{if(i.i)i.i=str(String(i.i),40)});pg.set(p.id,{...p,items:it,h:Math.max(200,Math.min(6000,num(p.h)||1414)),html:str(p.html,3e5)})}
  for(const n of o.notes){if(!id(n?.id)||!['ink','doc'].includes(n.t)){R.skipped++;continue}
    R.notes.push({...n,k:'n',title:str(n.title,300),txt:str(n.txt,20000),pages:(Array.isArray(n.pages)?n.pages:[]).filter(i=>pg.has(i)),tags:(Array.isArray(n.tags)?n.tags:[]).filter(t=>typeof t==='string'),cards:Array.isArray(n.cards)?n.cards.filter(c=>c&&typeof c.q==='string'&&typeof c.a==='string'):[],th:/^data:image\/(jpeg|png);base64,[\w+/=]+$/.test(n.th||'')?n.th:'',c:num(n.c)||Date.now(),m:num(n.m)||Date.now(),cv:n.cv?{...n.cv,c:hex(n.cv.c)}:undefined,shareA:undefined})}
  const nid=new Set(R.notes.map(n=>n.id));R.pages=[...pg.values()].filter(p=>nid.has(p.n));
  for(const e of o.events||[])id(e?.id)&&/^\d{4}-\d\d-\d\d$/.test(e.date)?R.events.push({...e,k:'e',t:e.t==='exam'?'exam':'task',title:str(e.title,140)}):R.skipped++;
  for(const a of o.activity||[])/^a\d{4}-\d\d$/.test(a?.id)&&a.d&&typeof a.d==='object'?R.activity.push({...a,k:'a'}):R.skipped++;
  for(const[k,v]of Object.entries(o.pictures||{}))if(id(k)&&/^data:image\/(jpeg|png|webp|gif);base64,/.test(v))R.pictures[k]=v;
  if(!R.notes.length&&!R.folders.length&&!R.events.length)bad('There are no notes in this file.');
  return R;
}
/* how: 'copy' keeps both, 'skip' only adds what's missing, 'over' replaces matching notes */
async function putBack(R,how,prefs){
  const map={},pm={},fail=[];let done=0;const want=R.notes.filter(n=>how!=='skip'||!notes.has(n.id)),keepIds=new Set(want.map(n=>n.id)),pages=R.pages.filter(p=>keepIds.has(p.n));
  want.forEach(n=>map[n.id]=how==='copy'&&notes.has(n.id)?'n'+uid():n.id);pages.forEach(p=>pm[p.id]=map[p.n]===p.n?p.id:uid());
  const used=[...new Set(pages.flatMap(p=>[p.bg,...p.items.map(i=>i.a)]).filter(a=>R.pictures[a]))],am={};
  for(let i=0;i<used.length;i++){bm(`Saving picture ${i+1} of ${used.length}`);try{am[used[i]]=(await assets.upload(unb64(R.pictures[used[i]]))).id}catch(e){fail.push('picture')}}
  const set=async(ref,b,w)=>{for(let i=0;;i++)try{await ref.set(JSON.parse(JSON.stringify({...b,u:Date.now()})));return true}catch(e){if(i>2||e?.code==='quota_exceeded'||e?.code==='invalid_argument'){fail.push(w);return false}await new Promise(r=>setTimeout(r,800*(i+1)))}};
  for(const f of R.folders)if(!folders.has(f.id)||how==='over'){const{id,...b}=f;if(await set(meta(id),b,'folder'))folders.set(id,f)}
  for(const e of R.events)if(!events.has(e.id)||how==='over'){const{id,...b}=e;if(await set(meta(id),b,'date'))events.set(id,e)}
  for(const a of R.activity)if(!acts.has(a.id)){const{id,...b}=a;if(await set(meta(id),b,'activity'))acts.set(id,a)}
  for(const n of want){bm(`Restoring note ${++done} of ${want.length}`);let ok=true;
    for(const p of pages.filter(p=>p.n===n.id)){const{id,...b}=p;ok=await set(pcol().doc(pm[id]),{...b,n:map[n.id],bg:am[b.bg]||(b.bg?b.bg:''),items:b.items.map(i=>i.a?{...i,a:am[i.a]||i.a}:i)},'page')&&ok}
    const c={...n,id:map[n.id],pages:n.pages.map(i=>pm[i]).filter(Boolean),title:map[n.id]!==n.id?label(n)+' (restored)':n.title},{id,...b}=c;if(await set(meta(id),b,'note'))notes.set(id,c)}
  if(prefs&&R.prefs){for(const k in S0)if(typeof R.prefs[k]===typeof S0[k]&&k!=='backup')S[k]=R.prefs[k];if(!/^#[\da-f]{6}$/i.test(S.accent))S.accent=S0.accent;keep();look()}
  return{n:done,fail};
}
function restoreDlg(R,title='Restore this backup?'){
  const same=R.notes.filter(n=>notes.has(n.id)).length,N=R.notes.length;
  const fin=how=>async()=>{const p=$('#rp')?.checked;busyDlg('Restoring','Starting…');const r=await putBack(R,how,p);render();dlg(`<h2>${r.fail.length?'Restored, with some gaps':'Restored'}</h2><p>${r.n} note${r.n===1?'':'s'} put back.${r.fail.length?` ${r.fail.length} item${r.fail.length>1?'s':''} couldn't be saved (${[...new Set(r.fail)].join(', ')}). Keep the backup file and try again.`:''}</p><div class="end"><button class="btn pri" data-d="x">Done</button></div>`);return r};
  dlg(`<h2>${title}</h2><p>It has ${N} note${N===1?'':'s'}, ${R.folders.length} folder${R.folders.length===1?'':'s'}, ${R.notes.reduce((a,n)=>a+n.cards.length,0)} flashcards and ${Object.keys(R.pictures).length} pictures.${R.skipped?` ${R.skipped} damaged item${R.skipped>1?'s':''} will be left out.`:''}</p>${same?`<p>${same} of these note${same>1?'s are':' is'} already in your Satchel. What should happen to ${same>1?'those':'it'}?</p>`:''}${R.prefs?'<label class="tg"><input type="checkbox" id="rp"><span>Also use the settings from the backup</span></label>':''}<div class="end col">${same?`<button class="btn pri" data-d="skip">Keep mine, only add what's missing</button><button class="btn" data-d="copy">Keep both copies</button><button class="btn bad" data-d="over">Replace mine with the backup</button>`:'<button class="btn pri" data-d="skip">Restore</button>'}<button class="btn" data-d="x">Cancel</button></div>`,{skip:fin('skip'),copy:fin('copy'),over(){const f=fin('over');sure('Replace your notes?',`${same} note${same>1?'s':''} in your Satchel will be overwritten by the older copies in this file.`,'Replace',f)}});
}
const readBackup=t=>{try{restoreDlg(check(JSON.parse(t)))}catch(e){dlg(`<h2>That file can't be restored</h2><p>${esc(e instanceof SyntaxError?'It isn\'t a complete Satchel backup. Make sure you have all of the file or text.':e.message)}</p><p>Nothing was changed.</p><div class="end"><button class="btn" data-d="x">Close</button></div>`)}};
const restore=()=>dlg(`<h2>Restore a backup</h2><p>Choose a file you saved from Satchel, or paste the backup text. You'll see what's in it before anything changes.</p><button class="btn pri" data-d="file">Choose a file</button><label for="rt">Or paste it here</label><textarea id="rt" class="fld" rows="4"></textarea><div class="end"><button class="btn" data-d="x">Cancel</button><button class="btn" data-d="ok">Check this text</button></div>`,{file(){pick('.json,application/json',async f=>readBackup(await f.text()))},ok(){const t=$('#rt').value.trim();t?readBackup(t):$('#rt').focus()}});
async function moveIn(){busyDlg('Looking on this device','Reading your notes…');try{const R=check(await collect(null,bm,{db:dev,dev,base:'data/users/local'}));R.prefs=null;restoreDlg(R,'Copy these notes to your account?');const f=dact;['skip','copy'].forEach(k=>{const g=f[k];f[k]=async()=>{const r=await g();if(r&&!r.fail.length){ls('moved',1);say('')}}})}catch(e){dlg(`<h2>Those notes couldn't be read</h2><p>${esc(e.message)}</p><div class="end"><button class="btn" data-d="x">Close</button></div>`)}}

/* typed notes as Markdown */
const toMd=el=>{const go=(n,d=0)=>[...n.childNodes].map(c=>{if(c.nodeType===3)return c.data;const t=c.tagName,i=()=>go(c,d);switch(t){case'H1':return`\n# ${i()}\n`;case'H2':return`\n## ${i()}\n`;case'B':case'STRONG':return`**${i()}**`;case'I':case'EM':return`*${i()}*`;case'S':case'STRIKE':return`~~${i()}~~`;case'MARK':return`==${i()}==`;case'BR':return'\n';case'BLOCKQUOTE':return'\n'+i().trim().split('\n').map(l=>'> '+l).join('\n')+'\n';case'UL':case'OL':return'\n'+[...c.children].map((l,k)=>'  '.repeat(d)+(t==='OL'?`${k+1}. `:c.classList.contains('check')?`- [${l.classList.contains('done')?'x':' '}] `:'- ')+go(l,d+1).trim()).join('\n')+'\n';case'TABLE':{const R=[...c.rows].map(r=>'| '+[...r.cells].map(x=>go(x).trim().replace(/\|/g,'\\|').replace(/\n/g,' ')).join(' | ')+' |');R.splice(1,0,'|'+' --- |'.repeat(c.rows[0]?.cells.length||1));return'\n'+R.join('\n')+'\n'}case'P':case'DIV':return'\n'+i()+'\n';default:return i()}}).join('');return go(el).replace(/\n{3,}/g,'\n\n').trim()+'\n'};
const exportMd=async()=>{const n=cur;try{await saveFile((label(n).replace(/[^\p{L}\d _-]/gu,'').trim()||'Note')+'.md',`# ${label(n)}\n\n${toMd(docP)}`)}catch{toast('The file couldn\'t be saved here.')}};

;
/* ---------- making notes ---------- */
/* sheet columns: [heading, width share, 1 if money]. Printed rows: '#' heading, '>' indent, '|n' rule above money column n ('*' for all), '!' double rule below */
const SIDE=n=>[['Date',62],['Details',170],['F',34],...n],TS=[...SIDE([['$',110,1]])],ST=['Details',500],M3=[['$',150,1],['$',150,1],['$',150,1]];
const E=n=>Array(n).fill('');
const SHEETS={
 Everyday:{ruled:'Notebook',blank:'Blank',grid:'Squared',dots:'Dotted',graph:'Graph',cornell:'Cornell',ledger:'Plain ledger'},
 'POA books':{
  journal:['General journal',{c:[['Date',90],['Details',470],['F',50],['Dr\n$',150,1],['Cr\n$',150,1]]}],
  sales:['Sales book',{c:[['Date',90],['Customer and details',380],['Invoice no.',90],['F',50],['Amount\n$',140,1],['Total\n$',140,1]]}],
  purch:['Purchases book',{c:[['Date',90],['Supplier and details',380],['Invoice no.',90],['F',50],['Amount\n$',140,1],['Total\n$',140,1]]}],
  retin:['Returns inwards book',{c:[['Date',90],['Customer and details',380],['Credit note no.',90],['F',50],['Amount\n$',140,1],['Total\n$',140,1]]}],
  retout:['Returns outwards book',{c:[['Date',90],['Supplier and details',380],['Debit note no.',90],['F',50],['Amount\n$',140,1],['Total\n$',140,1]]}],
  cash2:['Two-column cash book',{two:1,c:SIDE([['Cash\n$',92,1],['Bank\n$',92,1]])}],
  cash3:['Three-column cash book',{two:1,c:SIDE([['Disc. allowed\n$',76,1],['Cash\n$',76,1],['Bank\n$',76,1]]),d:SIDE([['Disc. received\n$',76,1],['Cash\n$',76,1],['Bank\n$',76,1]])}],
  petty:['Petty cash book',{c:[['Receipts\n$',92,1],['Date',62],['Details',190],['Voucher no.',68],['Total\n$',92,1],['',84,1],['',84,1],['',84,1],['',84,1],['F',34],['Ledger\n$',84,1]],b:[['Analysis of payments',5,9]]}]},
 'POA ledgers':{
  tacc:['Ledger account',{two:1,c:TS}],
  tacc3:['Three ledger accounts',{two:1,c:TS,n:8,h:1},{two:1,c:TS,n:8,h:1},{two:1,c:TS,n:7,h:1}],
  running:['Running balance ledger',{c:[['Date',90],['Details',380],['F',50],['Dr\n$',130,1],['Cr\n$',130,1],['Balance\n$',140,1]]}],
  trial:['Trial balance',{c:[['Account',560],['F',50],['Dr\n$',160,1],['Cr\n$',160,1]]}],
  slca:['Sales ledger control',{two:1,c:TS}],plca:['Purchases ledger control',{two:1,c:TS}],
  partners:['Partners\' accounts',{two:1,c:[['Date',56],['Details',140],['Partner\n$',92,1],['Partner\n$',92,1],['Partner\n$',92,1]]}]},
 'POA statements':{
  stmt:['Statement paper',{c:[ST,...M3]}],
  income:['Income statement',{c:[ST,...M3],r:['Sales','Less: Returns inwards','Net sales|1','#Less: Cost of sales','Opening inventory','Purchases','Add: Carriage inwards','Less: Returns outwards','Net purchases|0','Cost of goods available for sale|1','Less: Closing inventory','Cost of sales|1','Gross profit|2','#Add: Other income',...E(2),'#Less: Expenses',...E(8),'Total expenses|1','Net profit|2!']}],
  balance:['Balance sheet',{c:[ST,['Cost\n$',150,1],['Accum. depreciation\n$',150,1],['Net book value\n$',150,1]],r:['#Non-current assets',...E(3),'Total non-current assets|2','#Current assets','Inventory','Accounts receivable','>Less: Provision for doubtful debts','Prepayments','Bank and cash','Total current assets|1','#Less: Current liabilities','Accounts payable','Accruals','Total current liabilities|0','Working capital|1','Total assets less current liabilities|2!','#Financed by','Capital at start','Add: Net profit','Less: Drawings','Capital at end|2','Add: Long-term liabilities','Capital employed|2!']}],
  manuf:['Manufacturing account',{c:[ST,...M3.slice(1)],r:['#Direct materials','Opening inventory of raw materials','Add: Purchases of raw materials','Add: Carriage inwards','Less: Closing inventory of raw materials','Cost of raw materials consumed|0','Direct labour','Direct expenses','Prime cost|1','#Add: Factory overheads',...E(7),'Total factory overheads|0','','Add: Opening work in progress','Less: Closing work in progress','Cost of production|1!','','Units produced','Unit cost']}],
  approp:['Appropriation account',{c:[ST,...M3],r:['Net profit','#Add: Interest on drawings','>Partner','>Partner','Total|1','','#Less: Interest on capital','>Partner','>Partner','#Less: Salaries','>Partner','>Partner','Total|1','Residual profit|2','','#Share of residual profit','>Partner','>Partner','Total|2!']}],
  bankrec:['Bank reconciliation',{two:1,c:TS,n:9,t:'Adjusted cash book'},{c:[ST,...M3.slice(1)],t:'Bank reconciliation statement',r:['Balance as per adjusted cash book','#Add: Unpresented cheques',...E(4),'Total|0','#Less: Deposits not yet credited',...E(3),'Balance as per bank statement|1!']}],
  recpay:['Receipts and payments',{two:1,l:'Receipts',q:'Payments',c:TS}]},
 'POA stock, pay, budgets':{
  stock:['Inventory record',{c:[['Date',90],['Qty',70],['Unit cost\n$',95,1],['Total\n$',115,1],['Qty',70],['Unit cost\n$',95,1],['Total\n$',115,1],['Qty',70],['Unit cost\n$',95,1],['Total\n$',115,1]],b:[['Receipts',1,4],['Issues',4,7],['Balance',7,10]]}],
  payroll:['Payroll sheet',{c:[['Employee',190],['Hours',58],['Basic pay\n$',88,1],['Over-time\n$',80,1],['Gross pay\n$',90,1],['NIS\n$',70,1],['NHT\n$',70,1],['Ed. tax\n$',70,1],['PAYE\n$',78,1],['Other\n$',70,1],['Net pay\n$',92,1]],b:[['Deductions',5,10]]}],
  cashflow:['Six-month cash flow',{c:[['Details',270],...[1,2,3,4,5,6].map(i=>['Month '+i+'\n$',104,1]),['Total\n$',106,1]],r:['#Receipts',...E(6),'Total receipts|*','','#Payments',...E(10),'Total payments|*','Net cash flow|*','Opening balance','Closing balance|*!']}],
  budget:['Sales and production budgets',...[['Sales budget',['Units to sell','Selling price per unit','Sales revenue']],['Production budget',['Units to sell','Add: Closing inventory','Less: Opening inventory','Units to produce|*!']]].map(([t,r])=>({t,n:11,r,c:[['Details',340],['Month 1',150,1],['Month 2',150,1],['Month 3',150,1],['Total',150,1]]}))]},
 'POA documents':Object.fromEntries([['invoice','Invoice','Invoice no.'],['cnote','Credit note','Credit note no.'],['dnote','Debit note','Debit note no.']].map(([k,l,n])=>[k,[l,{f:['From','To',n,'Date'],n:18,c:[['Quantity',110],['Description',470],['Unit price\n$',170,1],['Amount\n$',180,1]],r:[...E(k==='invoice'?15:17),...(k==='invoice'?['>Subtotal|3','>Less: Trade discount']:[]),'>Total|3!'],a:k==='invoice'?['Terms']:['Reason']}]]).concat([
  ['voucher',['Petty cash vouchers',...[1,2].map(()=>({t:'Petty cash voucher',f:['Voucher no.','Date'],n:5,c:[['Details of payment',700],['Amount\n$',230,1]],r:[...E(4),'>Total|1!'],a:['Received by','Approved by']}))]],
  ['receipt',['Receipts',...[1,2,3].map(()=>({t:'Receipt',f:['Receipt no.','Date','Received from','The sum of','For','Amount $'],a:['Signed']}))]]]))
};
const PAPERS={},SPEC={},GRP={};for(const[g,o]of Object.entries(SHEETS))for(const[k,v]of Object.entries(o)){GRP[k]=g;if(typeof v==='string')PAPERS[k]=v;else{PAPERS[k]=v[0];SPEC[k]=v.slice(1)}}
function sheet(c,p,l,m){
  const X=36,W=928,R=40,t=p.tone==='dark'?'#a4acd2':p.tone==='yellow'?'#71611b':'#55608f',parts=SPEC[p.paper],form=parts[0].f;
  const L=(x,y,x2,y2,s=l,w=1.3)=>{c.strokeStyle=s;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke()};
  const T=(s,x,y,z=17,b=500,al='left')=>{c.font=`${b} ${z}px Figtree,sans-serif`;c.fillStyle=t;c.textAlign=al;c.textBaseline='middle';c.fillText(s,x,y)};
  c.save();let y=34;T(PAPERS[p.paper],X,y,19,600);y=form?56:128;if(!form&&!parts[0].h)L(X,84,W-60,84);if(!form&&parts[0].h)y=52;
  parts.forEach((q,qi)=>{
    if(q.t){T(q.t,X,y+(q.two?6:18),19,600);y+=q.two?46:38}
    if(q.h){L(X+250,y+36,X+W-250,y+36);y+=44}
    if(q.f){q.f.forEach((n,i)=>{const h=i%2,wide=q.f.length>4&&i>1,x=wide?X:X+h*(W/2+14),w=wide?W:W/2-14,yy=wide?y+44+(i-1)*44:y+44*((i>>1)+1);T(n,x,yy-13);c.font='500 17px Figtree,sans-serif';L(x+c.measureText(n).width+10,yy,x+w,yy)});y+=44*(q.f.length>4?q.f.length-1:q.f.length/2)+22}
    if(q.c){
      if(q.two){T(q.l||'Dr',X,y-2,18,600);T(q.q||'Cr',X+W,y-2,18,600,'right');y+=14}
      const band=q.b?30:0,hh=60,top=y,n=q.n||Math.floor((p.h-30-y-band-hh)/R),y0=y+band+hh,bot=y0+n*R,sides=q.two?[[X,W/2,q.c],[X+W/2,W/2,q.d||q.c]]:[[X,W,q.c]];
      for(let i=1;i<n;i++)L(X,y0+i*R,X+W,y0+i*R);
      L(X,top,X+W,top,m,2);L(X,y0,X+W,y0,m,2);L(X,bot,X+W,bot,m,2);
      for(const[sx,sw,cols]of sides){
        const sum=cols.reduce((a,k)=>a+k[1],0),xs=[sx];cols.forEach(k=>xs.push(xs[xs.length-1]+k[1]/sum*sw));
        const inB=i=>q.b?.some(b=>i>b[1]&&i<b[2]);
        cols.forEach(([h,,mo],i)=>{if(i)L(xs[i],inB(i)?top+band:top,xs[i],bot,mo||cols[i-1][2]?m:l,mo&&!cols[i-1][2]?2:1.3);
          const cw=xs[i+1]-xs[i];if(mo&&cw>100&&h.includes('$'))L(xs[i+1]-cw*.24,y0,xs[i+1]-cw*.24,bot,l,.6);
          const ln=[];c.font='600 16px Figtree,sans-serif';h.split('\n').forEach(a=>{let u='';a.split(' ').forEach(w=>{if(u&&c.measureText(u+' '+w).width>cw-6){ln.push(u);u=w}else u=u?u+' '+w:w});ln.push(u)});
          const lh=ln.length>2?17:20;ln.forEach((a,k)=>{const big=Math.max(...ln.map(z=>{c.font='600 16px Figtree,sans-serif';return c.measureText(z).width}));T(a,(xs[i]+xs[i+1])/2,top+band+hh/2+(k-(ln.length-1)/2)*lh,Math.min(ln.length>2?14.5:16,16*(cw-6)/big),600,'center')})});
        q.b?.forEach(([h,a,b])=>{T(h,(xs[a]+xs[b])/2,top+band/2,16,600,'center');L(xs[a],top+band,xs[b],top+band);L(xs[a],top,xs[a],bot,m,2);if(b<cols.length)L(xs[b],top,xs[b],bot,m,2)});
        const mon=cols.map((k,i)=>k[2]?i:-1).filter(i=>i>=0),d0=cols.findIndex(k=>/^De|^Description/.test(k[0]));
        q.r?.forEach((o,i)=>{if(!o)return;const[a,u]=o.split('|'),yy=y0+i*R,hd=a[0]==='#',ind=a[0]==='>';T(a.replace(/^[#>]/,''),xs[d0]+10+(ind?26:0),yy+R/2+4,17,hd?600:500);
          if(u){const db=u.endsWith('!'),z=u.replace('!','');(z==='*'?mon:[q.f?mon[mon.length-1]:mon[+z]]).forEach(k=>{L(xs[k]+5,yy,xs[k+1]-5,yy,t,2);if(db){L(xs[k]+5,yy+R-5,xs[k+1]-5,yy+R-5,t,2);L(xs[k]+5,yy+R,xs[k+1]-5,yy+R,t,2)}})}});
      }
      if(q.two)L(X+W/2,top,X+W/2,bot,m,3.5);
      y=bot+30;
    }
    q.a?.forEach((n,i)=>{const w=W/q.a.length-14,x=X+i*(W/q.a.length+7);T(n,x,y+17);c.font='500 17px Figtree,sans-serif';L(x+c.measureText(n).width+10,y+30,x+w,y+30)});if(q.a)y+=58;
    if(qi<parts.length-1){if(q.f){c.setLineDash([10,9]);L(0,y+8,1000,y+8,t,1.3);c.setLineDash([])}y+=q.h?2:32}
  });
  c.restore();
}
const TONES={white:['#ffffff','#b9c6ec','#f0a3ab'],yellow:['#fff7c4','#d6c777','#e79a8c'],dark:['#20222d','#444860','#7a4a5c']};
function make(t,o={}){
  const n={id:'n'+uid(),k:'n',t,title:o.title||'',f:o.f??(view.k==='f'?view.id:''),tags:[],c:Date.now(),m:Date.now(),pages:[uid()],txt:'',paper:o.paper||S.paper,tone:o.tone||S.tone};
  notes.set(n.id,n);const p={id:n.pages[0],n:n.id,items:[],paper:n.paper,tone:n.tone,h:1414,html:''};
  if(o.pages){n.pages=o.pages.map(p=>p.id);o.pages.forEach(p=>p.n=n.id)}
  if(o.pages){saveN(n);openNote(n.id,o.pages);o.pages.forEach(savePg)}else{born.add(n.id);made.add(n.id);openNote(n.id,[p])}return n;
}
const paperPick=(p,t)=>`<div class="cols" id="grps">${Object.keys(SHEETS).map(g=>`<button class="chip" data-d="pg" data-g="${esc(g)}">${esc(g)}</button>`).join('')}</div><div class="pick"><div class="papers"></div><figure><canvas id="pv" width="720" height="1018"></canvas><figcaption></figcaption></figure></div><label>Paper colour</label><div class="cols">${Object.entries(TONES).map(([k,v])=>`<button class="sw ${k===t?'on':''}" data-d="pt" data-t="${k}" aria-label="${k} paper"><span style="background:${v[0]}"></span></button>`).join('')}</div>`;
const drawSheet=(cv,k,tone,W=cv.width)=>{const c=cv.getContext('2d'),w=SPEC[k]?1000:700;c.setTransform(W/w,0,0,W/w,0,0);paper(c,{paper:k,tone,h:cv.height*w/W},w)};
const paperActs=s=>{let g=GRP[s.paper]||'Everyday';const big=()=>{const c=$('#pv');if(!c)return;drawSheet(c,s.paper,s.tone);c.nextElementSibling.textContent=PAPERS[s.paper]};const d=()=>{big();
    D.querySelectorAll('[data-g]').forEach(b=>b.classList.toggle('on',b.dataset.g===g));
    D.querySelector('.papers').innerHTML=Object.keys(SHEETS[g]).map(k=>`<button data-d="pp" data-p="${k}" class="${k===s.paper?'on':''}" aria-pressed="${k===s.paper}"><canvas width="300" height="360"></canvas>${esc(PAPERS[k])}</button>`).join('');
    D.querySelectorAll('[data-p]').forEach(b=>{const c=b.firstChild.getContext('2d'),k=b.dataset.p,w=SPEC[k]?1000:500;c.setTransform(300/w,0,0,300/w,0,0);paper(c,{paper:k,tone:s.tone,h:SPEC[k]?1414:600},w)})};
  setTimeout(d);return{pg(b){g=b.dataset.g;d()},pp(b){s.paper=b.dataset.p;D.querySelectorAll('[data-p]').forEach(x=>x.classList.toggle('on',x===b));big()},pt(b){s.tone=b.dataset.t;D.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x===b));d()}}};
function notebookDlg(){const s={paper:S.paper,tone:S.tone};dlg(`<h2>New notebook</h2><label for="nn">Title</label><input id="nn" class="fld" placeholder="Untitled"><label>First sheet</label>${paperPick(s.paper,s.tone)}<div class="end"><button class="btn" data-d="x">Cancel</button><button class="btn pri" data-d="ok">Start writing</button></div>`,{...paperActs(s),ok(){S.tone=s.tone;if(!SPEC[s.paper])S.paper=s.paper;keep();const t=$('#nn').value.trim();D.close();make('ink',{title:t,...s})}})}
const pick=(acc,f,cam)=>{const i=document.createElement('input');i.type='file';i.accept=acc;if(cam)i.setAttribute('capture','environment');i.style.display='none';document.body.append(i);i.onchange=()=>{const x=i.files[0];i.remove();if(x)f(x)};i.click()};
const lib=u=>new Promise((y,n)=>{if(document.querySelector(`script[src="${u}"]`)?.ok)return y();const s=document.createElement('script');s.src=u;s.onload=()=>{s.ok=1;y()};s.onerror=n;document.head.append(s)});
const toURL=b=>new Promise(y=>{const r=new FileReader();r.onload=()=>y(r.result);r.readAsDataURL(b)});
const store=async b=>{if(!assets)throw Error('Pictures and PDFs can\'t be saved in this view.');return(await assets.upload(b)).id};
const CD='https://cdnjs.cloudflare.com/ajax/libs/';
const importPdf=()=>pick('application/pdf',async file=>{
  const pr=m=>dlg(`<h2>Importing PDF</h2><p>${esc(m)}</p>`);pr('Reading the file…');
  try{await lib(CD+'pdf.js/3.11.174/pdf.min.js');pdfjsLib.GlobalWorkerOptions.workerSrc=CD+'pdf.js/3.11.174/pdf.worker.min.js';
    const d=await pdfjsLib.getDocument({data:await file.arrayBuffer(),isEvalSupported:false}).promise,N=Math.min(d.numPages,80),out=[];
    for(let i=1;i<=N;i++){pr(`Page ${i} of ${N}`);const g=await d.getPage(i),v0=g.getViewport({scale:1}),v=g.getViewport({scale:1500/v0.width}),c=document.createElement('canvas');c.width=v.width;c.height=v.height;await g.render({canvasContext:c.getContext('2d'),viewport:v}).promise;const b=await new Promise(y=>c.toBlob(y,'image/jpeg',.82));out.push({id:uid(),items:[],paper:'blank',tone:'white',h:Math.round(1000*v.height/v.width),bg:await store(b),html:''});c.width=0}
    D.close();make('ink',{title:file.name.replace(/\.pdf$/i,''),pages:out});if(d.numPages>N)toast(`Imported the first ${N} of ${d.numPages} pages`);
  }catch(e){dlg(`<h2>That PDF didn't import</h2><p>${esc(e?.message||'The file couldn\'t be read.')}</p><div class="end"><button class="btn" data-d="x">Close</button></div>`)}});


;
/* ---------- drawing ---------- */
const imgs=new Map();
const pic=a=>{let o=imgs.get(a);if(!o){o=new Image();o.onload=()=>{o.ok=1;for(const p of pgs)if(p.bg===a||p.items.some(i=>i.a===a))paint(p)};o.src=srcOf(a);imgs.set(a,o)}return o};
const col=(c,p)=>c==='ink'?(p.tone==='dark'?'#f3f4fb':'#15172b'):c;
function paper(c,p,W=1000){
  const[b,l,m]=TONES[p.tone]||TONES.white,H=p.h;c.fillStyle=b;c.fillRect(0,0,W,H);
  if(p.bg){const i=pic(p.bg);if(i.ok)c.drawImage(i,0,0,W,H);return}
  c.lineWidth=1.3;c.strokeStyle=l;const L=(x,y,X,Y,s)=>{c.beginPath();if(s)c.strokeStyle=s;c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.strokeStyle=l};
  if(SPEC[p.paper])return sheet(c,p,l,m);
  if(p.paper==='ruled'){for(let y=120;y<H-20;y+=40)L(0,y,W,y);L(100,0,100,H,m)}
  if(p.paper==='grid'){for(let y=40;y<H;y+=40)L(0,y,W,y);for(let x=40;x<W;x+=40)L(x,0,x,H)}
  if(p.paper==='graph'){for(let i=0,s=10;i*s<Math.max(W,H);i++){c.lineWidth=i%10===0?2:i%5===0?1.2:.5;if(i*s<H)L(0,i*s,W,i*s);if(i*s<W)L(i*s,0,i*s,H)}}
  if(p.paper==='dots'){c.fillStyle=l;for(let y=40;y<H;y+=40)for(let x=40;x<W;x+=40){c.beginPath();c.arc(x,y,2.4,0,7);c.fill()}}
  if(p.paper==='cornell'){const q=W*.28,z=H*.8;for(let y=140;y<z;y+=40)L(q,y,W,y);L(0,100,W,100,m);L(q,100,q,z,m);L(0,z,W,z,m)}
  if(p.paper==='ledger'){for(let y=120;y<H-20;y+=40)L(0,y,W,y);[.1,.36,.5,.6,.86].forEach(x=>L(W*x,80,W*x,H,m));c.lineWidth=3;L(W*.5,80,W*.5,H,m);L(0,80,W,80,m)}
}
const PF={ball:()=>1,fountain:p=>.45+p*1.1,brush:p=>.15+p*1.9*Math.max(.4,p)*1.6};
const wrap=(c,it)=>{const o=[];for(const ln of it.text.split('\n')){let l='';for(const w of ln.split(/(?<=\s)/)){if(l&&c.measureText((l+w).trimEnd()).width>it.w){o.push(l);l=''}l+=w;while(c.measureText(l.trimEnd()).width>it.w&&l.length>1){let k=l.length-1;while(k>1&&c.measureText(l.slice(0,k)).width>it.w)k--;o.push(l.slice(0,k));l=l.slice(k)}}o.push(l)}return o};
const mc=document.createElement('canvas').getContext('2d');
const textH=it=>{mc.font=`${it.s}px Figtree,sans-serif`;return wrap(mc,it).length*it.s*1.35};
function draw(c,it,pg,from=0){
  if(it.t==='s'){const p=it.p,n=p.length/3;c.strokeStyle=c.fillStyle=col(it.c,pg);c.lineCap=c.lineJoin='round';c.setLineDash([]);
    if(it.k==='hi'||it.k==='dash'||it.r){c.save();if(it.k==='hi'){c.globalAlpha=.42;c.lineCap='butt'}if(it.k==='dash')c.setLineDash([it.w*2.6,it.w*2.6]);c.lineWidth=it.w;c.beginPath();c.moveTo(p[0],p[1]);if(it.r)for(let i=1;i<n;i++)c.lineTo(p[i*3],p[i*3+1]);else{for(let i=1;i<n-1;i++)c.quadraticCurveTo(p[i*3],p[i*3+1],(p[i*3]+p[i*3+3])/2,(p[i*3+1]+p[i*3+4])/2);c.lineTo(p[n*3-3]+.1,p[n*3-2])}if(it.z)c.closePath();c.stroke();c.restore();return}
    const f=PF[it.k]||PF.ball;if(n===1){c.beginPath();c.arc(p[0],p[1],it.w*f(p[2])/2,0,7);c.fill();return}
    for(let i=Math.max(1,from);i<n;i++){const a=i*3-3,b=i*3,z=i>1?a-3:a;c.lineWidth=Math.max(.6,it.w*f((p[a+2]+p[b+2])/2));c.beginPath();c.moveTo((p[z]+p[a])/2,(p[z+1]+p[a+1])/2);c.quadraticCurveTo(p[a],p[a+1],(p[a]+p[b])/2,(p[a+1]+p[b+1])/2);if(i===n-1)c.lineTo(p[b],p[b+1]);c.stroke()}
  }else if(it.t==='x'){c.font=`${it.s}px Figtree,sans-serif`;c.textBaseline='middle';c.fillStyle=col(it.c,pg);wrap(c,it).forEach((l,i)=>c.fillText(l.trimEnd(),it.x,it.y+it.s*1.35*(i+.5)))}
  else if(it.t==='i'){const i=pic(it.a);if(i.ok)c.drawImage(i,it.x,it.y,it.w,it.h);else{c.fillStyle='#8883';c.fillRect(it.x,it.y,it.w,it.h)}}
  else if(it.t==='t'){c.save();if(shown.has(it.i)){c.globalAlpha=.18}c.fillStyle=it.c;c.fillRect(it.x,it.y,it.w,it.h);c.beginPath();c.rect(it.x,it.y,it.w,it.h);c.clip();c.strokeStyle='#ffffff70';c.lineWidth=7;for(let x=it.x-it.h;x<it.x+it.w;x+=24){c.beginPath();c.moveTo(x,it.y+it.h);c.lineTo(x+it.h,it.y);c.stroke()}c.restore()}
}
const Z=it=>it.t==='i'?0:it.k==='hi'?1:it.t==='t'?3:2;
const drawPg=(c,p,W,skip)=>{const s=W/1000;c.setTransform(s,0,0,s,0,0);paper(c,p);for(let z=0;z<4;z++)for(const it of p.items)if(Z(it)===z&&!skip?.has(it.i)&&it.i!==editing)draw(c,it,p)};
const shown=new Set();let editing=null;
function paint(p,skip){if(!p.vis||!p.cv)return;const w=Math.round(Math.min(p.el.clientWidth*Math.min(devicePixelRatio||1,2.5),2300)),h=Math.round(w*p.h/1000);if(p.cv.width!==w||p.cv.height!==h){p.cv.width=w;p.cv.height=h}drawPg(p.cv.getContext('2d'),p,w,skip)}
document.fonts?.ready.then(()=>pgs.forEach(p=>paint(p)));

/* ---------- editor ---------- */
let cur=null,pgs=[],zoom=1,un=[],re=[],off=null,sel=null,clip=null,docP=null;
const lc=document.createElement('canvas');
const bodyPg=p=>({n:p.n,paper:p.paper||'',tone:p.tone||'',h:p.h||1414,bg:p.bg||'',rev:p.rev,html:p.html||'',items:p.items.map(packI)});
const savePg=p=>{keepVersion(p);p.rev=uid();put('p:'+p.id,()=>bodyPg(p))};
const load=(id,b)=>{const p={id,n:b.n,paper:b.paper,tone:b.tone,h:b.h||1414,bg:b.bg||'',rev:b.rev,html:b.html||'',items:(b.items||[]).map(openI)};p.prev=stateOf(p);return p};
function openNote(id,fresh){
  const n=notes.get(id);if(!n)return;cur=n;un=[];re=[];pgs=[];zoom=1;sel=null;docP=null;seenIn=Date.now();closeAll();$('#ed').hidden=false;document.body.classList.add('editing');if(!born.has(id)){n.o=Date.now();saveN(n)}
  $('#top').innerHTML=ib('close','back','Back to notes')+`<input id="nt" aria-label="Note title" placeholder="${esc(n.title?'Untitled':label(n))}" value="${esc(n.title)}" autocomplete="off"><span id="st"></span>`+ib('undo','undo','Undo')+ib('redo','redo','Redo')+ib('findin','find','Find in this note')+(n.t==='ink'?ib('pages','pages','All pages'):'')+ib('cards','card','Flashcards')+ib('emenu','more','Note options');
  $('#nt').oninput=e=>{n.title=e.target.value;saveN(n,1)};stat();
  $('#scroll').innerHTML=n.t==='ink'?'<div id="pages"></div>':'';$('#zoom').hidden=n.t!=='ink';$('#opt').hidden=n.t!=='ink';bar();
  const src=fresh;
  if(src){pgs=src;mount()}
  else{$('#scroll').insertAdjacentHTML('afterbegin','<p id="ld" style="padding:20px;margin:0">Opening note…</p>');
    let got=false;const lt=setTimeout(()=>{if(!got&&$('#ld'))$('#ld').textContent='This note is taking a while to load. Check your connection.'},10000);
    off=pcol().where('n','==',id).onSnapshot(q=>{
      if(cur!==n)return;
      if(!got){if(q.metadata.fromCache&&q.size<n.pages.length)return;got=true;clearTimeout(lt);const m=new Map(q.docs.map(d=>[d.id,load(d.id,d.data())]));pgs=n.pages.map(i=>m.get(i)).filter(Boolean);
        if(!pgs.length){pgs=[{id:uid(),n:id,items:[],paper:n.paper,tone:n.tone,h:1414,html:''}];n.pages=[pgs[0].id]}$('#ld')?.remove();mount();return}
      q.docs.forEach(d=>{if(pend.has('p:'+d.id)||busy.has('p:'+d.id))return;const b=d.data(),p=pgs.find(x=>x.id===d.id);
        if(p){if(p.rev===b.rev||live1)return;if(n.t==='doc'){if(document.activeElement!==docP){Object.assign(p,load(d.id,b));docP.innerHTML=clean(p.html)}}else{const{items,paper,tone,rev,bg}=load(d.id,b);Object.assign(p,{items,paper,tone,rev,bg});desel();paint(p)}}
        else if(n.pages.includes(d.id)&&n.t==='ink'){pgs.push(load(d.id,b));pgs.sort((a,b)=>n.pages.indexOf(a.id)-n.pages.indexOf(b.id));layout()}});
    },()=>{clearTimeout(lt);if($('#ld'))$('#ld').textContent='This note couldn\'t be loaded. Go back and try again.'});
  }
}
const mount=()=>{if(cur.t==='ink'){layout();$('#scroll').scrollTop=0}else mountDoc()};
function thumb(){if(!cur||cur.t!=='ink'||!pgs[0])return;try{const c=document.createElement('canvas');c.width=200;c.height=260;drawPg(c.getContext('2d'),pgs[0],200);const u=c.toDataURL('image/jpeg',.55);if(u!==cur.th&&u.length<40000){cur.th=u;saveN(cur)}}catch{}}
const isBlank=n=>!n.title.trim()&&!n.cards?.length&&!n.tags?.length&&!n.pin&&pgs.length<2&&pgs.every(p=>!p.items.length&&!p.bg&&!p.html.replace(/<(?!table|li)[^>]*>|&nbsp;|\s/g,''));
function closeNote(){endText();desel();findBar(false);const n=cur,fresh=born.has(n.id),blank=pgs.length&&(fresh||made.has(n.id))&&isBlank(n);if(!blank&&!fresh)thumb();off?.();off=null;const ids=pgs.map(p=>p.id);cur=null;pgs=[];io.disconnect();$('#scroll').innerHTML='';$('#ed').hidden=true;document.body.classList.remove('editing');
  if(fresh||blank){notes.delete(n.id);born.delete(n.id);if(!fresh){put('m:'+n.id,null,50);ids.forEach(i=>put('p:'+i,null,50))}toast('Empty note not kept')}flush();render()}
const io=new IntersectionObserver(es=>es.forEach(e=>{const p=pgs.find(x=>x.el===e.target);if(!p)return;p.vis=e.isIntersecting;if(p.vis)paint(p);else{p.cv.width=0;p.cv.height=0}}),{root:$('#scroll'),rootMargin:'70% 0px'});
const baseW=()=>Math.min($('#scroll').clientWidth-32,940);
function layout(){
  const box=$('#pages');if(!box)return;io.disconnect();box.innerHTML='';
  pgs.forEach((p,i)=>{const el=p.el=document.createElement('div');el.className='pg';p.cv=document.createElement('canvas');p.vis=false;el.append(p.cv);el.insertAdjacentHTML('beforeend',`<button class="ic pm" data-a="pmenu" data-i="${i}" aria-label="Options for page ${i+1}">${I('more')}</button>`);box.append(el)});
  box.insertAdjacentHTML('beforeend',`<div class="cols" style="gap:10px;justify-content:center"><button class="btn pri" data-a="addpg">Add same sheet</button><button class="btn" data-a="addsh">Add a different sheet</button></div>`);size();pgs.forEach(p=>io.observe(p.el));
}
function size(re=true){const w=baseW()*zoom;pgs.forEach(p=>{p.el.style.width=w+'px';p.el.style.height=w*p.h/1000+'px';p.el.style.setProperty('--s',w/1000);if(re)paint(p)});$('#zoom').innerHTML=ib('zo','minus','Zoom out')+`<span>${Math.round(zoom*100)}%</span>`+ib('zi','plus','Zoom in')}
function setZoom(z,cx,cy,re=true){const s=$('#scroll'),r=s.getBoundingClientRect();cx??=r.width/2;cy??=r.height/2;z=Math.max(.5,Math.min(4,z));const k=z/zoom,x=(s.scrollLeft+cx)*k-cx,y=(s.scrollTop+cy)*k-cy;zoom=z;size(re);s.scrollLeft=x;s.scrollTop=y}
new ResizeObserver(()=>{if(cur?.t==='ink'&&pgs[0]?.el)size()}).observe($('#scroll'));
const text4=()=>{cur.txt=pgs.flatMap(p=>p.items.filter(i=>i.t==='x').map(i=>i.text)).join('\n').slice(0,20000)};
function change(p,items){if(sizeI(items)>235000&&items.length>=p.items.length){toast('This page is full. Add a new page to keep writing.');paint(p);return false}un.push([p.id,p.items,items]);if(un.length>200)un.shift();re=[];p.items=items;after(p);return true}
const after=p=>{text4();paint(p);savePg(p);saveN(cur,1);ub()};
const ub=()=>{if(cur?.t!=='ink')return;$('[data-a=undo]').disabled=!un.length;$('[data-a=redo]').disabled=!re.length};
function hist(a,b,k){if(cur.t==='doc'){docP.focus();document.execCommand(k);return}endText();desel();const h=a.pop();if(!h)return;b.push(h);const p=pgs.find(x=>x.id===h[0]);if(p){p.items=k==='undo'?h[1]:h[2];after(p);const r=p.el.getBoundingClientRect(),s=$('#scroll').getBoundingClientRect();if(r.bottom<s.top||r.top>s.bottom)p.el.scrollIntoView()}ub()}

/* toolbars */
const TL=[['pen','Pen'],['hi','Highlighter'],['er','Eraser'],['lasso','Lasso: select and move'],['shape','Shapes'],['text','Text box'],['tape','Tape: cover answers'],['laser','Laser pointer'],['hand','Read and scroll']];
function bar(){
  if(cur.t==='doc'){const b=(c,l,t)=>`<button class="chip" data-x="${c}" aria-label="${t||l}" title="${t||l}">${l}</button>`;
    $('#tl').innerHTML=b('h1','Title')+b('h2','Heading')+b('p','Body')+'<i></i>'+b('bold','<b>B</b>','Bold')+b('italic','<em>I</em>','Italic')+b('underline','<u>U</u>','Underline')+b('strikeThrough','<s>S</s>','Strikethrough')+b('mark','<span style="background:var(--yel);color:#15172b;padding:1px 6px;border-radius:4px">Highlight</span>','Highlight')+'<i></i>'+b('ul',I('ul'),'Bullet list')+b('ol',I('ol'),'Numbered list')+b('check',I('chk'),'Checklist')+b('quote',I('quote'),'Boxed text')+b('table',I('tbl'),'Table');return}
  $('#tl').innerHTML=TL.map(([k,l])=>`<button class="ic ${S.tool===k?'on':''}" data-a="tool" data-t="${k}" aria-label="${l}" aria-pressed="${S.tool===k}" title="${l}">${I(k)}</button>`).join('')+'<i></i>'+ib('camera','cam','Take a photo')+ib('image','img','Add a picture')+(clip?ib('paste','paste','Paste'):'');
  const sw=(k,L)=>L.map(c=>`<button class="sw ${S[k]===c?'on':''}" data-a="set" data-k="${k}" data-v="${c}" aria-label="Colour ${c}"><span style="background:${c==='ink'?'#15172b':c}"></span></button>`).join('')+`<input type="color" id="cc" data-k="${k}" aria-label="Pick any colour" value="${/^#/.test(S[k])?S[k]:'#15172b'}">`;
  const wd=(k,L,m)=>L.map(w=>`<button class="wd ${S[k]===w?'on':''}" data-a="set" data-k="${k}" data-v="${w}" data-num="1" aria-label="Size ${w}"><span style="width:${Math.min(26,w*m+3)}px;height:${Math.min(26,w*m+3)}px"></span></button>`).join('');
  const ch=(k,o)=>Object.entries(o).map(([v,l])=>`<button class="chip ${S[k]===v?'on':''}" data-a="set" data-k="${k}" data-v="${v}">${l}</button>`).join('');
  const t=S.tool,fg=`<i></i><button class="chip ${S.finger?'on':''}" data-a="finger" aria-pressed="${S.finger}">Draw with finger</button>`;
  $('#opt').innerHTML=(t==='pen'?ch('pk',{fountain:'Fountain',ball:'Ballpoint',brush:'Brush',dash:'Dashed'})+'<i></i>'+wd('pw',[2,4,7,12],1.4)+'<i></i>'+sw('pc',PC):t==='hi'?wd('hw',[16,26,42],.5)+'<i></i>'+sw('hc',HC):t==='er'?ch('ek',{stroke:'Whole stroke',exact:'Exact'})+'<i></i>'+wd('ew',[12,24,50],.45)+'<i></i><button class="chip" data-a="clear">Clear page</button>':t==='shape'?'<span class="chip" style="padding-top:9px">Draw a line, box, triangle or circle</span>'+wd('sw',[2,4,7],1.4)+'<i></i>'+sw('sc',PC):t==='tape'?'<button class="chip" data-a="tapes">Show or hide all</button><i></i>'+sw('tc',FC.slice(0,8)):t==='text'?wd('xs',[20,26,38,56],.42)+'<i></i>'+sw('xc',PC):`<span class="chip" style="padding-top:9px">${{lasso:'Circle anything to move, resize, recolour or copy it',laser:'Point at things. The trail fades away',hand:'Scroll with one finger. Tap tape to peek under it'}[t]}</span>`)+(t==='hand'?'':fg);
  ub();
}
$('#opt').addEventListener('input',e=>{if(e.target.id==='cc'){S[e.target.dataset.k]=e.target.value;keep()}});
$('#opt').addEventListener('change',e=>{if(e.target.id==='cc')bar()});

/* ---------- pointer input ---------- */
let live1=null,pinch=null,touches=0,hold;
const sc=$('#scroll');
const at=e=>{const el=e.target.closest?.('.pg');return el&&pgs.find(p=>p.el===el)};
const pos=(p,e)=>{const r=p.r||p.el.getBoundingClientRect(),k=1000/r.width;return[(e.clientX-r.left)*k,(e.clientY-r.top)*k]};
const isUI=t=>t.closest?.('button,textarea,.sel');
const press=e=>e.pointerType==='pen'&&S.press?Math.max(.05,e.pressure||.3):.5;
/* the live layer sits over the page being written on */
const liveOn=p=>{const w=p.cv.width,h=p.cv.height;if(lc.width!==w||lc.height!==h){lc.width=w;lc.height=h}if(lc.parentNode!==p.el)p.cv.after(lc);const c=lc.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);c.setTransform(w/1000,0,0,w/1000,0,0);return c};
const wipe=()=>{lc.remove()};
const cancel=()=>{clearTimeout(hold);if(!live1)return;const p=live1.p;live1=null;wipe();paint(p)};
sc.addEventListener('touchstart',e=>{
  if(cur?.t!=='ink')return;const T=[...e.touches],pen=T.some(t=>t.touchType==='stylus');touches=T.length;
  if(isUI(e.target)&&T.length<2)return;
  if(pen){if(S.tool!=='hand')e.preventDefault();return}
  if(T.length>=2){e.preventDefault();cancel();const[a,b]=T;pinch={d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),z:zoom,x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,t:Date.now(),n:Math.max(T.length,pinch?.n||0),mv:pinch?.mv||false};return}
  if(S.finger&&S.tool!=='hand'&&e.target.closest('.pg'))e.preventDefault();
},{passive:false});
sc.addEventListener('touchmove',e=>{
  if(live1&&e.cancelable)e.preventDefault();
  if(pinch&&e.touches.length>=2){if(e.cancelable)e.preventDefault();const[a,b]=e.touches,d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),x=(a.clientX+b.clientX)/2,y=(a.clientY+b.clientY)/2,r=sc.getBoundingClientRect();
    if(!pinch.mv&&Math.abs(d-pinch.d)<12&&Math.hypot(x-pinch.x,y-pinch.y)<10)return;
    if(!pinch.mv){pinch.mv=true;pinch.d=d;pinch.x=x;pinch.y=y;return}
    sc.scrollLeft-=x-pinch.x;sc.scrollTop-=y-pinch.y;pinch.x=x;pinch.y=y;if(e.touches.length===2)setZoom(pinch.z*d/pinch.d,x-r.left,y-r.top,false)}
},{passive:false});
const tend=e=>{touches=e.touches.length;if(pinch&&!touches){const p=pinch;pinch=null;if(p.mv)size();else if(Date.now()-p.t<350)p.n>2?hist(re,un,'redo'):hist(un,re,'undo')}};
sc.addEventListener('touchend',tend);sc.addEventListener('touchcancel',tend);
for(const g of['gesturestart','gesturechange'])document.addEventListener(g,e=>e.preventDefault(),{passive:false});
sc.addEventListener('wheel',e=>{if(e.ctrlKey&&cur?.t==='ink'){e.preventDefault();const r=sc.getBoundingClientRect();setZoom(zoom*Math.exp(-e.deltaY/200),e.clientX-r.left,e.clientY-r.top)}},{passive:false});
const inR=(it,x,y)=>{const b=bbox([it]);return x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3]};
const tapTape=(p,x,y)=>{const t=[...p.items].reverse().find(i=>i.t==='t'&&inR(i,x,y));if(t){shown.has(t.i)?shown.delete(t.i):shown.add(t.i);paint(p)}return!!t};
sc.addEventListener('click',e=>{if(cur?.t!=='ink'||isUI(e.target))return;const p=at(e);if(p&&(S.tool==='hand'||(e.pointerType==='touch'&&!S.finger)))tapTape(p,...pos(p,e))});
sc.addEventListener('pointerdown',e=>{
  if(cur?.t!=='ink'||isUI(e.target)||e.button>0||live1||pinch)return;
  if(e.pointerType==='pen'&&!S.sawPen){S.sawPen=true;S.finger=false;keep();bar();toast('Pencil found. Fingers now scroll, so your palm won\'t leave marks.')}
  if(editing||$('#pages textarea')){endText();if(S.tool==='text')return}
  const p=at(e);if(!p||S.tool==='hand'||(e.pointerType==='touch'&&!S.finger))return;
  desel();p.r=null;p.r=p.el.getBoundingClientRect();const[x,y]=pos(p,e),t=S.tool;
  live1={p,id:e.pointerId,t,x,y,p0:[x,y],pts:[x,y,press(e)],n:0,sx:e.clientX,sy:e.clientY,far:false};
  if(t==='pen'||t==='shape'||t==='hi')live1.it={i:uid(),t:'s',k:t==='hi'?'hi':t==='shape'?'ball':S.pk,c:t==='hi'?S.hc:t==='shape'?S.sc:S.pc,w:t==='hi'?S.hw:t==='shape'?S.sw:S.pw,p:live1.pts};
  if(t==='er'){live1.items=p.items;rub(x,y)}
  live1.c=liveOn(p);tick();
});
let raf=0;
const tick=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;const L=live1;if(!L)return;const c=L.c,q=L.pts,n=q.length/3;
  const clr=()=>c.clearRect(0,0,1000,L.p.h);
  if(L.it){if(L.snap||L.it.k==='hi'||L.it.k==='dash'){clr();draw(c,L.it,L.p)}else{if(n===2)clr();draw(c,L.it,L.p,Math.max(1,L.n-1))}L.n=n}
  else if(L.t==='er'){clr();c.strokeStyle='#667';c.lineWidth=2;c.beginPath();c.arc(L.x,L.y,S.ew,0,7);c.stroke()}
  else if(L.t==='lasso'){clr();c.strokeStyle='#1f35d8';c.lineWidth=2.5;c.setLineDash([9,8]);c.beginPath();for(let i=0;i<n;i++)c.lineTo(q[i*3],q[i*3+1]);c.stroke()}
  else if(L.t==='tape'){clr();draw(c,{t:'t',i:'',c:S.tc,...boxOf(L)},L.p)}
  else if(L.t==='laser')laser(L)})};
const boxOf=L=>({x:Math.min(L.p0[0],L.x),y:Math.min(L.p0[1],L.y),w:Math.abs(L.x-L.p0[0]),h:Math.abs(L.y-L.p0[1])});
function laser(L){const c=L.c,q=L.pts;c.clearRect(0,0,1000,L.p.h);c.setLineDash([]);c.lineCap='round';const n=q.length/3;for(let i=Math.max(1,n-40);i<n;i++){c.strokeStyle=`rgba(255,30,50,${1-(n-i)/40})`;c.lineWidth=9;c.beginPath();c.moveTo(q[i*3-3],q[i*3-2]);c.lineTo(q[i*3],q[i*3+1]);c.stroke()}c.fillStyle='#ff1e32';c.beginPath();c.arc(L.x,L.y,9,0,7);c.fill()}
addEventListener('pointermove',e=>{
  const L=live1;if(!L||e.pointerId!==L.id)return;
  let ev=e.getCoalescedEvents?.()||[];if(!ev.length)ev=[e];
  for(const v of ev){let[x,y]=pos(L.p,v);if(L.it&&S.smooth){const k=1-S.smooth*.18,z=L.pts.length;x=L.pts[z-3]+(x-L.pts[z-3])*k;y=L.pts[z-2]+(y-L.pts[z-2])*k}const q=L.pts,d=Math.hypot(x-q[q.length-3],y-q[q.length-2]);const ox=L.x,oy=L.y;L.x=x;L.y=y;
    if(L.t==='er'){const k=Math.min(60,Math.ceil(Math.hypot(x-ox,y-oy)/(S.ew*.7))||1);for(let j=1;j<=k;j++)rub(ox+(x-ox)*j/k,oy+(y-oy)*j/k);continue}
    if(L.snap||d<1.6)continue;q.push(x,y,q[q.length-1]*.55+press(v)*.45);
    if(Math.hypot(v.clientX-L.sx,v.clientY-L.sy)>5){L.sx=v.clientX;L.sy=v.clientY;L.far=true;clearTimeout(hold);if(L.t==='pen')hold=setTimeout(()=>{if(live1===L&&snap(L))tick()},600)}}
  tick();
});
const fin=e=>{
  const L=live1;if(!L||e.pointerId!==L.id)return;clearTimeout(hold);if(e.type==='pointercancel')return cancel();
  live1=null;const{p,t}=L;p.r=null;
  if(L.it){if(S.smooth&&!L.snap&&L.far){p.r=p.el.getBoundingClientRect();L.pts.push(...pos(p,e),L.pts[L.pts.length-1]);p.r=null}if(t==='shape'&&!L.snap)snap(L);L.it.p=[...L.it.p];change(p,[...p.items,L.it])}
  else if(t==='er'){const now=p.items;if(now!==L.items){p.items=L.items;change(p,now)}}
  else if(t==='tape'){if(!L.far)tapTape(p,L.x,L.y);else{const b=boxOf(L);if(b.w>8&&b.h>5)change(p,[...p.items,{i:uid(),t:'t',c:S.tc,...b}])}}
  else if(t==='text'){const h=[...p.items].reverse().find(i=>i.t==='x'&&inR(i,L.x,L.y));editText(p,h||{i:uid(),t:'x',x:Math.min(L.x,900),y:L.y-S.xs*.7,w:Math.min(480,980-Math.min(L.x,900)),s:S.xs,c:S.xc,text:''},!h)}
  else if(t==='lasso'){const q=L.pts;let hit;if(!L.far)hit=[[...p.items].reverse().find(i=>inR(i,L.x,L.y))].filter(Boolean);else hit=p.items.filter(i=>{const s=sample(i);return s.filter(a=>inside(q,a[0],a[1])).length>=s.length*.6});if(hit.length)select(p,hit.map(i=>i.i))}
  if(t==='laser')setTimeout(()=>{if(!live1&&!sel)wipe()},500);else if(!sel)wipe();
};
addEventListener('pointerup',fin);addEventListener('pointercancel',fin);
function rub(x,y){const L=live1,p=L.p,r=S.ew;let ch=false,o=[];for(const it of p.items){if(it.t!=='s'){o.push(it);continue}const q=it.p,R=r+it.w/2,n=q.length/3;let hit=false;for(let i=0;i<n&&!hit;i++)hit=near(q,i,n,x,y,R,it.z);if(!hit){o.push(it);continue}ch=true;if(S.ek==='stroke')continue;
    let Q=[];{for(let i=0;i<n-(it.z?0:1);i++){const a=i*3,b=(i+1)%n*3,d=Math.hypot(q[b]-q[a],q[b+1]-q[a+1]),k=Math.max(1,Math.ceil(d/4));for(let j=0;j<k;j++)Q.push(q[a]+(q[b]-q[a])*j/k,q[a+1]+(q[b+1]-q[a+1])*j/k,q[a+2]+(q[b+2]-q[a+2])*j/k)}if(it.z)Q.push(q[0],q[1],.5);else Q.push(...q.slice(-3))}
    let run=[];const end=()=>{if(run.length>=6){const{e,z,...b}=it;o.push({...b,i:uid(),p:run})}run=[]};for(let i=0;i<Q.length;i+=3)Math.hypot(Q[i]-x,Q[i+1]-y)<R?end():run.push(Q[i],Q[i+1],Q[i+2]);end()}
  if(ch){p.items=o;paint(p)}}
const near=(q,i,n,x,y,R,z)=>{const a=i*3,b=i<n-1?a+3:z?0:a,dx=q[b]-q[a],dy=q[b+1]-q[a+1],l=dx*dx+dy*dy,t=l?Math.max(0,Math.min(1,((x-q[a])*dx+(y-q[a+1])*dy)/l)):0;return Math.hypot(q[a]+dx*t-x,q[a+1]+dy*t-y)<R};

/* shape snapping: line, triangle, box, ellipse */
function snap(L){
  const q=L.pts,n=q.length/3;if(n<4)return false;const pt=[];let len=0;for(let i=0;i<n;i++){pt.push([q[i*3],q[i*3+1]]);if(i)len+=Math.hypot(pt[i][0]-pt[i-1][0],pt[i][1]-pt[i-1][1])}
  const a=pt[0],b=pt[n-1],gap=Math.hypot(a[0]-b[0],a[1]-b[1]);if(len<24)return false;const flat=P=>P.flatMap(p=>[p[0],p[1],.5]);let P,z=0;
  if(gap/len>.9){let[x,y]=b;const dx=x-a[0],dy=y-a[1];if(Math.abs(dy)<Math.abs(dx)*.07)y=a[1];if(Math.abs(dx)<Math.abs(dy)*.07)x=a[0];P=[a,[x,y]]}
  else if(gap<len*.2){const xs=pt.map(p=>p[0]),ys=pt.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),w=x1-x0,h=y1-y0;
    const far=pt.reduce((m,p,i)=>{const d=Math.hypot(p[0]-a[0],p[1]-a[1]);return d>m[0]?[d,i]:m},[0,0])[1],eps=Math.max(w,h)*.09;let c=[...rdp(pt.slice(0,far+1),eps).slice(0,-1),...rdp(pt.slice(far),eps).slice(0,-1)];
    /* drop corners that are nearly straight or doubled up */
    for(let go=1;go&&c.length>3;){go=0;for(let i=0;i<c.length;i++){const u=c[(i+c.length-1)%c.length],v=c[i],s=c[(i+1)%c.length],A=Math.atan2(v[1]-u[1],v[0]-u[0]),B=Math.atan2(s[1]-v[1],s[0]-v[0]);let d=Math.abs(A-B);if(d>Math.PI)d=2*Math.PI-d;if(d<.42||Math.hypot(v[0]-s[0],v[1]-s[1])<Math.max(w,h)*.13){c.splice(i,1);go=1;break}}}
    const ell=pt.reduce((s,p)=>s+Math.abs(Math.hypot((p[0]-(x0+x1)/2)/(w/2||1),(p[1]-(y0+y1)/2)/(h/2||1))-1),0)/n;z=1;
    if(ell<.085||c.length>5||c.length<3){P=[];let rw=w/2,rh=h/2;if(Math.abs(w-h)<Math.max(w,h)*.14)rw=rh=(w+h)/4;for(let i=0;i<64;i++){const t=i/64*2*Math.PI;P.push([(x0+x1)/2+rw*Math.cos(t),(y0+y1)/2+rh*Math.sin(t)])}}
    else if(c.length===3)P=c;
    else if(c.length===4){const sq=c.every((v,i)=>{const s=c[(i+1)%4],d=Math.abs(Math.atan2(s[1]-v[1],s[0]-v[0]))%(Math.PI/2);return Math.min(d,Math.PI/2-d)<.24});P=sq?[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]:c}
    else P=c}
  else return false;
  L.it.p=L.pts=flat(P);L.it.r=1;if(z)L.it.z=1;if(L.it.k!=='dash')L.it.k='ball';L.snap=true;return true;
}
const rdp=(p,e)=>{if(p.length<3)return p;const a=p[0],b=p[p.length-1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let m=0,k=0;for(let i=1;i<p.length-1;i++){const d=Math.abs((b[0]-a[0])*(a[1]-p[i][1])-(a[0]-p[i][0])*(b[1]-a[1]))/l;if(d>m){m=d;k=i}}return m>e?[...rdp(p.slice(0,k+1),e).slice(0,-1),...rdp(p.slice(k),e)]:[a,b]};

/* selection */
function bbox(L){let b=[1e9,1e9,-1e9,-1e9];const f=(x,y)=>{b=[Math.min(b[0],x),Math.min(b[1],y),Math.max(b[2],x),Math.max(b[3],y)]};for(const i of L){if(i.t==='s')for(let k=0;k<i.p.length;k+=3){f(i.p[k]-i.w/2,i.p[k+1]-i.w/2);f(i.p[k]+i.w/2,i.p[k+1]+i.w/2)}else{f(i.x,i.y);f(i.x+i.w,i.y+(i.h??textH(i)))}}return b}
const sample=i=>{if(i.t==='s'){const o=[];for(let k=0;k<i.p.length;k+=3)o.push([i.p[k],i.p[k+1]]);return o}const b=bbox([i]);return[[b[0],b[1]],[b[2],b[1]],[b[0],b[3]],[b[2],b[3]],[(b[0]+b[2])/2,(b[1]+b[3])/2]]};
const inside=(q,x,y)=>{let r=false;for(let i=0,j=q.length-3;i<q.length;j=i,i+=3)if((q[i+1]>y)!==(q[j+1]>y)&&x<(q[j]-q[i])*(y-q[i+1])/(q[j+1]-q[i+1])+q[i])r=!r;return r};
const tx=(it,dx,dy,k,ox,oy)=>{const X=x=>ox+(x-ox)*k+dx,Y=y=>oy+(y-oy)*k+dy;if(it.t==='s'){const{e,...r}=it;return{...r,w:it.w*k,p:it.p.map((v,i)=>i%3===0?X(v):i%3===1?Y(v):v)}}const o={...it,x:X(it.x),y:Y(it.y),w:it.w*k};if(it.h)o.h=it.h*k;if(it.s)o.s=it.s*k;return o};
function select(p,ids){desel();const set=new Set(ids);sel={p,set,dx:0,dy:0,k:1};const el=sel.el=document.createElement('div');el.className='sel';el.innerHTML=`<div class="mb">${ib('scut','bin','Delete')}${ib('sdup','copy','Duplicate')}${ib('scopy','paste','Copy to paste on another page')}${ib('scol','pen','Change to the pen colour')}</div><div class="hd"></div>`;p.el.append(el);
  sel.its=p.items.filter(i=>set.has(i.i));sel.b=bbox(sel.its);put2();paint(p,set);live2();
  el.onpointerdown=e=>{if(e.target.closest('.mb'))return;e.stopPropagation();e.preventDefault();el.setPointerCapture(e.pointerId);const rs=e.target.className==='hd',s=pos(p,e),o={...sel};
    el.onpointermove=v=>{const[x,y]=pos(p,v);if(rs){const w=sel.b[2]-sel.b[0]||1,h=sel.b[3]-sel.b[1]||1;sel.k=Math.max(.1,Math.max((x-sel.b[0]-o.dx)/w,(y-sel.b[1]-o.dy)/h))}else{sel.dx=o.dx+x-s[0];sel.dy=o.dy+y-s[1]}put2();live2()};
    el.onpointerup=el.onpointercancel=()=>{el.onpointermove=null;commit()}};
}
const moved=()=>sel.its.map(i=>tx(i,sel.dx,sel.dy,sel.k,sel.b[0],sel.b[1]));
const put2=()=>{const{b,dx,dy,k,el,p}=sel,q=6,x=b[0]+dx-q,y=b[1]+dy-q;el.style.cssText=`left:${x/10}%;top:${y/p.h*100}%;width:${((b[2]-b[0])*k+2*q)/10}%;height:${((b[3]-b[1])*k+2*q)/p.h*100}%`;el.classList.toggle('low',y<90)};
const live2=()=>{const c=liveOn(sel.p),m=moved();m.forEach(i=>draw(c,i,sel.p))};
function commit(){if(!sel||(!sel.dx&&!sel.dy&&sel.k===1))return;const m=new Map(moved().map(i=>[i.i,i])),p=sel.p,ids=[...sel.set];sel.el.remove();sel=null;change(p,p.items.map(i=>m.get(i.i)||i));select(p,ids)}
function desel(){if(!sel)return;const p=sel.p;sel.el.remove();sel=null;wipe();paint(p)}
const seen=()=>{const s=sc.getBoundingClientRect(),m=s.top+s.height/2;return pgs.reduce((a,p)=>{const r=p.el.getBoundingClientRect(),d=r.top>m?r.top-m:r.bottom<m?m-r.bottom:0;return d<a[0]?[d,p]:a},[1e9,pgs[0]])[1]};
const viewY=p=>{const r=p.el.getBoundingClientRect(),s=sc.getBoundingClientRect(),k=1000/r.width;return Math.max(30,Math.min(p.h-120,(Math.max(s.top,r.top)-r.top)*k+90))};
const drop=(p,L)=>{const n=L.map(i=>({...i,i:uid()}));if(change(p,[...p.items,...n])){S.tool='lasso';bar();select(p,n.map(i=>i.i))}};

/* text boxes */
function editText(p,it,isNew){endText();editing=it.i;paint(p);const t=document.createElement('textarea');t.value=it.text;t.setAttribute('aria-label','Text box');Object.assign(t.style,{left:it.x/10+'%',top:it.y/p.h*100+'%',width:it.w/10+'%',fontSize:`calc(${it.s}px*var(--s))`,color:col(it.c,p)});p.el.append(t);const g=()=>{t.style.height='0';t.style.height=t.scrollHeight+'px'};t.oninput=g;t.done=()=>{t.done=null;t.remove();editing=null;const v=t.value.trimEnd();if(v===it.text||(isNew&&!v))return paint(p);const n={...it,text:v};change(p,isNew?[...p.items,n]:v?p.items.map(i=>i.i===it.i?n:i):p.items.filter(i=>i.i!==it.i))};t.onblur=()=>t.done?.();t.focus();g()}
const endText=()=>$('#pages textarea')?.done?.();

/* pages */
function addPage(i,src,ps){const o=src||pgs[i]||pgs[pgs.length-1],p={id:uid(),n:cur.id,items:src?src.items.map(x=>({...x,i:uid()})):[],paper:ps?.paper||(o.bg&&!src?'ruled':o.paper),tone:ps?.tone||o.tone,h:src?o.h:o.bg?1414:o.h,bg:src?o.bg:'',html:''};if(src){const as=[p.bg,...p.items.map(x=>x.a)].filter(Boolean);if(as.length)cur.shareA=[...new Set([...(cur.shareA||[]),...as])]}pgs.splice(i+1,0,p);order();savePg(p);layout();p.el.scrollIntoView({block:'start'})}
const order=()=>{cur.pages=pgs.map(p=>p.id);saveN(cur,1)};
const pageMenu=(b,i)=>{const p=pgs[i];menu(b,[['Add same sheet after',()=>addPage(i)],['Add a different sheet after',()=>sheetDlg(i)],['Duplicate page',()=>addPage(i,p)],['Earlier versions',()=>versionsDlg(p)],!p.bg&&['Change this sheet',()=>paperDlg(p)],i>0&&['Move up',()=>{desel();pgs.splice(i-1,0,pgs.splice(i,1)[0]);order();layout()}],i<pgs.length-1&&['Move down',()=>{desel();pgs.splice(i+1,0,pgs.splice(i,1)[0]);order();layout()}],pgs.length>1&&['Delete page',()=>sure('Delete this page?','Everything on it goes too. This can\'t be undone.','Delete page',()=>{desel();const at=pgs.indexOf(p);if(at<0)return;pgs.splice(at,1);un=un.filter(h=>h[0]!==p.id);re=re.filter(h=>h[0]!==p.id);order();put('p:'+p.id,null,50);layout();ub()}),'bad']])};
const sheetDlg=i=>{const s={paper:pgs[i].paper&&!pgs[i].bg?pgs[i].paper:'ruled',tone:pgs[i].tone||'white'};dlg(`<h2>Add a sheet</h2>${paperPick(s.paper,s.tone)}<div class="end"><button class="btn" data-d="x">Cancel</button><button class="btn pri" data-d="ok">Add sheet</button></div>`,{...paperActs(s),ok(){D.close();addPage(i,null,s)}})};
function paperDlg(p){const s={paper:p.paper||'ruled',tone:p.tone||'white'};dlg(`<h2>Change this sheet</h2>${paperPick(s.paper,s.tone)}<div class="end"><button class="btn" data-d="x">Cancel</button><button class="btn" data-d="all">Use on every page</button><button class="btn pri" data-d="ok">Use on this page</button></div>`,{...paperActs(s),ok(){Object.assign(p,s);after(p);D.close()},all(){pgs.forEach(q=>{if(!q.bg){Object.assign(q,s);savePg(q);paint(q)}});Object.assign(cur,s);saveN(cur,1);D.close()}})}
function pagesDlg(){dlg(`<h2>${pgs.length} page${pgs.length>1?'s':''}</h2><div class="thumbs">${pgs.map((p,i)=>`<button data-d="j" data-i="${i}"><canvas width="220" height="${Math.round(p.h*.22)}"></canvas>${i+1}</button>`).join('')}</div><div class="end"><button class="btn pri" data-d="x">Close</button></div>`,{j(b){D.close();pgs[b.dataset.i].el.scrollIntoView()}});D.querySelectorAll('canvas').forEach((c,i)=>drawPg(c.getContext('2d'),pgs[i],220))}
/* shrink a picture or photo, save it, and give back its id and shape */
async function savePic(f,max){const u=URL.createObjectURL(f);try{const im=new Image();await new Promise((y,n)=>{im.onload=y;im.onerror=()=>n(Error('That picture couldn\'t be opened.'));im.src=u});const k=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);const w=c.width,h=c.height,b=await new Promise(y=>c.toBlob(y,/png/.test(f.type)?'image/png':'image/jpeg',.85));c.width=0;return{a:await store(b),w,h}}finally{URL.revokeObjectURL(u)}}
const picFail=e=>toast(e?.message||'That picture couldn\'t be added.');
const addImage=cam=>{const p=seen(),n=cur;pick('image/*',async f=>{try{toast(cam?'Adding photo…':'Adding picture…');const o=await savePic(f,1600);if(cur!==n||!pgs.includes(p))return toast('That note was closed, so the picture wasn\'t added.');const w=Math.min(520,o.w,620*o.w/o.h),h=w*o.h/o.w;drop(p,[{t:'i',a:o.a,x:(1000-w)/2,y:Math.max(20,Math.min(viewY(p),p.h-h-20)),w,h}])}catch(e){picFail(e)}},cam)};
const photoPage=async f=>{const o=await savePic(f,2000);return{id:uid(),items:[],paper:'blank',tone:'white',h:Math.round(1000*o.h/o.w),bg:o.a,html:''}};
const snapPage=()=>{const n=cur,q=seen();pick('image/*',async f=>{try{toast('Adding photo…');const p=await photoPage(f);if(cur!==n)return toast('That note was closed, so the photo wasn\'t added.');p.n=n.id;pgs.splice((pgs.indexOf(q)+1)||pgs.length,0,p);order();savePg(p);layout();p.el.scrollIntoView({block:'start'})}catch(e){picFail(e)}},1)};
const snapNote=()=>{const fo=view.k==='f'?view.id:'';pick('image/*',async f=>{try{toast('Making a note from your photo…');const p=await photoPage(f);if(cur)closeNote();make('ink',{f:fo,title:'Photo '+new Date().toLocaleDateString([],{day:'numeric',month:'short'}),pages:[p]})}catch(e){picFail(e)}},1)};

/* export */
async function exportNote(){
  const nm=label(cur).replace(/[^\p{L}\d _-]/gu,'').trim()||'Note';
  try{if(cur.t==='doc'){await saveFile(nm+'.txt',docP.innerText);return}
    toast('Making your PDF…');await lib(CD+'jspdf/2.5.1/jspdf.umd.min.js');const T=[...pgs];let d;
    for(const p of T){for(const a of[p.bg,...p.items.map(i=>i.a)])if(a)await pic(a).decode().then(()=>{pic(a).ok=1}).catch(()=>{});const c=document.createElement('canvas');c.width=1600;c.height=Math.round(1.6*p.h);drawPg(c.getContext('2d'),p,1600);const o=p.h>=1000?'p':'l',f=[595,595*p.h/1000];d?d.addPage(f,o):d=new jspdf.jsPDF({unit:'pt',format:f,orientation:o});d.addImage(c.toDataURL('image/jpeg',.86),'JPEG',0,0,f[0],f[1]);c.width=0}
    await saveFile(nm+'.pdf',d.output('blob'));
  }catch(e){if(!/declin|cancel|denied/i.test((e?.code||'')+(e?.message||'')))toast('The file couldn\'t be saved here.')}
}


;
/* ---------- typed notes ---------- */
const clean=h=>sanitizeNote(h);
function mountDoc(){
  const p=pgs[0];sc.innerHTML='<div id="doc" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Note text"></div>';docP=$('#doc');
  docP.innerHTML=clean(p.html);
  try{document.execCommand('defaultParagraphSeparator',false,'p');document.execCommand('styleWithCSS',false,false)}catch{}
  docP.oninput=e=>{if(e.data==='='||e.data?.endsWith('='))sum();if(docP.innerHTML==='<br>')docP.innerHTML='';sv()};
  docP.onpaste=e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))};
  docP.onclick=e=>{const l=e.target.closest('ul.check>li');if(l&&e.clientX-l.getBoundingClientRect().left<36){l.classList.toggle('done');sv()}};
  if(!p.html)docP.focus();
}
const sv=()=>{const p=pgs[0],h=docP.innerHTML;if(h.length>230000){toast('This note is full. Carry on in a new one.');return}p.html=h;cur.txt=docP.innerText.slice(0,20000);savePg(p);saveN(cur,1)};
const calc=s=>{const t=s.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').match(/\d*\.?\d+|[-+*/^()√%]/g);let i=0;const ex=()=>{let v=te();while(t[i]==='+'||t[i]==='-')v=t[i++]==='+'?v+te():v-te();return v},te=()=>{let v=un1();while(t[i]==='*'||t[i]==='/'||t[i]==='('||t[i]==='√')v=t[i]==='*'?(i++,v*un1()):t[i]==='/'?(i++,v/un1()):v*un1();return v},un1=()=>t[i]==='-'?(i++,-un1()):po(),po=()=>{const v=at();return t[i]==='^'?(i++,Math.pow(v,un1())):v},at=()=>{let v;if(t[i]==='√'){i++;return Math.sqrt(at())}if(t[i]==='('){i++;v=ex();if(t[i++]!==')')throw 0}else{v=parseFloat(t[i++]);if(isNaN(v))throw 0}if(t[i]==='%'){i++;v/=100}return v};const v=ex();if(i<t.length||!isFinite(v))throw 0;return+v.toPrecision(12)};
function sum(){const s=getSelection(),n=s.anchorNode;if(n?.nodeType!==3)return;const m=n.data.slice(0,s.anchorOffset).match(/(?:^|[^\d.\w)])([-\d.(√][\d.\s+\-−*\/^()×÷√%]*)=$/);if(!m||!/[-+*\/^×÷√%−]/.test(m[1].trim().slice(1)+(m[1].trim()[0]==='√'?'√':'')))return;try{const v=calc(m[1]);setTimeout(()=>document.execCommand('insertText',false,' '+v))}catch{}}
$('#tl').addEventListener('pointerdown',e=>{if(e.target.closest('[data-x]'))e.preventDefault()});
$('#tl').addEventListener('mousedown',e=>{if(e.target.closest('[data-x]'))e.preventDefault()});
$('#tl').addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b||!docP)return;const k=b.dataset.x,x=(c,v)=>document.execCommand(c,false,v);if(!docP.contains(getSelection().anchorNode))docP.focus();const up=q=>{const n=getSelection().anchorNode;return(n?.nodeType===1?n:n?.parentElement)?.closest(q)};
  if(['h1','h2','p'].includes(k))x('formatBlock',k);
  else if(k==='quote')x('formatBlock',up('blockquote')?'p':'blockquote');
  else if(k==='ul'||k==='check'){const u=up('ul');if(u&&docP.contains(u)&&(k==='check')!==u.classList.contains('check'))u.classList.toggle('check',k==='check');else{x('insertUnorderedList');const v=up('ul');if(v&&docP.contains(v)&&k==='check')v.classList.add('check')}}
  else if(k==='ol')x('insertOrderedList');
  else if(k==='mark'){const m=up('mark');if(m&&docP.contains(m))m.replaceWith(...m.childNodes);else{const s=getSelection();if(s.isCollapsed)return toast('Select some words first, then tap Highlight.');x('insertHTML',`<mark>${esc(s)}</mark>`)}}
  else if(k==='table')x('insertHTML',`<table><tbody>${'<tr><td><br></td><td><br></td><td><br></td></tr>'.repeat(3)}</tbody></table><p><br></p>`);
  else x(k);tidy();sv()});
/* lists and tables can't live inside a paragraph, so lift them out and keep the cursor */
const tidy=()=>{docP.querySelectorAll('p>ul,p>ol,p>table,p>blockquote').forEach(u=>{const p=u.parentElement,g=getSelection(),a=g.anchorNode,o=g.anchorOffset,f=g.focusNode,q=g.focusOffset;[...p.childNodes].forEach(c=>p.before(c));p.remove();try{if(docP.contains(a))g.setBaseAndExtent(a,o,f,q)}catch{}})};


;
/* Satchel settings and keyboard shortcuts */
const MAC=/Mac|iPad|iPhone/.test(navigator.platform||navigator.userAgent);
const KEYS={search:['Search everything','Ctrl+K'],allsearch:['Search all notes','Ctrl+Shift+F'],find:['Find in this note','Ctrl+F'],save:['Save now','Ctrl+S'],newnote:['New typed note','Alt+N'],side:['Show or hide the menu','Ctrl+\\'],keys:['Show shortcuts','Ctrl+/']};
const FIXED=[['Undo','Ctrl+Z'],['Redo','Ctrl+Y or Ctrl+Shift+Z'],['Bold','Ctrl+B'],['Italic','Ctrl+I'],['Underline','Ctrl+U'],['Close menus and windows','Escape'],['Flip a flashcard','Space'],['Answer a flashcard','1, 2, 3 or 4']];
const keyOf=k=>S.keys[k]||KEYS[k][1],nice=k=>MAC?k.replace(/Ctrl/g,'Cmd'):k;
const combo=e=>{const k=e.code?.startsWith('Key')?e.code.slice(3):e.code==='Slash'?'/':e.code==='Backslash'?'\\':/^Digit/.test(e.code)?e.code.slice(5):e.key.length===1?e.key.toUpperCase():e.key;return[(e.ctrlKey||e.metaKey)&&'Ctrl',e.altKey&&'Alt',e.shiftKey&&'Shift',k].filter(Boolean).join('+')};
let tabS='look';
const TABS={look:'Appearance',notes:'New notes',hand:'Handwriting',type:'Typing',cards:'Flashcards',keys:'Shortcuts',data:'Storage and backup',priv:'Privacy'};
const opt=(k,l,o,h='')=>`<div class="set"><label for="s-${k}">${l}${h?`<small>${h}</small>`:''}</label><select id="s-${k}" data-s="${k}">${o.map(([v,t])=>`<option value="${esc(v)}" ${String(S[k])===String(v)?'selected':''}>${esc(t)}</option>`).join('')}</select></div>`;
const tog=(k,l,h='')=>`<div class="set"><label for="s-${k}">${l}${h?`<small>${h}</small>`:''}</label><input class="swi" type="checkbox" role="switch" id="s-${k}" data-s="${k}" ${S[k]?'checked':''}></div>`;
const rng=(k,l,a,b,st,u)=>`<div class="set"><label for="s-${k}">${l}<small id="v-${k}">${S[k]}${u}</small></label><input type="range" id="s-${k}" data-s="${k}" data-u="${u}" min="${a}" max="${b}" step="${st}" value="${S[k]}"></div>`;
const fonts=Object.keys(FONTS).map(f=>[f,f==='System'?'Device font':f]);
const keyList=ed=>`<div class="rows">${Object.entries(KEYS).map(([k,[l]])=>`<div class="line"><span>${l}</span>${ed?`<button class="btn" data-a="rebind" data-k="${k}"><kbd>${esc(nice(keyOf(k)))}</kbd></button>`:`<kbd>${esc(nice(keyOf(k)))}</kbd>`}</div>`).join('')}${FIXED.map(([l,k])=>`<div class="line"><span>${l}</span><kbd>${nice(k)}</kbd></div>`).join('')}</div>`;
const PANES={
  look:()=>`<div class="set"><span>Theme</span><div class="seg wide">${[['light','Light'],['dark','Dark'],['amoled','Black'],['system','System']].map(([v,l])=>`<button class="${S.theme===v?'on':''}" data-a="theme" data-v="${v}" aria-pressed="${S.theme===v}">${l}</button>`).join('')}</div></div><div class="set"><span>Accent colour</span><div class="cols">${Object.entries(ACC).map(([n,c])=>`<button class="sw ${S.accent===c?'on':''}" data-a="accent" data-v="${c}" aria-label="${n}"><span style="background:${c}"></span></button>`).join('')}</div></div>${opt('font','Font',fonts)}${rng('scale','Size of buttons and text',85,130,5,'%')}${tog('dense','Compact layout')}${tog('motion','Animations')}`,
  notes:()=>`${opt('dtype','Default note type',[['ink','Handwritten notebook'],['doc','Typed note']],'What Quick note makes')}${opt('paper','Default page',Object.entries(SHEETS.Everyday))}${opt('tone','Paper colour',[['white','White'],['yellow','Yellow'],['dark','Dark']])}`,
  hand:()=>`${tog('finger','Draw with a finger','Turn this off so only a Pencil or mouse draws and your palm leaves no marks')}${tog('press','Pressure changes line width','For pens that support it')}${rng('smooth','Smoothing',0,4,1,' of 4')}`,
  type:()=>`${opt('dfont','Font for typed notes',fonts)}${rng('dsize','Text size',14,28,1,' px')}${opt('dline','Line spacing',[[1.35,'Tight'],[1.6,'Normal'],[1.9,'Roomy']])}`,
  cards:()=>`${rng('limit','Daily review limit',10,300,10,' cards')}<p class="dim">Good roughly multiplies the gap before you see a card again. Hard grows it slowly, Easy grows it faster, and Again starts the card over.</p>`,
  keys:()=>`<p class="dim">Tap one of the first ${Object.keys(KEYS).length} to change it. Some combinations belong to the browser and can't be used.</p>${keyList(1)}${Object.keys(S.keys).length?'<button class="btn" data-a="resetkeys">Reset shortcuts</button>':''}`,
  data:()=>`<div class="rows"><div class="line"><span>Where notes save<small>${{account:'Your Claude account. They open on any device where you\'re signed in.',device:'This device and browser only. Clearing browser data deletes them.',none:'Nowhere. This browser is blocking storage.'}[mode]||'Checking…'}</small></span></div><div class="line"><span>Status</span><b class="${failed||mode==='none'?'bad':''}">${saveWord()}</b></div><div class="line"><span>What's stored</span><b>${notes.size} notes, ${folders.size} folders</b></div><div class="line"><span>Last backup</span><b>${S.backup?when(S.backup):'Never'}</b></div></div><div class="acts"><button class="btn pri" data-a="backup">${I('bak')}Back up everything</button><button class="btn" data-a="restore">Restore a backup</button></div><p class="dim">A backup holds your notes, handwriting, pictures, folders, flashcards, dates, study activity and settings. Older page versions aren't included.</p>`,
  priv:()=>`<p>Your notes are private to you. ${mode==='account'?'Even if you share Satchel\'s link, other people get their own empty Satchel and can\'t open your notes.':'They stay in this browser and aren\'t sent anywhere.'}</p><p>${mode==='account'?'Pictures and PDF pages are kept as files beside the app. Anyone you invite as an Editor could list those files, so invite people as Viewers instead.':''}</p><p>Study activity is recorded only to draw your own charts.</p><button class="btn" data-a="wipeact">Clear study activity</button>`};
const setView=()=>`<div class="setw"><nav class="stabs" aria-label="Settings">${Object.entries(TABS).map(([k,l])=>`<button class="${k===tabS?'on':''}" data-a="stab" data-k="${k}" ${k===tabS?'aria-current="page"':''}>${l}</button>`).join('')}</nav><section>${PANES[tabS]()}</section></div>`;
function onSet(e){const k=e.target.dataset?.s;if(!k||!(k in S0)||e.target.tagName==='CANVAS')return;const v=e.target.type==='checkbox'?e.target.checked:typeof S0[k]==='number'?+e.target.value:e.target.value;S[k]=v;const o=$('#v-'+k);if(o)o.textContent=v+e.target.dataset.u;keep();look()}
$('#list').addEventListener('input',onSet);$('#list').addEventListener('change',onSet);
function rebind(k){dlg(`<h2>${KEYS[k][0]}</h2><p>Press the new keys now. Use Ctrl${MAC?' or Cmd':''} or Alt with another key.</p><p id="rk"><kbd>${esc(nice(keyOf(k)))}</kbd></p><div class="end"><button class="btn" data-d="x">Cancel</button></div>`);
  D.onkey=e=>{if(e.key==='Escape'||/^(Control|Meta|Alt|Shift|Tab|Enter)$/.test(e.key))return;e.preventDefault();e.stopPropagation();const c=combo(e);if(!/Ctrl|Alt/.test(c))return toast('Include Ctrl or Alt.');const was=Object.keys(KEYS).find(x=>x!==k&&keyOf(x)===c)||FIXED.find(f=>f[1].split(' or ').includes(c))?.[0];if(was)return toast(`That's already used for ${KEYS[was]?.[0]||was}.`);S.keys={...S.keys,[k]:c};keep();D.close();render()};D.onclose2=()=>D.onkey=null}
const shortcuts=()=>dlg(`<h2>Keyboard shortcuts</h2>${keyList(0)}<div class="end"><button class="btn pri" data-d="x">Close</button></div>`);

;
/* Satchel tutorial: short lessons that point at the real controls. Anything made during a lesson is thrown away after it. */
const wideNav=()=>innerWidth>=900&&!S.side,navOpen=()=>{if(!wideNav())drawer(true)},navShut=()=>drawer(false);
const useTool=t=>{S.tool=t;bar()},practice=t=>{if(cur?.id===T4.note)return;if(cur)closeNote();const n=make(t,{title:'Practice page',f:'',...(t==='ink'?{paper:'ruled',tone:'white'}:{})});T4.note=n.id};
/* at: what to point at, pre: get the screen ready, wait: something to try, ok: what to say once it's done */
const LESSONS={
  home:{t:'Getting around',d:'Create, folders, search, saving and backups',s:[
    {h:'Welcome to Satchel',p:'Your notes, flashcards and exam dates live here together. These steps show you where everything is.',pre(){navShut();go({k:'home'})}},
    {at:'#nw',h:'Start anything here',p:'Create makes a handwritten notebook, a typed note, a photo note, a PDF import, a folder or an exam date.',pre:navShut},
    {at:()=>wideNav()?'#nav':'#side',h:'Find your way around',p:()=>wideNav()?'All your notes, study tools and folders are listed here.':'Tap Menu to open this list of notes, study tools and folders.',pre:navOpen},
    {at:'#nav [data-a=newfolder]',h:'Make a folder for each subject',p:'Tap plus to add one. Folders can go inside other folders, and you can drag a note onto a folder to file it.',pre:navOpen},
    {at:'#fb',h:'Search everything',p:()=>`Find notes, flashcards, folders and templates by typing a word. ${innerWidth>=900?`On a keyboard, press ${nice(keyOf('search'))}.`:'Handwriting can\'t be searched, so give notebooks clear titles.'}`,pre:navShut},
    {at:'#foot',h:'Your work saves itself',p:()=>({account:'This line shows when your last change was saved. Your notes open on any device where you\'re signed in to Claude.',device:'This line shows when your last change was saved. Notes are only on this device, so backups matter.'}[mode]||'This line warns you if saving stops working. Right now this browser is blocking it.'),pre:navOpen},
    {at:'#list [data-a=backup]',h:'Keep a backup',p:'This saves everything in one file. Do it now and then, and use Restore if you ever lose something.',pre(){navShut();tabS='data';go({k:'set'})}}]},
  ink:{t:'Handwriting',d:'Pens, shapes, eraser, moving things, tape and sheets',s:[
    {h:'A practice page',p:'Try things out here. This page is thrown away when the lesson ends.',pre(){practice('ink');useTool('pen')}},
    {at:'#opt',h:'Choose your pen',p:'Pick a pen style, thickness and colour. Swipe this bar sideways to see more.',pre(){useTool('pen')}},
    {at:'#scroll',big:1,h:'Write something',p:'Use your Pencil, finger or mouse.',ok:'That\'s it. Now go to the next step.',pre(){useTool('pen')},wait:()=>pgs.some(p=>p.items.some(i=>i.t==='s'))},
    {at:'#scroll',big:1,h:'Draw a neat shape',p:'Draw a rough circle, box or line. Keep holding still at the end, before you lift.',ok:'Satchel tidied your shape.',pre(){useTool('pen')},wait:()=>pgs.some(p=>p.items.some(i=>i.r))},
    {at:'[data-a=undo]',h:'Undo a mistake',p:'Tap this arrow to undo. On a touchscreen, tapping with two fingers does the same.'},
    {at:'[data-t=er]',h:'Erase',p:'Rub out whole strokes, or choose Exact to erase only the part you touch.',pre(){useTool('er')}},
    {at:'[data-t=lasso]',h:'Move and resize',p:'Circle some writing with the lasso, then drag it, resize it, copy it or change its colour.',pre(){useTool('lasso')}},
    {at:'[data-t=tape]',h:'Hide answers with tape',p:'Drag tape over an answer. Tap the tape to peek underneath when you revise.',pre(){useTool('tape')}},
    {at:'[data-a=finger]',h:'Stop your palm making marks',p:'With this off, fingers only scroll and the Pencil writes. It turns off by itself the first time you use a Pencil.',pre(){useTool('pen')}},
    {at:'[data-a=addsh]',h:'Add another sheet',p:'Mix sheets in one notebook. Choose from lined, graph, Cornell and all the Principles of Accounts sheets.',pre(){$('[data-a=addsh]')?.scrollIntoView({block:'center'})}},
    {at:'[data-a=close]',h:'Go back to your notes',p:'This arrow closes the notebook. Your work is already saved.'}]},
  doc:{t:'Typing',d:'Headings, checklists, sums, find and export',s:[
    {h:'A practice note',p:'Try typing here. This note is thrown away when the lesson ends.',pre(){practice('doc')}},
    {at:'#tl',h:'Style your text',p:'Make headings, bold words, lists, checklists and tables. Swipe this bar sideways to see more.'},
    {at:'#scroll',big:1,h:'Let it do the sum',p:'Type 12*3= and the answer appears.',ok:'It worked out the answer for you.',wait:()=>/=\s?-?\d/.test(docP?.innerText||'')},
    {at:'[data-a=findin]',h:'Find a word',p:'Search inside the note you have open.'},
    {at:'[data-a=emenu]',h:'More options',p:'Export the note, go back to an earlier version, add tags or move it to a folder.'}]},
  study:{t:'Flashcards and exams',d:'Making cards, reviewing them and exam countdowns',s:[
    {at:'[data-a=cards]',h:'Make cards from any note',p:'Open a note and tap this button to add questions and answers.',pre(){practice('doc')}},
    {at:'#list',big:1,h:'Review what\'s due',p:'Cards that are due show up on this page and on Home.',pre(){endPractice();navShut();go({k:'study'})}},
    {h:'Four answers',p:'Again repeats the card this session. Hard, Good and Easy each wait longer before showing it again, so you spend time on what you don\'t know.'},
    {at:'#list [data-a=addev]',h:'Count down to exams',p:'Add exam dates here. Your next exam shows on Home, and assignments appear there on the day they\'re due.',pre(){navShut();go({k:'plan'})}}]}
};
const T4={on:false,k:'',i:0,note:null,timer:0,back:null};
const endPractice=()=>{const id=T4.note,n=notes.get(id);T4.note=null;if(!id)return;if(cur?.id===id)closeNote();if(n&&notes.has(id))erase(n)};
const say4=v=>typeof v==='function'?v():v;
function startTour(k){
  if(!LESSONS[k])return;closeAll();S.tour={...S.tour,seen:1};keep();
  Object.assign(T4,{on:true,k,i:0,back:S.tool});
  try{$('#toast').hidePopover()}catch{}document.body.classList.add('touring');
  if(!$('#tour')){const e=document.createElement('div');e.id='tour';e.innerHTML='<i></i><i></i><i></i><i></i><u></u><section role="dialog" aria-modal="true" aria-labelledby="th" aria-describedby="tp"></section>';document.body.append(e)}
  $('#tour').hidden=false;stepTo(0);clearInterval(T4.timer);T4.timer=setInterval(watch,250);
}
function stepTo(i){
  const L=LESSONS[T4.k],s=L.s[i];if(!s)return endTour(true);T4.i=i;T4.done=false;s.pre?.();
  const last=i===L.s.length-1;
  $('#tour section').innerHTML=`<div class="tt"><small>${esc(L.t)}, ${i+1} of ${L.s.length}</small><button class="ic" data-t4="x" aria-label="End the lesson">${I('x')}</button></div><h3 id="th">${esc(s.h)}</h3><p id="tp" aria-live="polite">${esc(say4(s.p))}</p><div class="tb">${i?'<button class="btn" data-t4="b">Back</button>':''}<button class="btn pri" data-t4="n">${last?'Finish':s.wait?'Skip this one':'Next'}</button></div>`;
  setTimeout(()=>{if(!T4.on)return;const t=aim();t?.scrollIntoView?.({block:'nearest',inline:'nearest'});place();if(!s.wait)$('[data-t4=n]')?.focus({preventScroll:true})},60);place();
}
const aim=()=>{const s=LESSONS[T4.k].s[T4.i],q=say4(s.at);return q?$(q):null};
/* four panels dim everything but the target; the target itself can only be used on a step that asks you to try it */
function place(){
  const s=LESSONS[T4.k].s[T4.i],[a,b,c,d]=$('#tour').querySelectorAll('i'),u=$('#tour u'),box=$('#tour section'),W=innerWidth,H=innerHeight,g=12,vv=window.visualViewport,VB=vv?Math.min(H,vv.offsetTop+vv.height):H;
  let r=aim()?.getBoundingClientRect();if(r&&(!r.width||r.bottom<0||r.top>H))r=null;const m=6,x=r?Math.max(0,r.left-m):0,y=r?Math.max(0,r.top-m):0,X=r?Math.min(W,r.right+m):0,Y=r?Math.min(H,r.bottom+m):0;
  const set=(e,l,t,w,h)=>{e.style.cssText=`left:${l}px;top:${t}px;width:${Math.max(0,w)}px;height:${Math.max(0,h)}px`};
  if(r){set(a,0,0,W,y);set(b,0,Y,W,H-Y);set(c,0,y,x,Y-y);set(d,X,y,W-X,Y-y)}else{set(a,0,0,W,H);[b,c,d].forEach(e=>set(e,0,0,0,0))}
  set(u,x,y,X-x,Y-y);u.hidden=!r;u.classList.toggle('try',!!s.wait);
  const w=box.offsetWidth,h=box.offsetHeight;let L=(W-w)/2,T=(H-h)/2;
  if(r){if(s.big){T=VB-h-g*2}else if(Y+g+h<H-g){T=Y+g;L=(x+X-w)/2}else if(y-g-h>g){T=y-g-h;L=(x+X-w)/2}else if(X+g+w<W-g){L=X+g;T=(y+Y-h)/2}else if(x-g-w>g){L=x-g-w;T=(y+Y-h)/2}else T=H-h-g}
  box.style.left=Math.max(g,Math.min(W-w-g,L))+'px';box.style.top=Math.max(g,Math.min(VB-h-g,T))+'px';
}
function watch(){if(!T4.on)return;const s=LESSONS[T4.k].s[T4.i];if(s.wait&&!T4.done&&!live1&&s.wait()){T4.done=true;$('#tp').textContent=s.ok;$('[data-t4=n]').textContent='Next'}place()}
function endTour(fin){
  T4.on=false;clearInterval(T4.timer);$('#tour').hidden=true;S.tool=T4.back||S.tool;if(fin)S.tour={...S.tour,[T4.k]:1};keep();endPractice();navShut();
  document.body.classList.remove('touring');if(!cur)go({k:'help'});
}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-t4]');if(!b)return;const k=b.dataset.t4;k==='x'?endTour(false):stepTo(T4.i+(k==='b'?-1:1))});
addEventListener('resize',()=>{if(T4.on)place()});
addEventListener('keydown',e=>{if(!T4.on)return;const typing=LESSONS[T4.k].s[T4.i].wait&&docP&&docP.contains(e.target);
  if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();return endTour(false)}
  if(typing)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();e.stopImmediatePropagation();const i=T4.i+(e.key==='ArrowRight'?1:-1);if(i>=0)stepTo(i);return}
  if(e.key==='Tab'){const B=[...$('#tour').querySelectorAll('button')],n=B.indexOf(document.activeElement);e.preventDefault();B[(n+(e.shiftKey?-1:1)+B.length)%B.length].focus();e.stopImmediatePropagation();return}
  if(!$('#tour').contains(e.target)||(e.key!=='Enter'&&e.key!==' ')){e.preventDefault();e.stopImmediatePropagation()}},true);

const helpView=()=>`<p class="lead">Each lesson points at the real buttons and lets you try them. Practice pages are thrown away afterwards, and your own notes aren't touched.</p><div class="less">${Object.entries(LESSONS).map(([k,l])=>`<button data-a="tour" data-k="${k}"><span class="tick ${S.tour[k]?'on':''}">${S.tour[k]?I('check'):''}</span><span><b>${l.t}</b><small>${l.d}</small></span><em>${S.tour[k]?'Replay':'Start'}</em></button>`).join('')}</div><button class="btn" data-a="keys">Keyboard shortcuts</button>`;
/* offered once: a window for a brand new Satchel, a single line on Home for everyone else */
function offerTour(){if(S.tour.seen||cur||D.open||notes.size||folders.size)return;dlg(`<h2>Welcome to Satchel</h2><p>Would you like a quick look around? You can also find it later under Help.</p><div class="end"><button class="btn" data-d="no">Not now</button><button class="btn pri" data-d="yes">Show me around</button></div>`,{no(){D.close()},yes(){startTour('home')}});D.onclose2=()=>{S.tour={...S.tour,seen:1};keep()}}

;

$('#burger').innerHTML=I('menu')+'<span>Menu</span>';$('#nw').innerHTML=I('plus')+'<span>Create</span>';$('#fb').innerHTML=I('find')+'<span>Search</span><kbd>'+nice(keyOf('search'))+'</kbd>';

;
/* Satchel actions, input wiring and start-up */
const bulkL=()=>[...picked].map(i=>notes.get(i)).filter(Boolean),bulkEnd=m=>{picking=false;picked.clear();render();toast(m)};
const act={
  burger(){drawer(!document.body.classList.contains('open'))},go(b){tq='';go({k:b.dataset.k,id:b.dataset.id})},
  side(){if(innerWidth<900)return act.burger();S.side=!S.side;keep();drawer(false);fitSide()},
  twist(b){const i=b.dataset.id;openF.has(i)?openF.delete(i):openF.add(i);ls('open',[...openF]);nav()},
  newfolder(){folderDlg(null,view.k==='f'?view.id:'')},subf(){folderDlg(null,view.id)},editf(){folderDlg(folders.get(view.id))},
  lib(b){S.lib=b.dataset.v;keep();render()},open(b){openNote(b.dataset.id)},nmenu(b){noteMenu(b,notes.get(b.dataset.id))},morenotes(){capN+=120;render()},
  quick(){make(S.dtype==='doc'?'doc':'ink')},
  new(b){menu(b,[['Handwritten notebook',notebookDlg,'','pen'],['Typed note',()=>make('doc'),'','doc'],['Take a photo',snapNote,'','cam'],['Import a PDF',importPdf,'','pages'],['Folder',()=>act.newfolder(),'','folderplus'],['Exam date',()=>evDlg(null,'exam'),'','plan']])},
  mk(b){b.dataset.t==='ink'?notebookDlg():make('doc')},pdf:importPdf,snap:snapNote,find:openFind,findin(){findBar($('#fbar').hidden)},fprev(){step(-1)},fnext(){step(1)},fclose(){findBar(false)},
  seed(){[...new Set($('#subs').value.split(/[,\n]/).map(s=>s.trim().slice(0,80)).filter(Boolean))].slice(0,40).forEach((name,i)=>{const f={id:'f'+uid()+i,k:'f',name,c:FC[i%FC.length],p:''};folders.set(f.id,f);saveF(f)});document.activeElement?.blur();render()},
  study(){study(dueOf(live()).sort((a,b)=>(a.c.d||0)-(b.c.d||0)).slice(0,Math.max(0,S.limit-doneToday())))},hard(){study(hardOnes())},deck(b){const L=live().filter(n=>n.f===b.dataset.id),d=dueOf(L);study(d.length?d:L.flatMap(n=>(n.cards||[]).map(c=>({n,c}))))},
  addev(b){evDlg(null,b.dataset.t)},evedit(b){evDlg(events.get(b.dataset.id))},evdone(b){const e=events.get(b.dataset.id);e.done=e.done?0:Date.now();saveF(e);render()},
  dashedit:dashDlg,backup,restore,movein:moveIn,hush(){S.hush=true;keep();say('')},
  emptybin(){const L=lists.bin();sure('Empty the bin?',`${L.length} note${L.length>1?'s are':' is'} deleted forever. This can't be undone.`,'Empty bin',async()=>{for(const n of L)await erase(n)})},
  pickon(){picking=true;picked.clear();render()},pickoff(){picking=false;picked.clear();render()},pick(b){const i=b.dataset.id;picked.has(i)?picked.delete(i):picked.add(i);render()},pickall(){const L=lists[view.k]();const all=L.every(n=>picked.has(n.id));picked=new Set(all?[]:L.map(n=>n.id));render()},
  bulk(b){const L=bulkL(),n=L.length,w=`${n} note${n>1?'s':''}`,k=b.dataset.b;if(!n)return;
    if(k==='move')places(`Move ${w} to`,i=>{L.forEach(x=>{x.f=i;saveN(x)});bulkEnd(`Moved ${w}`)});
    else if(k==='kill')sure(`Delete ${w} forever?`,'This can\'t be undone.','Delete forever',async()=>{for(const x of L)await erase(x);bulkEnd(`Deleted ${w}`)});
    else{const all=L.every(x=>x.pin);L.forEach(x=>{if(k==='pin')x.pin=!all;if(k==='arch')x.ar=view.k==='arch'?undefined:true;if(k==='bin')x.x=Date.now();if(k==='back')delete x.x;saveN(x)});bulkEnd({pin:all?`Unpinned ${w}`:`Pinned ${w}`,arch:view.k==='arch'?`Unarchived ${w}`:`Archived ${w}`,bin:`Moved ${w} to the bin`,back:`Put back ${w}`}[k])}},
  usetpl(b){const k=b.dataset.k;S.trec=[k,...S.trec.filter(x=>x!==k)].slice(0,8);keep();if(cur)closeNote();make('ink',{paper:k,tone:S.tone})},tfav(b){const k=b.dataset.k;S.tfav=S.tfav.includes(k)?S.tfav.filter(x=>x!==k):[...S.tfav,k];keep();const t=$('#list').scrollTop;$('#tb').innerHTML=tplBody();drawTpl();$('#list').scrollTop=t},
  theme(b){S.theme=b.dataset.v;keep();look();render()},accent(b){S.accent=b.dataset.v;keep();look();render()},stab(b){tabS=b.dataset.k;render()},rebind(b){rebind(b.dataset.k)},resetkeys(){S.keys={};keep();render()},
  wipeact(){sure('Clear study activity?','Your charts start again from zero. Notes and flashcards aren\'t touched.','Clear activity',()=>{for(const i of acts.keys())put('m:'+i,null,50);acts.clear();render();toast('Activity cleared')})},
  tour(b){startTour(b.dataset.k)},tourhide(){S.tour={...S.tour,seen:1};keep();render()},keys:shortcuts,
  close:closeNote,undo(){hist(un,re,'undo')},redo(){hist(re,un,'redo')},pages:pagesDlg,cards(){endText();cardsDlg(cur)},
  emenu(b){endText();const n=cur,can=dl||!window.claude;menu(b,[...(n.t==='ink'?[can&&['Export as PDF',exportNote]]:[['Export as Markdown',exportMd],['Export as plain text',exportNote],['Earlier versions',()=>versionsDlg(pgs[0])]]),...noteItems(n)])},
  tool(b){endText();desel();S.tool=b.dataset.t;keep();bar()},set(b){const{k,v,num}=b.dataset;S[k]=num?+v:v;keep();bar()},
  finger(){S.finger=!S.finger;keep();bar();toast(S.finger?'One finger draws. Use two fingers to scroll and zoom.':'Fingers scroll. Only the Pencil or a mouse draws.')},
  clear(){const p=seen();if(p.items.length&&change(p,[]))toast('Page cleared. Tap undo to bring it back.')},
  tapes(){const t=pgs.flatMap(p=>p.items.filter(i=>i.t==='t')),any=t.some(i=>!shown.has(i.i));t.forEach(i=>any?shown.add(i.i):shown.delete(i.i));pgs.forEach(p=>paint(p))},
  image(){addImage()},camera(b){endText();desel();menu(b,[['Photo on this page',()=>addImage(1)],['Photo as a new page to write on',snapPage]])},paste(){const p=seen(),b=bbox(clip),y=viewY(p);desel();drop(p,clip.map(i=>tx(i,0,y-b[1],1,0,0)))},
  scut(){const{p,set}=sel;desel();change(p,p.items.filter(i=>!set.has(i.i)))},sdup(){const{p,its}=sel;desel();drop(p,its.map(i=>tx(i,30,30,1,0,0)))},
  scopy(){clip=sel.its;bar();const a=clip.map(i=>i.a).filter(Boolean);if(a.length){cur.shareA=[...new Set([...(cur.shareA||[]),...a])];saveN(cur)}toast('Copied. Go to any page or notebook and tap paste.')},
  scol(){const{p,set}=sel,ids=[...set];desel();change(p,p.items.map(i=>set.has(i.i)&&i.t!=='i'?{...i,c:i.t==='t'?S.tc:i.k==='hi'?S.hc:S.pc}:i));select(p,ids)},
  addpg(){addPage(pgs.length-1)},addsh(){endText();desel();sheetDlg(pgs.length-1)},pmenu(b){pageMenu(b,+b.dataset.i)},zi(){setZoom(zoom*1.25)},zo(){setZoom(zoom/1.25)}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled){const a=document.activeElement;if(a&&a!==b&&/INPUT|SELECT/.test(a.tagName)&&$('#list').contains(a))a.blur();act[b.dataset.a]?.(b)}else if(e.target.id==='scrim')drawer(false)});
$('#lib').addEventListener('change',e=>{if(e.target.id==='srt'){S.sort=e.target.value;keep();render()}else if(e.target.id==='tsz')keep()});
$('#lib').addEventListener('input',e=>{if(e.target.id==='tsz'){S.thumb=+e.target.value;$('#list .grid')?.style.setProperty('--t',S.thumb/16+'rem')}else if(e.target.id==='tq'){tq=e.target.value.trim();$('#tb').innerHTML=tplBody();drawTpl()}});
/* right-click menus */
$('#app').addEventListener('contextmenu',e=>{const n=e.target.closest('.nc'),f=e.target.closest('[data-fid]');if(n&&!picking){e.preventDefault();noteMenu(point(e),notes.get(n.dataset.id))}else if(f){e.preventDefault();folderMenu(point(e),folders.get(f.dataset.fid))}});
/* drag notes and folders */
let dr=null;const app=$('#app'),un2=()=>app.querySelectorAll('.drop').forEach(x=>x.classList.remove('drop'));
app.addEventListener('dragstart',e=>{const c=e.target.closest?.('.nc'),f=e.target.closest?.('[data-fid]');dr=c?{n:c.dataset.id}:f?{f:f.dataset.fid}:null;if(dr){e.dataTransfer.setData('text/plain',c?label(notes.get(dr.n)):folders.get(dr.f)?.name||'');e.dataTransfer.effectAllowed='move'}});
const okDrop=t=>t&&dr&&(dr.n||!['bin','arch'].includes(t.dataset.drop)&&!under(dr.f).has(t.dataset.drop));
app.addEventListener('dragover',e=>{const t=e.target.closest('[data-drop]');un2();if(okDrop(t)){e.preventDefault();t.classList.add('drop')}});
app.addEventListener('drop',e=>{const t=e.target.closest('[data-drop]');un2();if(okDrop(t)){e.preventDefault();const to=t.dataset.drop;if(dr.n)moveTo(notes.get(dr.n),to);else{const f=folders.get(dr.f);f.p=to;if(to)openF.add(to);saveF(f);render();toast(to?`${f.name} is now inside ${folders.get(to).name}`:`${f.name} moved to the top level`)}}dr=null});
app.addEventListener('dragend',()=>{dr=null;un2()});
/* sidebar: labelled and always open on wide screens; a labelled drawer behind the Menu button otherwise */
function drawer(on){const b=document.body.classList,was=b.contains('open');b.toggle('open',on);$('#burger').setAttribute('aria-expanded',on);if(on)$('#nav button')?.focus({preventScroll:true});else if(was&&$('#side').contains(document.activeElement))$('#burger').focus()}
function fitSide(){const d=innerWidth<900||!!S.side,b=document.body.classList;b.toggle('drawer',d);if(!d)drawer(false);const l=innerWidth<900?'Close menu':S.side?'Keep the menu open':'Hide the menu';$('#sb').innerHTML=I(innerWidth<900?'x':'side');$('#sb').title=l;$('#sb').setAttribute('aria-label',l);document.documentElement.style.setProperty('--sw',Math.max(200,Math.min(420,S.sideW))+'px')}
addEventListener('resize',fitSide);fitSide();
$('#grip').onpointerdown=e=>{e.preventDefault();const g=e.currentTarget;g.setPointerCapture(e.pointerId);document.body.classList.add('sizing');g.onpointermove=v=>{S.side=v.clientX<130;if(!S.side)S.sideW=Math.max(200,Math.min(420,v.clientX));fitSide()};g.onpointerup=g.onpointercancel=()=>{g.onpointermove=null;document.body.classList.remove('sizing');keep()}};
$('#grip').onkeydown=e=>{const k={ArrowLeft:-20,ArrowRight:20}[e.key];if(k){S.side=false;S.sideW=Math.max(200,Math.min(420,S.sideW+k));keep();fitSide()}};
/* keys */
addEventListener('keydown',e=>{
  const c=combo(e),ty=/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable,is=k=>keyOf(k)===c;
  if(is('search')||is('allsearch')){e.preventDefault();return openFind()}
  if(D.open||F.open)return;
  if(e.key==='Escape'&&document.body.classList.contains('open'))return drawer(false);
  if(is('save')){e.preventDefault();endText();flush();settle().then(ok=>toast(ok&&!failed&&mode!=='none'?'Saved':'Not saved yet. Satchel will keep trying.'));return}
  if(is('keys')){e.preventDefault();return shortcuts()}if(is('side')){e.preventDefault();return act.side()}
  if(is('newnote')){e.preventDefault();if(cur)closeNote();return make('doc')}
  if(!cur)return;
  if(is('find')){e.preventDefault();return findBar(true)}
  if(cur.t==='doc'&&c==='Ctrl+Y'){e.preventDefault();return act.redo()}
  if(cur.t==='ink'&&!ty){if(c==='Ctrl+Z'){e.preventDefault();act.undo()}else if(c==='Ctrl+Y'||c==='Ctrl+Shift+Z'){e.preventDefault();act.redo()}else if((e.key==='Delete'||e.key==='Backspace')&&sel){e.preventDefault();act.scut()}else if(e.key==='Escape')desel()}
});
start({});

;
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(error=>console.warn('Offline setup failed',error));
}
let installPrompt;
window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();installPrompt=event;
  if(document.getElementById('install-pwa'))return;
  const b=document.createElement('button');
  b.id='install-pwa';b.className='btn pri';b.textContent='Install Satchel';
  b.addEventListener('click',async()=>{if(!installPrompt)return;await installPrompt.prompt();const r=await installPrompt.userChoice;if(r.outcome==='accepted')b.remove();installPrompt=null;b.remove()});
  document.body.append(b);
});
window.addEventListener('appinstalled',()=>document.getElementById('install-pwa')?.remove());
