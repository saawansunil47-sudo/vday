// One self-contained illustration powers both the live bouquet and its PNG.
(() => {
  const stage = document.getElementById('bouquet-stage');
  const status = document.getElementById('bouquet-status');
  const save = document.getElementById('bouquet-save');
  const undo = document.getElementById('bouquet-undo');
  const clear = document.getElementById('bouquet-clear');
  const flowers = [];
  const names = ['rose', 'sunflower', 'tulip', 'daisy', 'hyacinth', 'hibiscus', 'stargazer lily', 'chrysanthemum'];
  const flowerAssets = names.map((_, i) => 'assets/flowers/flower-' + i + '.webp');
  const embeddedFlowers = new Map();
  async function embedFlower(path) {
    if (!embeddedFlowers.has(path)) {
      const request = fetch(path).then(response => {
        if (!response.ok) throw new Error('Flower could not load');
        return response.blob();
      }).then(blob => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      })).catch(error => { embeddedFlowers.delete(path); throw error; });
      embeddedFlowers.set(path, request);
    }
    return embeddedFlowers.get(path);
  }
  function definitions(prefix) {
    return `<defs>
      <linearGradient id="${prefix}-paper" x2="1" y2="1"><stop stop-color="#fff6e6"/><stop offset=".5" stop-color="#f0dfc7"/><stop offset="1" stop-color="#d8ba9f"/></linearGradient>
      <linearGradient id="${prefix}-fold"><stop stop-color="#dbc0ad"/><stop offset=".5" stop-color="#fff1de"/><stop offset="1" stop-color="#ead1bb"/></linearGradient>
      <linearGradient id="${prefix}-ribbon" x2="0" y2="1"><stop stop-color="#b05d76"/><stop offset=".5" stop-color="#803d58"/><stop offset="1" stop-color="#a6556e"/></linearGradient>
    </defs>`;
  }
  function bloom(type) {
    return `<image href="${flowerAssets[type]}" x="-68" y="-68" width="136" height="136" preserveAspectRatio="xMidYMid meet"/>`;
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
      status.textContent = 'Preparing your flowers…';
      await Promise.all([...svg.querySelectorAll('image')].map(async image => {
        image.setAttribute('href', await embedFlower(image.getAttribute('href')));
      }));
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
