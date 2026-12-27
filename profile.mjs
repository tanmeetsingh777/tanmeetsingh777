// Tanmeet Singh • Animated profile README inspired by the GitSkins Red Squares design.
// Edit cfg below to update the links, stack, role and projects.
// Run node profile.mjs --readme to build from the recorded data, or add --live
// to request fresh data with GITHUB_TOKEN. The workflow handles the live build.
import {writeFileSync, mkdirSync} from 'node:fs';

const root = new URL('./', import.meta.url);
const cfg = {
  "username": "tanmeetsingh777",
  "name": "TANMEET",
  "role": "JavaScript developer",
  "stack": [
    "JavaScript",
    "CSS",
    "Python",
    "HTML"
  ],
  "projects": [
    {
      "name": "Cuberto-Clone",
      "description": "A Cuberto clone built with HTML, CSS and JavaScript.",
      "language": "HTML",
      "stars": 2
    },
    {
      "name": "playing-with-props",
      "description": "No description yet.",
      "language": "JavaScript",
      "stars": 1
    },
    {
      "name": "crud-react-todo",
      "description": "I questioned my logic while writing this code.",
      "language": "JavaScript",
      "stars": 1
    },
    {
      "name": "Calculator-Lite",
      "description": "My first calculator, built with HTML, CSS and JavaScript.",
      "language": "HTML",
      "stars": 1
    }
  ]
};

// The recorded stats are for offline builds. Live mode uses GitHub's contribution data.
const snapshot = {
  "since": "2024",
  "recent": [
    ["ef00504", "SmartAttend-AI", "Oct 2026"],
    ["70fecd8", "tanmeetsingh777.github.io", "Oct 2026"],
    ["dfb015b", "react-ui-project", "May 2026"]
  ],
  "counters": [38, 0, 0, 5, 9],
  "languages": [["JavaScript",86], ["CSS",7], ["Python",4], ["HTML",3]],
  "total": 45,
  "through": "2026-12-27",
  "activity": {
    "2026-02-17": 4, "2026-02-23": 1, "2026-03-03": 2, "2026-03-17": 3,
    "2026-04-28": 1, "2026-04-29": 1, "2026-05-04": 2,
    "2026-10-04": 3, "2026-10-05": 4, "2026-10-08": 1, "2026-10-09": 2,
    "2026-10-25": 3, "2026-10-28": 4, "2026-10-29": 4
  }
};

// Each hex digit is the color of one square in the portrait.
const avatar = {
  "palette": [
    "#150004",
    "#200207",
    "#280107",
    "#300108",
    "#3e0209",
    "#4f010b",
    "#5e010d",
    "#71020d",
    "#83000f",
    "#980110",
    "#b00013",
    "#d70015",
    "#e51a29",
    "#fa3844",
    "#fa575e",
    "#ff8581"
  ],
  "grid": [
    "33332366667678a8454358bfbffffeeb49edeeeeefa76878",
    "33332366667689c9844355adbdfffeec47beeeedefec6878",
    "33332366667688a964233559dffffeee55beeeeeefee6878",
    "333323667687aba66523333589dddcce76aeeeedcfea7a9a",
    "632212455565887434122334448a888b346bccccbdd65664",
    "94444447765355554413233232533224245accbacd841543",
    "933213466563445565132332325332121341239c88431533",
    "533222244453556566332332323354221221212464221333",
    "632223222343556666342332223332221221212334221323",
    "222212111133335556332222222222121322312111121222",
    "222212112133455556543222222222133455742122121322",
    "23221211213343346855543222232334457aa63112121222",
    "2222121121333128bb766644233443369889953112221222",
    "333222121243312bdd97576445666457aa98743122221223",
    "2332221122332149cb8d486644666889aa86512122121222",
    "33322224423121aa8c7e478b99888bb95553312122121323",
    "222212333121239c6a6933468c9bbccc3442422111121222",
    "33322342213131456a9555335ccb55294534413122232333",
    "33322232212121449a78455378e976175441312122221323",
    "33322251212121349a798aaa96ec74765441212122221323",
    "3333356662323243476a98ab856ffee55644544133232333",
    "333347688232324423259bbb578ffee54422324433232333",
    "33355768823232344325bda857aff9656642323443332333",
    "35554766633232244569bdb99bdf55499643323243232333",
    "35555766633234344548bdb78bfd558b9664323243332333",
    "358767766332324445457989bffa53ab7664335433232333",
    "55878788644132224545558abba5858b7666644233232333",
    "5577896884533122264553357777958a7685677432232333",
    "577787688553322224477557779b759a7887977553232555",
    "5887976886633232232558aaa98885ab9887989677454558",
    "666656555553211112122446644646898866889886565644",
    "6666454454434221221323223244367a8986879898775645",
    "244666534354421112122222223222598986868798785444",
    "344443333232322112122222233569896797878788775444",
    "4444432111212121121222223457898a8997868678775444",
    "444444311121221112122233456889897787877677766544",
    "455455324342344222332355577887674488978688676765",
    "544464233343445432221233344444341354777576565666",
    "644354332343444554122222222222121245777575574555",
    "654233343343443343122322222222121357866564573444",
    "664212244343434342134222323332121248976544563443",
    "775423234353444444333332323333231257987444773553",
    "863214344343434334344222322422121246865344563333",
    "883357b84454545446685555555555232357955445676533",
    "773327b85bb6456666577777555755251356634444465753",
    "573325865895666665355777535555252355633222465555",
    "353323343564544445687557835555454344423123334555",
    "333323223244544445687855855555455345423233236555"
  ]
};

// GitHub data
// This module is only used by --live. The token never enters the SVGs.
const query = `query Profile($login: String!, $cursor: String, $first: Boolean!) {
  user(login: $login) {
    createdAt
    contributionsCollection @include(if: $first) {
      totalCommitContributions totalPullRequestContributions totalIssueContributions
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionLevel } }
      }
    }
    repositories(first: 50, after: $cursor, ownerAffiliations: [OWNER],
      privacy: PUBLIC, isFork: false, orderBy: {field: PUSHED_AT, direction: DESC}) {
      pageInfo { endCursor hasNextPage }
      nodes {
        name stargazerCount primaryLanguage { name }
        defaultBranchRef { name target { ... on Commit { abbreviatedOid committedDate } } }
        languages(first: 20, orderBy: {field: SIZE, direction: DESC}) {
          edges { size node { name } }
        }
      }
    }
  }
}`;

const levels = ['NONE','FIRST_QUARTILE','SECOND_QUARTILE','THIRD_QUARTILE','FOURTH_QUARTILE'];
const monthYear = iso => new Date(iso).toLocaleDateString('en-US',
  { month:'short',year:'numeric',timeZone:'UTC' });

function splitLanguages(repos) {
  const bytes = new Map();
  for (const repo of repos) for (const {node,size} of repo.languages.edges)
    bytes.set(node.name, (bytes.get(node.name) || 0)+size);
  const sorted = [...bytes].sort((a,b) => b[1]-a[1]);
  const total = sorted.reduce((sum,v)=>sum+v[1],0);
  if (!total) return [];
  if (sorted.length>4) {
    const rest = sorted.splice(3).reduce((sum,v)=>sum+v[1],0);
    sorted.push(['Other',rest]);
  }
  // Largest remainders ensure the chart always contains exactly 100 tiles.
  const parts = sorted.map(([name,amt])=>[name,100*amt/total]);
  let left = 100 - parts.reduce((sum,v)=>sum+Math.floor(v[1]),0);
  const order = parts.map(([,n],i)=>[i,n%1]).sort((a,b)=>b[1]-a[1]);
  for (const [i] of order.slice(0,left)) parts[i][1] += 1;
  return parts.map(([k,v])=>[k,Math.floor(v)]).filter(([,n])=>n>0);
}

async function fetchProfile(profile,token) {
  if (!token) throw Error('Set GITHUB_TOKEN to refresh, or omit --live to build offline.');
  const repos = [];
  let cursor = null, stats, since;
  do {
    const res = await fetch('https://api.github.com/graphql', {
      method:'POST', signal:AbortSignal.timeout(30000),
      headers:{Authorization:'Bearer '+token,'Content-Type':'application/json','User-Agent':'profile-squares'},
      body:JSON.stringify({query,variables:{login:profile.username,cursor,first:cursor===null}})
    });
    if (!res.ok) throw Error('GitHub returned HTTP '+res.status);
    const {data,errors} = await res.json();
    if (errors?.length) throw Error(errors.map(e=>e.message).join(' | '));
    const u = data?.user;
    if (!u) throw Error('GitHub could not find '+profile.username);
    stats ??= u.contributionsCollection;
    since = u.createdAt.slice(0,4);
    repos.push(...u.repositories.nodes);
    const page = u.repositories.pageInfo;
    cursor = page.hasNextPage ? page.endCursor : null;
  } while (cursor);
  const days = stats.contributionCalendar.weeks.flatMap(w=>w.contributionDays);
  if (!days.length) throw Error('Empty contribution calendar from GitHub.');
  const current = repos.filter(r=> r.name.toLowerCase()!==profile.username.toLowerCase()
    && r.defaultBranchRef?.target?.committedDate)
    .sort((a,b)=> b.defaultBranchRef.target.committedDate.localeCompare(a.defaultBranchRef.target.committedDate))
    .slice(0,3);
  const recent = current.map(({name,defaultBranchRef:{target}})=>
    [target.abbreviatedOid, name, monthYear(target.committedDate)]);
  const projects = profile.projects.map(p=>{
    const r = repos.find(r=>r.name.toLowerCase()===p.name.toLowerCase());
    return r ? {...p,language:r.primaryLanguage?.name || p.language,stars:r.stargazerCount} : p;
  });
  return {
    recent, since, projects, branch:current[0]?.defaultBranchRef.name || 'main',
    counters:[stats.totalCommitContributions,stats.totalPullRequestContributions,
      stats.totalIssueContributions,repos.reduce((n,r)=>n+r.stargazerCount,0),repos.length],
    languages:splitLanguages(repos),
    total:stats.contributionCalendar.totalContributions, through:days.at(-1).date,
    from:days[0].date,
    activity:Object.fromEntries(days.map(d=>[d.date,levels.indexOf(d.contributionLevel)]).filter(([,n])=>n>0))
  };
}

const DAY = 86400000;
const dateKey = d => new Date(d).toISOString().slice(0,10);
function calendar({activity,through,from}) {
  const end = Date.parse(through), start = from ? Date.parse(from) : end - DAY*364;
  const firstSunday = start-new Date(start).getUTCDay()*DAY;
  const days = [];
  let run=0, longest=0, bestEnd=-1;
  for(let t=firstSunday;t<=end;t+=DAY) {
    const key = dateKey(t), value = t>=start ? activity[key] || 0 : 0;
    days.push({key,value});
    run = value ? run+1 : 0;
    if (run>0 && run>=longest) {longest=run; bestEnd=days.length-1;}
  }
  const best = bestEnd<0 ? [] : days.slice(bestEnd+1-longest,bestEnd+1).map(d=>d.key);
  return {days, current:run, longest, best};
}

// Pixel art and icon shapes
// 5×7 lettering. Each number encodes one five-pixel row, left to right.
const font = {
  A:[14,17,17,31,17,17,17], B:[30,17,17,30,17,17,30], C:[15,16,16,16,16,16,15],
  D:[30,17,17,17,17,17,30], E:[31,16,16,30,16,16,31], F:[31,16,16,30,16,16,16],
  G:[15,16,16,23,17,17,15], H:[17,17,17,31,17,17,17], I:[31,4,4,4,4,4,31],
  J:[31,2,2,2,2,18,12], K:[17,18,20,24,20,18,17], L:[16,16,16,16,16,16,31],
  M:[17,27,21,21,17,17,17], N:[17,17,25,21,19,17,17], O:[14,17,17,17,17,17,14],
  P:[30,17,17,30,16,16,16], Q:[14,17,17,17,21,18,13], R:[30,17,17,30,20,18,17],
  S:[15,16,16,14,1,1,30], T:[31,4,4,4,4,4,4], U:[17,17,17,17,17,17,14],
  V:[17,17,17,17,17,10,4], W:[17,17,17,21,21,27,17], X:[17,17,10,4,10,17,17],
  Y:[17,17,10,4,4,4,4], Z:[31,1,2,4,8,16,31], ' ':[0,0,0,0,0,0,0],
  0:[14,17,19,21,25,17,14], 1:[4,12,4,4,4,4,14], 2:[14,17,1,2,4,8,31],
  3:[30,1,1,14,1,1,30], 4:[2,6,10,18,31,2,2], 5:[31,16,16,30,1,1,30],
  6:[14,16,16,30,17,17,14], 7:[31,1,2,4,8,8,8], 8:[14,17,17,14,17,17,14],
  9:[14,17,17,15,1,1,14], '-':[0,0,0,31,0,0,0], '_':[0,0,0,0,0,0,31]
};

const artCSS = `
@keyframes form {
  0%,60%,100% {opacity:1} 73%,75% {opacity:0} 90% {opacity:1}
}
@keyframes resolve {
  0%,57%,100% {opacity:1} 62%,79% {opacity:0} 82% {opacity:1}
}
@keyframes noise {
  0%,63%,82%,100% {opacity:0} 67%,79% {opacity:1}
}
@keyframes shine {
  0%,7%,34%,78%,85%,100% {opacity:0} 15%,82% {opacity:.95}
}
@keyframes glint { 0%,100% {opacity:.3} 50% {opacity:1} }
.pixels {animation:form 8s linear infinite}
.letter {animation:resolve 8s linear infinite}
.noise {opacity:0; animation:noise 8s linear infinite}
.flare {opacity:0; animation:shine 8s linear infinite}
`;

// Bucket tiles into paths so a browser only animates a few groups.
function portrait({ grid, palette }) {
  const groups = new Map();
  grid.forEach((row,y) => [...row].forEach((hex,x) => {
    const lane = ((x*17+y*23+x*y*13) % 29) % 9;
    const key = lane + hex;
    const path = groups.get(key) || '';
    groups.set(key,path + `M${x*5} ${y*5}h4.1v4.1h-4.1Z`);
  }));
  return [...groups].map(([k,d]) =>
    `<path class="pixels" style="animation-delay:${Number(k[0])*.14}s" fill="${palette[parseInt(k[1],16)]}" d="${d}"/>`
  ).join('\n');
}

function lettering(name, x, centerY, width) {
  const glyphs = [...name.toUpperCase()].map(c => {
    if (!font[c]) throw Error('Use A–Z, digits, spaces, _ or - for the pixel name.');
    return font[c];
  });
  const count = glyphs.length*6-1, step = Math.min(width/count, width*.037);
  const pos = centerY - 3.5*step;
  let body = '';
  for(let col=0;col<count;col++) {
    const glyph = glyphs[Math.floor(col/6)];
    const delay = ((col/count)*1.35).toFixed(3)+'s';
    let ink='', noise='';
    for(let row=0;row<7;row++) {
      const tile = `M0 ${row*13}h11.8v11.8H0Z`;
      if(col%6<5 && (glyph[row] & (16 >> (col%6)))) ink += tile;
      const n = (col*37+row*11+(col+3)*(row+13)*17)%59;
      const color = ['#390009','#75000d','#ae0010','#eb0619','#fe5260','#fa8380'][n%6];
      if(n<43) noise += `<path fill="${color}" d="${tile}" style="animation:glint .32s steps(3) -${n*11}ms infinite"/>`;
    }
    body += `<g transform="translate(${col*13},0)">
      <g class="noise" style="animation-delay:${delay}">${noise}</g>
      <g class="letter" style="animation-delay:${delay}">
        <path fill="url(#ruby)" d="${ink}"/>
        <path class="flare" style="animation-delay:${delay}" fill="#ff7477" d="${ink}"/>
      </g></g>\n`;
  }
  return `<defs><linearGradient id="ruby" x2="0" y2="100%"><stop stop-color="#df0013"/><stop offset="1" stop-color="#bc0010"/></linearGradient></defs>
  <g transform="translate(${x},${pos}) scale(${step/13})">${body}</g>`;
}

// Small inline vector marks. No font files, CDNs or icon dependencies.
const marks = {
  JavaScript: `<rect width="36" height="36" fill="#f7e733"/>
    <path d="M18 18v11q0 4-4 4-3 0-4-3M32 21c-2-5-10-4-9 1 .6 3 9 3 9 7 0 5-8 6-10 1" fill="none" stroke="#0d0806" stroke-width="3.2"/>`,
  CSS: `<path fill="#7431a7" d="M2 1H34L31 33 18 36 5 33Z"/>
    <path fill="#120914" d="M8 7H28L26 28 18 31 10 28 9.5 22 14 22 14.5 25 18 26 22 25 22.5 19H10L9.5 15H23L23.5 11.5H8.5Z"/>`,
  HTML: `<path fill="#de4027" d="M2 1H34L31 33 18 36 5 33Z"/>
    <path fill="#130909" d="M8 7H28L27.5 11.5H13L13.4 15H27L25.8 28 18 30.5 10 28 9.5 22 14 22 14.4 25 18 26 22 25 22.5 19.5H9Z"/>`,
  Python: [0,180].map(angle=>`<g transform="rotate(${angle} 18 18)"><path fill="#5294c2" d="M17.8 0C11 0 9 2 9 5v4h9v1.5H5.5C1.8 10.5 0 14 0 19s2.4 8 6.5 8H8v-5.5c0-2.6 2.4-4.4 5-4.4h9c3 0 4.6-1.7 4.6-4.5V5c0-3-2.6-5-8.8-5Z"/><circle cx="13.6" cy="4.2" r="1.65" fill="#10090d"/></g>`).join(''),
  TypeScript: '<rect width="36" height="36" rx="2" fill="#3178c6"/><text x="7" y="31" font-weight="bold" fill="white" font-size="21">TS</text>',
  React: '<circle cx="18" cy="18" r="3.6" fill="#61dafb"/>'+[0,60,120].map(a=>`<ellipse cx="18" cy="18" rx="17" ry="6.5" transform="rotate(${a} 18 18)" stroke="#61dafb" stroke-width="1.75" fill="none"/>`).join(''),
  'Node.js': '<path d="M18 1 33 9v18l-15 8-15-8V9z" fill="#70b85b"/><path d="M12 26V11l12 15V11" stroke="#11070b" stroke-width="3" fill="none"/>'
};

function icon(name) {
  const symbol = name.replace(/[^a-z0-9]/gi,'').slice(0,2).toUpperCase();
  return Object.hasOwn(marks,name) ? marks[name] :
    `<rect width="36" height="36" rx="5" fill="#610512"/><text x="18" y="25" font-size="19" font-weight="bold" text-anchor="middle" fill="#fff">${symbol}</text>`;
}

const githubMark = `<path fill="#fbf1f2" d="M12 .6a11.65 11.65 0 0 0-3.68 22.7c.6.11.79-.26.79-.57v-2.25c-3.2.71-3.91-1.39-3.91-1.39-.52-1.38-1.27-1.76-1.27-1.76-1.04-.7.08-.69.08-.69 1.16.09 1.77 1.2 1.77 1.2 1.03 1.78 2.7 1.26 3.36.95.11-.76.4-1.26.73-1.55-2.57-.29-5.28-1.29-5.28-5.77 0-1.26.44-2.29 1.19-3.1-.12-.3-.52-1.49.11-3.1 0 0 .98-.31 3.22 1.18a11.2 11.2 0 0 1 5.84 0c2.22-1.49 3.2-1.18 3.2-1.18.64 1.61.24 2.8.12 3.1.76.81 1.19 1.84 1.19 3.1 0 4.49-2.71 5.47-5.3 5.76.42.36.79 1.08.79 2.18v3.32c0 .32.21.69.81.57A11.65 11.65 0 0 0 12 .6Z"/>`;

// Render the cards and profile links
const live = process.argv.includes('--live');
const data = live ? await fetchProfile(cfg,process.env.GITHUB_TOKEN) : snapshot;
const projects = data.projects || cfg.projects;
const stats = calendar(data);
const url = 'https://github.com/'+encodeURIComponent(cfg.username);
const white='#f7edef', light='#ccb9b9', muted='#b09596', red='#f21624', bright='#ff3341';
const esc = val => String(val).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const seq = (count,cb)=>Array.from({length:count},(_,i)=>cb(i)).join('');
const limit = (s,n)=>s.length<=n?s:s.slice(0,n-1)+'…';
const num = n=>Number(n).toLocaleString('en-US');
const compact = n=>new Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:1}).format(n);
const round = n=>+n.toFixed(2);
const dayCount = n=>num(n)+(n===1?' day':' days');
const dayMonth = iso=>new Date(iso).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
const label = (x,y,val,size=14,color=light,bold=false,anchor='start',extra='')=>
  `<text x="${round(x)}" y="${round(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}"${bold?` font-weight="bold" stroke="${color}" stroke-width=".55"`:''} ${extra}>${esc(val)}</text>`;
const box = (x,y,w,h,c,r=2,extra='') =>
  `<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}" rx="${r}" fill="${c}" ${extra}/>`;
const move = (x,y,body,scale=1)=>`<g transform="translate(${round(x)} ${round(y)}) scale(${scale})">${body}</g>`;
const anim = (name,delay,body) => `<g class="${name}" style="animation-delay:${round(delay)}s">${body}</g>`;
const heading = (name,cmd='',x=30,y=41) =>
  box(x,y-12,12,12,red,2.4,'class="beacon"') + label(x+22,y,name,18,white,true)
  + (cmd ? label(x+35+name.length*10.8,y,cmd,14,light) : '');
const css = `
text {font-family:"JetBrains Mono","DejaVu Sans Mono",Consolas,monospace;stroke-linejoin:round}
@keyframes pulse {0%,65%,100%{opacity:1}80%{opacity:.38}}
@keyframes focus {0%,65%,100%{opacity:1}79%{opacity:.52}}
@keyframes flip {0%,70%,100%{transform:scaleX(1)}77%{transform:scaleX(.03)}}
@keyframes draw {0%,67%,100%{opacity:1;transform:scaleY(1)}75%{opacity:.18;transform:scaleY(.04)}}
@keyframes tile {0%,64%,100%{opacity:1;transform:scale(1)}75%{opacity:.15;transform:scale(.52)}}
@keyframes push {0%,60%,100%{opacity:1}65%,77%{opacity:.14}79%{opacity:1}}
@keyframes tick {0%,70%,100%{fill:#67020e}80%{fill:#ff5360}90%{fill:#d10617}}
.beacon{animation:pulse 3s ease-in-out infinite}
.focus{animation:focus 7s ease-in-out infinite}
.flip,.draw,.tile{transform-box:fill-box;transform-origin:center}
.flip{animation:flip 6s ease-in-out infinite}
.draw{transform-origin:center bottom;animation:draw 7s ease-in-out infinite}
.tile{animation:tile 7s ease-in-out infinite}
.push{animation:push 6s linear infinite}
.tick{animation:tick 2.4s linear infinite}
`;

const files = new Map();
function panel(id,title,width,height,body,extra='') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title">
<title id="title">${esc(title)}</title>
<style>${css}${extra}
@media (prefers-reduced-motion:reduce) { * {animation:none!important} }
</style>
${box(.5,.5,width-1,height-1,'#0c0508',15,'stroke="#2b0b12"')}
${body}
</svg>\n`;
  files.set('assets/'+id+'.svg',svg);
}

function banner(small) {
  const w=small?520:880, h=small?188:296;
  const picture = move(small?15:24,small?16:20,portrait(avatar),small?.65:1.066);
  const x=small?192:318;
  panel(small?'hero-sm':'hero',cfg.name+' • '+cfg.role,w,h,picture+
    lettering(cfg.name,x,small?77:124,small?311:532)+
    label(x,small?134:203,limit(cfg.role,small?30:49),small?16:17,white,true),artCSS);
}

function about(small) {
  const rows = data.recent.map(([id,repo,date],i)=>[id,i?'worked on ':'working on ',repo,date]);
  rows.push(['6d47461','made ',num(data.total)+' contributions in the last year',data.through.slice(0,4)]);
  if (stats.longest) rows.push(['390c3d','kept a ',stats.longest+' day streak going',monthYear(stats.best.at(-1))]);
  rows.push(['c53d824','init: ',cfg.role,'since '+data.since]);
  // The final three short IDs are decorative labels from the reference.
  const w=small?520:880, top=small?78:86, pitch=small?54:36.7;
  const x=small?28:42, tx=small?52:71;
  let body = heading('about','git log --graph',small?22:30) + box(x-1,top,2,(rows.length-1)*pitch,red);
  rows.forEach(([id,verb,value,date],i)=>{
    const y=top+i*pitch;
    const head=i===0 && data.recent.length>0 ? '(HEAD → '+limit(data.branch||'main',14)+') ' : '';
    const text=limit(verb+value,(small?46:65)-(small?0:head.length));
    body+=anim('focus',i*.11,
      box(x-7,y-7,14,14,i?red:'#0c0508',3,i?'':'stroke="#ff1528" stroke-width="2.6"')+
      label(tx,y+5,id,14,light)+
      label(tx+69,y+5,head,14,bright,true)+
      label(small?tx:tx+69+head.length*8.5,small?y+27:y+5,text,small?15:14.5,white,true)+
      label(w-(small?22:30),y+5,date,small?13:12,muted,false,'end'));
  });
  panel(small?'about-sm':'about','About • '+rows.map(r=>r[1]+r[2]).join(' • '),w,
    Math.ceil(top+(rows.length-1)*pitch+(small?51:37)),body);
}

function stack(small) {
  const cols=small?4:8, x=small?22:34, pitch=small?121:102;
  let body = heading('stack','ls ~/stack | wc -l  '+cfg.stack.length,small?22:30,44);
  cfg.stack.forEach((name,i)=>{
    const width=small?111:94;
    body+=move(x+i%cols*pitch,63+Math.floor(i/cols)*100,
      anim('flip',i*.15,box(0,0,width,90,'#17080c',10)+
      move(width/2-18,14,icon(name))+
      label(width/2,74,limit(name,12),name.length>10?11:13,white,true,'middle')));
  });
  panel(small?'stack-sm':'stack','Stack • '+cfg.stack.join(', '),small?520:880,
    80+Math.ceil(cfg.stack.length/cols)*100,body);
}

function charts(small) {
  const names=['commits','PRs','issues','stars','repos'];
  const max=Math.log1p(Math.max(...data.counters,1));
  let body=heading('stats','log scale',small?22:30,45);
  data.counters.forEach((value,i)=>{
    const x=60+i*(small?99:96), n=value?Math.max(1,Math.round(12*Math.log1p(value)/max)):0;
    const bars=seq(n,j=>box(x-30,212-j*10.75,60,9.8,j===n-1?'#f14b58':j<4?'#a00010':'#d50014'));
    body+=anim('draw',i*.13,bars)+label(x,214-n*10.75,compact(value),18,white,true,'middle')
      +label(x,251,names[i],small?15:14,light,false,'middle');
  });
  const x=small?28:542,y=small?256:0;
  body+=heading('languages','',x,45+y);
  const colors=['#db0d1a','#ebe5de','#ed6b6e','#9a0012'];
  let j=0;
  data.languages.forEach(([lang,n],i)=>{
    const color=colors[i], pitch=small?21:16.8;
    for(let a=0;a<n;a++,j++) {
      const px=x+(j%10)*pitch, py=y+65+Math.floor(j/10)*pitch;
      body+=anim('tile',.013*j,box(px,py,pitch-1.7,pitch-1.7,color));
    }
    const lx=x+(small?237:184), ly=y+80+i*(small?38:28.6);
    body+=box(lx,ly-11,11,11,color) + label(lx+18,ly,limit(lang,small?13:11),small?16:12,white,true)
       +label(small?492:857,ly,n+'%',small?16:12,light,false,'end');
  });
  if(!data.languages.length) body+=label(x,y+94,'No language data yet.');
  const title=names.map((v,i)=>num(data.counters[i])+' '+v).join(', ')+' • '+
    data.languages.map(d=>d[0]+' '+d[1]+'%').join(', ');
  panel(small?'stats-sm':'stats',title,small?520:880,small?552:276,body);
}

function streak(small) {
  let body=heading('streak','',small?22:30);
  const columns=Math.ceil(stats.days.length/7), step=(small?448:624)/columns;
  const left=small?52:65, top=small?91:97;
  let month='', prev=-10;
  stats.days.forEach(({key,value},i)=>{
    const col=Math.floor(i/7), row=i%7, x=left+col*step,y=top+row*step;
    const name=monthYear(key).slice(0,3);
    if (month!==name) {
      if ((i || new Date(key).getUTCDate()<10) && col-prev>=3 && col<columns-1.5) {
        body+=label(x,top-14,name,small?11:12,light);
        prev=col;
      }
      month=name;
    }
    const color=['#1d090f','#55000c','#8b0010','#d60013','#f14b58'][value];
    const stroke=stats.best.includes(key)?'stroke="#ffe4e2" stroke-width="1"':
      i===stats.days.length-1?'stroke="#ff4755" stroke-width="1.3"':'';
    const tile=box(x,y,step-1.6,step-1.6,color,value||stroke?1.7:.3,stroke);
    body+=value ? anim('tile',col*.03,tile) : tile;
  });
  ['Mon','Wed','Fri'].forEach((n,i)=>{
    body+=label(left-8,top+(2*i+1.85)*step,n,small?11:12,light,false,'end');
  });
  const range=stats.best.length>1?dayMonth(stats.best[0])+' - '+dayMonth(stats.best.at(-1)):
    stats.best.length?dayMonth(stats.best[0]):'';
  const metrics=[[num(data.total),'in the last year'],[dayCount(stats.current),'current streak'],
    [dayCount(stats.longest),'longest streak']];
  metrics.forEach(([count,cap],i)=>{
    const x=small?22+i*161:720,y=small?199:47+59*i;
    body+=label(x,y,count,18,i?white:red,!!i)+label(x,y+16,cap,small?13:11,muted);
    if(i===2) body+=label(x,y+31,range,small?12:11,muted);
  });
  panel(small?'streak-sm':'streak',num(data.total)+' contributions • Current streak '+dayCount(stats.current)+
    ' • Longest streak '+dayCount(stats.longest)+' '+range,small?520:880,small?253:216,body);
}

function wrap(text,cols,lines) {
  const words = text.trim().split(/\s+/), out=[];
  let row='';
  for (const word of words) {
    if ((row+' '+word).trim().length>cols && row) {out.push(row); row='';}
    row=(row+' '+limit(word,cols)).trim();
  }
  if(row) out.push(row);
  if(out.length>lines) out[lines-1]=out[lines-1].slice(0,cols-1).trimEnd()+'…';
  return out.slice(0,lines);
}
const book = '<path d="M13 1H3a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h10V1ZM1 15a2 2 0 0 0 2 2h1m6 0h3v-4M5 15v5l2-1.5L9 20v-5" fill="none" stroke="#cebbbb" stroke-width="1.45" stroke-linejoin="round"/>';
const star = '<path fill="#f6eaed" d="M6 0 7.7 4.2 12 4.5 8.7 7.4 9.8 12 6 9.5 2.2 12 3.3 7.4 0 4.5 4.3 4.2Z"/>';
function project(p,i,small) {
  const w=small?288:432, h=small?226:164, x=small?17:25;
  const name=limit(p.name,small?19:20), chars=small?23:44;
  const description=wrap(p.description||'No description yet.',chars,small?3:2);
  let body=move(x+1,small?17:25,book)+
    label(x+26,small?33:40,name,small?(name.length>17?18:20):18,bright,true)+
    label(small?x:Math.min(290,x+40+name.length*10.85),small?59:40,'Public',small?16:12,light);
  body+=seq(4,j=>box(w-(small?64:73)+j*12,small?49:30,9.4,9.4,'#8e0010',1.8,
    `class="tick" style="animation-delay:-${round(j*.22+i*.27)}s"`));
  body+=description.map((line,n)=>label(x,small?94+n*24:75+n*21,line,small?18:13.5,light)).join('');
  const bottom=h-(small?22:26), lang=limit(p.language,small?12:19);
  const sx=small?211:x+35+lang.length*8.25;
  body+=`<circle cx="${x+5.5}" cy="${bottom-5}" r="5.6" fill="${red}"/>`
    +label(x+18,bottom,lang,small?17:13.5,white,true)
    +move(sx,bottom-10,star)+label(sx+18,bottom,compact(p.stars),small?17:13.5,white,true);
  panel('repo-'+(i+1)+(small?'-sm':''),p.name+' • '+p.description+' • '+p.language+' ★ '+p.stars,w,h,body);
}

function footer(small) {
  const x=small?22:30,y=small?23:0,n=small?35:46;
  const status='Writing objects: 100% ('+data.total+'/'+data.total+'), done.';
  const body = label(x,45,'$',18,red,true)+label(x+20,45,'git push origin main',18,white,true)+
    label(x,73,status,small?16:15,light)+
    seq(n,i=>anim('push',i*.032,box(x+i*13.7,91,12.1,12,i>=n*.78?'#f04d5b':'#df0011',1.8)))+
    label(small?x:673,101+y,'Everything up-to-date',small?14:12.5,bright);
  panel(small?'push-sm':'push','git push origin main • '+status+' Everything up-to-date',small?520:880,small?147:137,body);
}

for (const small of [false,true]) {
  banner(small);
  about(small);
  stack(small);
  charts(small);
  streak(small);
  panel(small?'projects-sm':'projects','Projects',small?520:880,64,heading('projects','gh repo list',small?22:30,38));
  projects.forEach((p,i)=>project(p,i,small));
  footer(small);
}
panel('github','GitHub',211,64,move(60,19,githubMark,.93)+label(93,37,'GitHub',16,white,true)
  +seq(7,i=>box(94+i*7,44,5,2.8,red,.4,`class="tick" style="animation-delay:-${i*.11}s"`)));

// GitHub renders local SVG files as images. Keep the actual links in the README.
function picture(name,alt,width='100%') {
  return `<picture><source media="(max-width: 600px)" srcset="./assets/${name}-sm.svg"><img src="./assets/${name}.svg" width="${width}" alt="${esc(alt)}"></picture>`;
}
const section = content=>'<p align="center">\n  '+content+'\n</p>';
const link = (dest,content)=>`<a href="${dest}">${content}</a>`;
const sections=[
  picture('hero',cfg.name+' — '+cfg.role),
  picture('about','About '+cfg.username+' and recent projects'),
  picture('stack',cfg.stack.join(' · ')),
  picture('stats','Commits, pull requests, issues, stars, repositories and language breakdown'),
  picture('streak','Contribution calendar and streaks'),
  link(url+'?tab=repositories',picture('projects','Browse projects'))
];
for(let i=0;i<projects.length;i+=2) {
  const row = projects.slice(i,i+2).map((p,j)=>
    link(url+'/'+encodeURIComponent(p.name),picture('repo-'+(i+j+1),p.name+' — '+p.description,'49%')));
  sections.push(row.join('\n  '));
}
sections.push(link(url,`<img src="./assets/github.svg" width="24%" alt="Visit ${esc(cfg.username)} on GitHub">`));
sections.push(picture('push','git push origin main — Everything up-to-date'));
const readme=sections.map(section).join('\n\n')+'\n';
mkdirSync(new URL('assets/',root),{recursive:true});
for(const [file,svg] of files) writeFileSync(new URL(file,root),svg);
if (process.argv.includes('--readme')) writeFileSync(new URL('README.md',root),readme);
console.log('Built '+files.size+' SVGs from '+(live?'GitHub':'the offline snapshot')+'.');
