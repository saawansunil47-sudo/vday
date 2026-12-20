// One self-contained illustration powers both the live bouquet and its PNG.
(() => {
  const stage = document.getElementById('bouquet-stage');
  const status = document.getElementById('bouquet-status');
  const save = document.getElementById('bouquet-save');
  const undo = document.getElementById('bouquet-undo');
  const clear = document.getElementById('bouquet-clear');
  const flowers = [];
  const names = ['rose', 'sunflower', 'tulip', 'daisy', 'hyacinth', 'hibiscus', 'stargazer lily', 'chrysanthemum'];
  const palettes = [
    ['#f7b5bc', '#b64f6a'], ['#ffe3a0', '#d89a39'],
    ['#f8b6ae', '#cc6879'], ['#fffdf0', '#d9d4b6'],
    ['#d7c4ec', '#9074b2'], ['#f7a7aa', '#c15371'],
    ['#fff7ef', '#b52c68'], ['#f5c7c7', '#c0788d']
  ];
  function definitions(prefix) {
    return `<defs>${palettes.map(([light, dark], i) => `<radialGradient id="${prefix}-petal-${i}" cx="35%" cy="20%" r="85%"><stop stop-color="${light}"/><stop offset=".62" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></radialGradient>`).join('')}
      <radialGradient id="${prefix}-stargazer" cx="48%" cy="85%" r="83%"><stop stop-color="#a5235d"/><stop offset=".38" stop-color="#d74581"/><stop offset=".72" stop-color="#ed98b1"/><stop offset=".93" stop-color="#fff3e9"/><stop offset="1" stop-color="#fffaf0"/></radialGradient>
      <linearGradient id="${prefix}-paper" x2="1" y2="1"><stop stop-color="#fff6e6"/><stop offset=".5" stop-color="#f0dfc7"/><stop offset="1" stop-color="#d8ba9f"/></linearGradient>
      <linearGradient id="${prefix}-fold"><stop stop-color="#dbc0ad"/><stop offset=".5" stop-color="#fff1de"/><stop offset="1" stop-color="#ead1bb"/></linearGradient>
      <linearGradient id="${prefix}-ribbon" x2="0" y2="1"><stop stop-color="#b05d76"/><stop offset=".5" stop-color="#803d58"/><stop offset="1" stop-color="#a6556e"/></linearGradient>
    </defs>`;
  }
  function bloom(type, prefix) {
    const fill = `url(#${prefix}-petal-${type})`;
    const edge = palettes[type][1];
    const petal = (d, angle, extra = '') => `<path d="${d}" transform="rotate(${angle})" fill="${fill}" stroke="${edge}" stroke-opacity=".3" stroke-width=".75" ${extra}/>`;
    let art = '';
    if (type === 0) {
      for (let layer = 0; layer < 3; layer++) {
        const scale = 1 - layer * .25;
        art += `<g transform="scale(${scale})">`;
        for (let n = 0; n < 7; n++) {
          const angle = n * 51.43 + layer * 27;
          art += petal('M-8 14 C-44 16-61-15-41-35 C-24-54 7-43 19-26 Q36-3 6 20Z', angle);
          art += `<g transform="rotate(${angle})" fill="none"><path d="M-40-31Q-23-48 1-34Q12-28 14-18" stroke="#ffe4df" stroke-width="1.6" opacity=".7"/><path d="M-34 5Q-20 15-3 8M-41-23Q-31-5-16 1M-26-34Q-18-18-7-12" stroke="#a64b68" stroke-width=".65" opacity=".24"/></g>`;
        }
        art += '</g>';
      }
      art += '<path d="M-10 2Q-13-14 3-12Q18-5 5 7Q-5 13-7 2Q-6-5 3-2" fill="none" stroke="#a74d65" stroke-width="2"/>';
    } else if (type === 2) {
      art += petal('M0 28C-41 17-42-25-28-49Q-9-33 0-19Q14-41 31-46C42-15 33 21 0 28Z', -7);
      art += petal('M0 28C-28 4-19-29-3-52C21-32 25 8 0 28Z', 5);
      art += '<path d="M-2 22Q-13-4-7-31M5 22Q19 3 23-21" stroke="#fce4cf" fill="none" stroke-opacity=".65"/>';
      for (let n = -2; n <= 2; n++) art += `<path d="M${n*2} 20Q${n*8} -5 ${n*4-1} -38" stroke="${n%2 ? '#b95b76' : '#ffe0cf'}" stroke-width=".8" fill="none" opacity=".4"/>`;
    } else if (type === 4) {
      for (let row = 0; row < 5; row++) {
        for (let n = 0; n < (row ? 3 : 1); n++) {
          const x = row ? (n - 1) * (12 + row * 2) : 0;
          art += `<g transform="translate(${x} ${-58 + row * 19}) scale(.22)">`;
          for (let p = 0; p < 5; p++) {
            art += petal('M0 5Q-29-18-11-42Q0-32 12-43Q29-16 0 5Z', p * 72);
            art += `<path d="M0 0Q-4-16 0-31" transform="rotate(${p*72})" stroke="#faf0ff" stroke-width="2" opacity=".6" fill="none"/>`;
          }
          art += '<circle r="5" fill="#f8e5be"/></g>';
        }
      }
    } else if (type === 6) {
      // Three narrower outer tepals, then three broader inner petals.
      for (const n of [0,2,4,1,3,5]) {
        art += `<g transform="rotate(${n*60+13}) scale(${n%2 ? 1 : .83} 1)">
          <path d="M0 9C-17-7-31-26-23-43Q-18-55-5-69Q-3-60 6-55C30-40 23-16 0 9Z" fill="url(#${prefix}-stargazer)" stroke="#fff0e6" stroke-width="1.6"/>
          <path d="M0 5Q-3-25-5-62" stroke="#ffe6c8" stroke-width="1.2" fill="none"/>
          <g stroke="#a12d63" stroke-width=".6" fill="none" opacity=".35"><path d="M-2-8Q-14-23-18-40M-3-20Q-14-37-11-50M1-9Q15-23 16-37M-2-26Q9-40 4-51"/></g>`;
        for (let dot = 0; dot < 22; dot++) {
          const y = -11 - (dot * 7 % 34);
          const side = dot % 2 ? 1 : -1;
          const x = side * (3 + (dot * 11 % 12));
          art += `<ellipse cx="${x}" cy="${y}" rx="${.65+(dot%3)*.22}" ry="${.9+(dot%4)*.25}" transform="rotate(${side*18} ${x} ${y})" fill="#91234e" opacity=".72"/>`;
        }
        art += '<path d="M-5-69Q-3-60 6-55Q-2-57-9-57" fill="#fff8f0" opacity=".8"/></g>';
      }
      art += '<ellipse cx="0" cy="2" rx="5" ry="7" fill="#b5ba76"/>';
      for (let n = 0; n < 6; n++) art += `<g transform="rotate(${n * 44 - 105})"><path d="M0 6Q9-10 5-32" stroke="#fff0ca" fill="none" stroke-width="1.7"/><ellipse cx="5" cy="-32" rx="2.7" ry="6.5" transform="rotate(28 5 -32)" fill="#94502e"/><path d="M4-36L6-29" stroke="#d29146" stroke-width="1"/></g>`;
      art += '<path d="M0 5Q-11-17-13-28" fill="none" stroke="#a8b77b" stroke-width="2"/><circle cx="-13" cy="-28" r="3" fill="#a6aa65"/>';
    } else {
      const count = type === 1 ? 17 : type === 3 ? 14 : type === 5 ? 5 : 22;
      const layers = type === 7 ? 4 : type === 1 ? 2 : 1;
      for (let layer = 0; layer < layers; layer++) {
        art += `<g transform="scale(${1 - layer * .19})">`;
        for (let n = 0; n < count; n++) {
          const angle = n * 360 / count + layer * 13;
          const d = type === 5 ? 'M0 9C-22 6-50-18-35-42Q-16-60 8-43C27-32 21-9 0 9Z'
            : type === 7 ? 'M0 4C-10-13-15-42-4-55Q7-43 8-23Q10-7 0 4Z'
            : 'M0 5C-13-9-17-40-5-52Q9-56 11-38Q12-13 0 5Z';
          art += petal(d, angle, `opacity="${.88 + (n % 3) * .06}"`);
          const veins = type === 5 ? 'M0 2Q-14-20-27-37M-1-1Q-4-26 3-36M-7-9Q-27-17-34-30'
            : type === 7 ? 'M0 0Q-6-24-4-48' : 'M0-5Q-5-28-4-46M3-13Q6-30 2-43';
          art += `<path d="${veins}" transform="rotate(${angle})" fill="none" stroke="${type===3 ? '#b9b59c' : edge}" stroke-width="${type===7 ? .7 : .6}" opacity=".35"/>`;
          if (type===7) art += `<path d="M-5-46Q-5-53-4-55Q1-49 2-44" transform="rotate(${angle})" fill="none" stroke="#ffe7dc" stroke-width="1.2" opacity=".7"/>`;
        }
        art += '</g>';
      }
      if (type === 5) art += '<path d="M0 2Q13-19 32-31" fill="none" stroke="#e9c16c" stroke-width="3"/><g fill="#e3b359"><circle cx="32" cy="-31" r="4"/><circle cx="27" cy="-35" r="2.5"/><circle cx="35" cy="-26" r="2.5"/></g>';
      else {
        const radius = type === 1 ? 20 : type === 7 ? 7 : 12;
        art += `<circle r="${radius}" fill="${type === 1 ? '#70503d' : '#d8ac51'}"/>`;
        const seeds = type === 1 ? 110 : 48;
        for (let n = 0; n < seeds; n++) {
          const a = n * 2.4, r = Math.sqrt(n / seeds) * radius * .94;
          art += `<ellipse cx="${Math.cos(a) * r}" cy="${Math.sin(a) * r}" rx="${type===1 ? .65 : .8}" ry="1" fill="${type === 1 ? '#d5b37c' : '#fff0b0'}" opacity=".8"/>`;
        }
      }
    }
    return art;
  }
  function leaf(x, y, angle, scale = 1) {
    return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})"><path d="M0 0C-27-3-34-28-20-48C0-39 13-19 0 0Z" fill="#77957a"/><path d="M0 0Q-15-24-20-44" stroke="#d4dfb5" stroke-width="1" fill="none" opacity=".6"/></g>`;
  }
  function stem(x, y, index) {
    const bend = (x - 300) * .48;
    return `<path d="M${292 + index * 2} 510Q${300 + bend} 365 ${x} ${y}" fill="none" stroke="#52795b" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M${292 + index * 2 + 1} 510Q${302 + bend} 365 ${x + 1} ${y}" fill="none" stroke="#a9b894" stroke-width="1"/>
      ${leaf(x * .65 + 105, y * .58 + 162, index % 2 ? 53 : -48, .8)}`;
  }
  function illustration() {
    const prefix = 'arrangement';
    // Added stems fill a rounded canopy; their bases all meet inside the ribbon.
    const positions = [[300,213,-8],[238,245,-19],[366,238,17],[265,155,-12],[343,162,12],[190,198,-23],[410,196,24],[282,292,-8],[347,293,15]];
    const arranged = flowers.map((type, i) => ({type, i, p:positions[i]}));
    const back = '<path d="M136 272L230 251L307 311L386 246L462 278L345 581Q300 603 258 577Z" fill="#e9d8c6" stroke="#ceb49b" stroke-width="1"/><path d="M155 264L235 271L300 334L379 265L444 271L344 553L266 558Z" fill="#fff8e9" opacity=".8"/>';
    const greenery = flowers.length ? [
      '<path d="M300 490Q158 284 167 179M300 490Q435 304 444 207" stroke="#7d9577" stroke-width="2" fill="none"/>',
      ...[0,1,2,3].map(i => leaf(177+i*16,222+i*34,-40,.72)+leaf(434-i*16,250+i*31,66,.75)),
      '<g fill="#fff1d8">'+[0,1,2,3,4].map(i=>`<circle cx="${180+i*13}" cy="${162+(i%3)*20}" r="3.5"/><circle cx="${416+i*8}" cy="${178+(i%3)*23}" r="3"/>`).join('')+'</g>'
    ].join('') : '';
    const stems = arranged.map(({p,i}) => stem(p[0],p[1],i)).join('');
    const heads = arranged.slice().sort((a,b)=>a.p[1]-b.p[1]).map(({type,p,i})=>`<g class="bouquet-bloom" transform="translate(${p[0]} ${p[1]}) rotate(${p[2]}) scale(${type===4 ? 1.12 : .88 + (i%3)*.04})">${bloom(type,prefix)}</g>`).join('');
    const paper = `<path d="M136 285Q201 325 315 381L341 574Q307 595 264 579Z" fill="url(#${prefix}-paper)" stroke="#d0b49b" stroke-width="1"/>
      <path d="M462 284Q421 344 286 403L264 579Q309 598 345 579Z" fill="url(#${prefix}-fold)" stroke="#d0b49b" stroke-width="1"/>
      <path d="M136 285Q205 348 315 381L300 414Q215 363 136 285Z" fill="#fff8eb" opacity=".85"/>
      <path d="M462 284Q383 377 286 403L281 431Q382 390 462 284Z" fill="#f9ead7"/>
      <g stroke="#c5a58f" fill="none" stroke-width="1" opacity=".5"><path d="M180 345L277 545M420 351L331 552M301 418L309 571"/></g>
      <path d="M246 474Q301 488 358 473L353 490Q300 503 251 490Z" fill="url(#${prefix}-ribbon)"/>
      <path d="M299 486Q261 447 236 469Q227 495 292 492M306 486Q345 449 371 470Q376 496 311 493" fill="url(#${prefix}-ribbon)" stroke="#7d3c55" stroke-width="1.5"/>
      <path d="M296 492Q278 525 259 555L278 548L286 561Q295 525 305 496M307 494Q323 526 344 541L331 544L330 558Q309 533 301 499" fill="url(#${prefix}-ribbon)"/>
      <path d="M295 480Q303 476 311 482L309 499Q302 502 294 496Z" fill="#a75e76"/>
      <path d="M246 475Q260 470 289 487M318 488Q347 471 362 475" stroke="#d79aac" fill="none" opacity=".65"/>
      <g transform="translate(344 509) rotate(-12)"><path d="M-4-22Q-6-5 5 4" fill="none" stroke="#9b795d"/><rect width="63" height="35" rx="2" fill="#fff9ed" stroke="#d8c3ae"/><text x="31.5" y="22" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="13" fill="#865065">for you</text></g>`;
    const empty = flowers.length ? '' : '<text x="300" y="213" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-style="italic" fill="#e7d7c6">A little love, stem by stem.</text><text x="300" y="244" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="#c8bcad">choose your first flower above</text>';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 660" width="600" height="660" role="img" aria-label="${flowers.length ? 'A paper-wrapped bouquet of '+flowers.map(i=>names[i]).join(', ') : 'Empty wrapping paper, ready for your flowers'}">${definitions(prefix)}${back}${greenery}${stems}${heads}${paper}${empty}</svg>`;
  }
  function render() {
    stage.innerHTML = illustration();
    undo.disabled = clear.disabled = save.disabled = !flowers.length;
    document.querySelectorAll('[data-flower]').forEach(button => {
      const count = flowers.filter(i => i === Number(button.dataset.flower)).length;
      button.querySelector('.flower-count').textContent = count || '';
      button.setAttribute('aria-label', `Add a ${names[Number(button.dataset.flower)]}${count ? ', '+count+' in bouquet' : ''}`);
      button.disabled = flowers.length >= 9;
    });
    document.getElementById('bouquet-count').textContent = `${flowers.length} / 9 stems`;
  }
  document.querySelectorAll('[data-flower]').forEach(button => {
    const type = Number(button.dataset.flower), prefix = 'pick-'+type;
    button.querySelector('.flower-art').innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-75 -85 150 195" aria-hidden="true">${definitions(prefix)}<path d="M0 12Q-14 60 2 103" stroke="#77957a" stroke-width="3" fill="none"/>${leaf(-4,76,58,.65)}${bloom(type,prefix)}</svg>`;
    const count = document.createElement('span'); count.className = 'flower-count'; count.setAttribute('aria-hidden','true'); button.appendChild(count);
    button.addEventListener('click', () => {
      if (flowers.length >= 9) return;
      flowers.push(type); render();
      status.textContent = flowers.length === 9 ? 'Nine stems, all tied up with love.' : `One ${names[type]}, just for you.`;
    });
  });
  undo.addEventListener('click', () => { flowers.pop(); render(); status.textContent = 'One stem returned to the garden.'; });
  clear.addEventListener('click', () => { flowers.length = 0; render(); status.textContent = 'Ready for something new.'; });
  save.addEventListener('click', async () => {
    if (!flowers.length || save.disabled) return;
    save.disabled = true;
    let url;
    try {
      const svg = stage.querySelector('svg').cloneNode(true);
      // A cream card makes the exact transparent artwork easy to share.
      const background = document.createElementNS('http://www.w3.org/2000/svg','rect');
      background.setAttribute('width','600'); background.setAttribute('height','660'); background.setAttribute('fill','#f5eee4');
      svg.insertBefore(background, svg.firstChild);
      url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], {type:'image/svg+xml;charset=utf-8'}));
      const img = new Image();
      await new Promise((resolve,reject) => { img.onload=resolve; img.onerror=reject; img.src=url; });
      const canvas = document.createElement('canvas'); canvas.width=1200; canvas.height=1320;
      canvas.getContext('2d').drawImage(img,0,0,1200,1320);
      const blob = await new Promise(resolve => canvas.toBlob(resolve,'image/png'));
      if (!blob) throw new Error('Image export unavailable');
      const downloadURL = URL.createObjectURL(blob);
      const link=document.createElement('a'); link.href=downloadURL; link.download='a-bouquet-for-manda.png';
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(()=>URL.revokeObjectURL(downloadURL),60000);
      status.textContent='Your bouquet is ready to save ♡';
    } catch {
      status.textContent='Couldn’t save the bouquet this time. Please try again.';
    } finally {
      if(url) URL.revokeObjectURL(url);
      save.disabled = !flowers.length;
    }
  });
  render();
})();
