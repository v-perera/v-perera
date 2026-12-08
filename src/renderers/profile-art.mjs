const palettes = {
  dark: { bg: '#08131c', panel: '#102633', raised: '#183846', line: '#285260', ink: '#e7edf5', muted: '#9db0bd', cyan: '#50d5f4', blue: '#527cf5', warm: '#e5b477', terrain: '#173442', deep: '#0a1a24' },
  light: { bg: '#edf3f2', panel: '#dce9e7', raised: '#c7dcd9', line: '#a7c3c2', ink: '#152c39', muted: '#526a75', cyan: '#087c8d', blue: '#4168cb', warm: '#986b36', terrain: '#cfdfdc', deep: '#f7faf9' },
};

const projects = {
  portfolio: {
    title: 'VIRUNA/ Portfolio',
    desc: 'A conceptual portfolio environment: a crafted editorial surface framed by orbit lines, layered case-study panels and a luminous horizon.',
    artwork: p => `
      <path d="M235 178 366 61l123 106-87 30Z" fill="${p.deep}" stroke="${p.line}" stroke-width="1.2"/>
      <path d="M238 173 365 64l119 102-88 25Z" fill="url(#horizon)"/>
      <path d="m238 173 65-56 23 21 20-12 42 44-1 19Z" fill="${p.terrain}"/>
      <path d="m308 147 39-36 21 22 14-10 45 42-40 25Z" fill="${p.raised}" opacity=".76"/>
      <path d="M245 169 366 66m-93 113 113-97m-88 100 105-90" fill="none" stroke="${p.ink}" stroke-opacity=".16" stroke-width=".8"/>
      <path d="M230 181 367 57l130 110-96 37Z" fill="none" stroke="${p.cyan}" stroke-opacity=".72" stroke-width="1.1"/>
      <path d="M252 166h188m-15 13h50" stroke="${p.ink}" stroke-opacity=".43" stroke-width="1"/>
      <path d="M267 174 367 83l100 84" fill="none" stroke="${p.cyan}" stroke-opacity=".5" stroke-width=".7"/>
      <g transform="translate(346 36) skewY(-5)">
        <rect x="0" y="0" width="255" height="148" rx="5" fill="${p.deep}" stroke="${p.cyan}" stroke-opacity=".76" stroke-width="1.4"/>
        <path d="M0 19h255" stroke="${p.line}"/><circle cx="12" cy="10" r="2" fill="${p.warm}"/><circle cx="21" cy="10" r="2" fill="${p.cyan}" opacity=".8"/><path d="M37 10h58" stroke="${p.line}" stroke-width="2"/>
        <rect x="13" y="30" width="139" height="70" rx="2" fill="url(#screen)"/>
        <path d="m13 91 38-29 17 12 24-26 60 52Z" fill="${p.raised}"/><path d="m13 93 39-22 18 11 26-15 56 35H13Z" fill="${p.terrain}"/>
        <circle cx="125" cy="48" r="10" fill="${p.warm}" opacity=".84"/>
        <path d="M13 110h139m-139 7h92m-92 7h118" stroke="${p.line}" stroke-width="2"/>
        <rect x="166" y="30" width="75" height="107" rx="2" fill="${p.panel}" stroke="${p.line}"/>
        <path d="M176 41h54m-54 6h38M176 66h52m-52 6h40m-40 6h48m-48 23h52" stroke="${p.line}" stroke-width="2"/>
        <rect x="176" y="87" width="52" height="27" rx="1" fill="${p.raised}"/><path d="m179 108 13-12 8 6 8-9 17 17Z" fill="${p.cyan}" opacity=".6"/>
      </g>
      <g fill="none" stroke="${p.cyan}" stroke-opacity=".65"><ellipse cx="308" cy="104" rx="50" ry="19" transform="rotate(-29 308 104)"/><ellipse cx="308" cy="104" rx="62" ry="26" transform="rotate(-29 308 104)" stroke-dasharray="2 5"/></g>
      <circle cx="265" cy="128" r="3" fill="${p.warm}"/><circle cx="352" cy="77" r="2.5" fill="${p.cyan}"/>
      <path d="M246 188h353" stroke="${p.cyan}" stroke-opacity=".35"/>
    `,
  },
  landslide: {
    title: 'IoT Landslide Early Warning',
    desc: 'A conceptual environmental-monitoring scene with layered terrain, a sensor station, solar power, rainfall traces and a community signal path.',
    artwork: p => `
      <path d="M164 181 244 99l48 37 76-85 64 54 61-59 94 69v72Z" fill="${p.deep}"/>
      <path d="m164 181 80-82 48 37 76-85 64 54 61-59 94 69v66Z" fill="url(#ridge)"/>
      <path d="m164 181 80-82 48 37-29 34-37-21-42 41Z" fill="${p.terrain}"/>
      <path d="m298 136 70-85 64 54-33 29-34-17-29 34Z" fill="${p.raised}" opacity=".9"/>
      <path d="m432 105 61-59 94 69v26l-49-30-38 19-29-21-27 25Z" fill="${p.terrain}"/>
      <g fill="none" stroke="${p.cyan}" stroke-opacity=".48" stroke-width="1"><path d="M176 169q56-30 97-11t91-11q47-26 98-8t102-5"/><path d="M185 177q49-24 87-8t89-10q46-23 100-6t97-3"/><path d="M195 184q44-17 79-5t86-9q47-19 102-4t86-2"/><path d="m265 137 10 9m-7-19 14 14m123-65 16 14m-7-25 22 19m105 25 14 11" stroke="${p.ink}" stroke-opacity=".45"/></g>
      <path d="M185 185h389" stroke="${p.cyan}" stroke-opacity=".65"/>
      <path d="M382 176V105l24-14 24 14v71Z" fill="${p.panel}" stroke="${p.cyan}" stroke-width="1.4"/>
      <path d="m382 105 24-14 24 14-24 15Z" fill="${p.raised}" stroke="${p.cyan}" stroke-width="1"/>
      <path d="M390 119v54m32-53v53M398 126h16m-16 7h16" stroke="${p.line}" stroke-width="1.2"/>
      <circle cx="406" cy="145" r="4" fill="${p.warm}"/><path d="M406 145v12" stroke="${p.warm}" stroke-width="1.3"/>
      <path d="M403 91V72m0 0h45l-6 20h-39Z" fill="${p.blue}" stroke="${p.ink}" stroke-opacity=".6"/><path d="M411 73v18m11-18v18m11-18v18m-31-9h40" stroke="${p.ink}" stroke-opacity=".42" stroke-width=".8"/>
      <path d="M430 119q24 11 0 23m7-32q39 20 0 42m8-52q54 30 0 62" fill="none" stroke="${p.cyan}" stroke-opacity=".75" stroke-width="1.3"/>
      <path d="M241 166v-25m0 0-16 17m16-17 17 17m-17 8v18" fill="none" stroke="${p.warm}" stroke-width="1.5"/><circle cx="241" cy="135" r="3" fill="${p.warm}"/>
      <path d="M490 171h85l-28-18h-58Z" fill="${p.panel}" stroke="${p.line}"/><path d="M512 153v-28h39v28m-31-20h23m-23 6h23" fill="none" stroke="${p.line}"/><circle cx="546" cy="133" r="4" fill="${p.cyan}"/>
      <path d="M171 190h429" stroke="${p.line}" stroke-opacity=".55"/>
    `,
  },
  studio: {
    title: 'VIRUNA Design Studio',
    desc: 'A conceptual design-engineering workbench connecting visual systems, frontend implementation, motion studies and quality review.',
    artwork: p => `
      <path d="M208 177 398 51l168 95-190 74Z" fill="${p.deep}" stroke="${p.line}" stroke-width="1.2"/>
      <path d="M222 169 398 57l152 87-175 69Z" fill="url(#bench)"/>
      <path d="M222 169 398 57m-143 121L431 77m-111 110L461 94m-80 87 103-66" stroke="${p.line}" stroke-opacity=".35" stroke-width=".8"/>
      <path d="m256 157 81-52 61 35-81 52Z" fill="${p.panel}" stroke="${p.cyan}" stroke-opacity=".7"/>
      <path d="m269 155 68-43 43 25-68 44Z" fill="${p.deep}"/>
      <path d="m281 153 14-9 13 7-14 9Zm22-14 14-9 13 7-14 9Zm22-14 14-9 13 7-14 9Z" fill="${p.cyan}" opacity=".72"/>
      <path d="m285 164 40-25m-29 32 40-25m-29 32 39-25" stroke="${p.ink}" stroke-opacity=".28" stroke-width="1"/>
      <g transform="translate(350 42) skewY(-8)">
        <rect width="178" height="78" rx="3" fill="${p.deep}" stroke="${p.cyan}" stroke-opacity=".72"/>
        <path d="M0 14h178M13 26v42" stroke="${p.line}"/>
        <circle cx="8" cy="7" r="1.5" fill="${p.warm}"/><circle cx="15" cy="7" r="1.5" fill="${p.cyan}"/>
        <path d="M22 24h53m-53 7h81m-81 7h36m-36 7h74m-74 7h58" stroke="${p.line}" stroke-width="2"/>
        <path d="M92 25c18 0 12 25 30 25s14-24 30-24m-59 7c18 0 12 25 30 25s14-24 30-24" fill="none" stroke="${p.cyan}" stroke-width="1.3"/>
        <circle cx="122" cy="50" r="3" fill="${p.warm}"/>
      </g>
      <g transform="translate(486 118)">
        <path d="M0 7 52-15l61 35-53 25Z" fill="${p.panel}" stroke="${p.line}"/>
        <path d="m15 8 35-14 44 25-36 16Z" fill="${p.raised}"/>
        <path d="m27 8 13-7 13 8-13 7Zm22 12 13-7 13 8-13 7Zm21-11 13-7 13 8-13 7Z" fill="${p.cyan}" opacity=".75"/>
      </g>
      <path d="M216 180 399 66l163 91-187 73Z" fill="none" stroke="${p.cyan}" stroke-opacity=".38"/>
      <path d="M248 190h331m-298 8h251" stroke="${p.line}" stroke-opacity=".5"/>
      <path d="M240 149 203 127m360-12 39-22" stroke="${p.cyan}" stroke-opacity=".58" stroke-dasharray="2 5"/>
      <circle cx="203" cy="127" r="3" fill="${p.warm}"/><circle cx="602" cy="93" r="3" fill="${p.cyan}"/>
    `,
  },
  robotics: {
    title: 'Robotics and Physical AI',
    desc: 'Concept art for robotics and physical-computing exploration, not a completed project or hardware claim.',
    artwork: p => `
      <path d="M235 176 403 90l115 67-166 46Z" fill="${p.panel}" stroke="${p.line}"/>
      <path d="M249 174 403 96l98 58-151 42Z" fill="${p.deep}"/>
      <path d="M262 169 404 98m-114 79 142-72m-112 77 142-72m-108 79 137-69" stroke="${p.line}" stroke-opacity=".42" stroke-width=".8"/>
      <path d="M365 157 382 99l30-15 21 12 33-27 21 12-39 41-25 7-13 51Z" fill="${p.raised}" stroke="${p.cyan}" stroke-width="1.2"/>
      <path d="m412 84 21 12-3 30-23-13Z" fill="${p.panel}" stroke="${p.cyan}"/><path d="m432 96 33-27 21 12-39 41-17 4Z" fill="${p.panel}" stroke="${p.cyan}"/>
      <circle cx="382" cy="99" r="8" fill="${p.deep}" stroke="${p.warm}" stroke-width="2"/><circle cx="465" cy="70" r="7" fill="${p.deep}" stroke="${p.warm}" stroke-width="2"/>
      <path d="m482 81 16 5-15 20-12-7Z" fill="${p.cyan}" stroke="${p.ink}" stroke-opacity=".65"/>
      <path d="M363 154v19m0-7h55" stroke="${p.warm}" stroke-width="1.5"/>
      <rect x="524" y="102" width="60" height="55" rx="3" fill="${p.deep}" stroke="${p.cyan}" stroke-width="1.2"/><path d="M533 111h17v14h-17zm25 0h17m-17 7h17m-42 15h42m-42 7h23" fill="none" stroke="${p.line}" stroke-width="1.3"/><circle cx="541" cy="119" r="2" fill="${p.cyan}"/><circle cx="571" cy="146" r="2" fill="${p.warm}"/>
      <path d="M500 120q17 11 0 22m6-30q29 19 0 38m7-46q42 27 0 54" fill="none" stroke="${p.cyan}" stroke-opacity=".7"/>
      <path d="M213 186h389" stroke="${p.cyan}" stroke-opacity=".44"/>
    `,
  },
};

const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');

export function renderProjectModule(name, theme = 'dark') {
  const project = projects[name], p = palettes[theme];
  if (!project || !p) throw new Error('Unknown project module or theme.');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="220" viewBox="0 0 640 220" role="img" aria-labelledby="title desc" data-theme="${theme}">
<title id="title">${esc(project.title)} — conceptual illustration</title><desc id="desc">${esc(project.desc)} The image is original identity artwork, not project evidence.</desc>
<defs>
  <linearGradient id="surface" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p.bg}"/><stop offset="1" stop-color="${p.panel}"/></linearGradient>
  <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p.blue}" stop-opacity=".68"/><stop offset=".56" stop-color="${p.cyan}" stop-opacity=".3"/><stop offset="1" stop-color="${p.panel}"/></linearGradient>
  <linearGradient id="horizon" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${p.blue}" stop-opacity=".46"/><stop offset="1" stop-color="${p.panel}" stop-opacity=".18"/></linearGradient>
  <linearGradient id="ridge" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p.blue}" stop-opacity=".45"/><stop offset=".58" stop-color="${p.panel}"/><stop offset="1" stop-color="${p.deep}"/></linearGradient>
  <linearGradient id="bench" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p.blue}" stop-opacity=".21"/><stop offset="1" stop-color="${p.panel}"/></linearGradient>
  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="${p.line}" stroke-opacity=".22" stroke-width=".7"/></pattern>
  <radialGradient id="light"><stop stop-color="${p.cyan}" stop-opacity=".16"/><stop offset="1" stop-color="${p.cyan}" stop-opacity="0"/></radialGradient>
  <filter id="soft-shadow" x="-20%" y="-30%" width="150%" height="180%"><feGaussianBlur stdDeviation="7"/></filter>
</defs>
<rect width="640" height="220" rx="8" fill="url(#surface)"/><rect width="640" height="220" rx="8" fill="url(#grid)"/>
<ellipse cx="420" cy="150" rx="260" ry="105" fill="url(#light)"/><ellipse cx="433" cy="197" rx="205" ry="13" fill="${p.deep}" opacity=".65" filter="url(#soft-shadow)"/>
<path d="M18 13h604v194H18z" fill="none" stroke="${p.line}" stroke-opacity=".48"/><path d="M18 18h18m568 0h18M18 202h18m568 0h18" stroke="${p.cyan}" stroke-opacity=".64"/>
${project.artwork(p).trim()}
<path d="M18 212H622" stroke="${p.line}" stroke-opacity=".5"/>
</svg>`;
}

const iconArt = {
  'software-systems': `<path d="m12 25 27-14 29 14-29 15Z" fill="url(#tile)" stroke="currentColor"/><path d="m12 38 27 15 29-15M12 50l27 15 29-15" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="m25 25 14 8 15-8M39 18v15" fill="none" stroke="currentColor" stroke-opacity=".72"/><circle cx="39" cy="39" r="31" fill="none" stroke="currentColor" stroke-opacity=".22" stroke-dasharray="2 5"/>`,
  'creative-web': `<rect x="9" y="12" width="62" height="48" rx="4" fill="url(#tile)" stroke="currentColor"/><path d="M9 23h62" stroke="currentColor"/><circle cx="16" cy="18" r="1.5" fill="currentColor"/><circle cx="22" cy="18" r="1.5" fill="currentColor" opacity=".65"/><path d="m29 35-7 7 7 7m21-14 7 7-7 7m-5-19-7 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 68h32m-16-8v8" stroke="currentColor" stroke-width="2.4"/><path d="M15 29h50" stroke="currentColor" stroke-opacity=".26" stroke-dasharray="2 4"/>`,
  'robotics-embedded': `<path d="M12 57 39 68 68 54 41 43Z" fill="url(#tile)" stroke="currentColor"/><path d="m27 51 7-20 10-5 9 5 11-10 7 5-14 15-9 4-5 17" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="34" cy="31" r="5" fill="var(--icon-bg)" stroke="currentColor" stroke-width="2.4"/><circle cx="53" cy="31" r="4.5" fill="var(--icon-bg)" stroke="currentColor" stroke-width="2.4"/><path d="m59 24 7-4 5 3-7 8Z" fill="currentColor"/><path d="M19 15h14m-7-7v14m34 34q8-5 0-10m4 14q14-9 0-18" fill="none" stroke="currentColor" stroke-opacity=".66" stroke-width="1.6"/>`,
  'ai-workflows': `<path d="M39 10 63 24v30L39 68 15 54V24Z" fill="url(#tile)" stroke="currentColor"/><g fill="var(--icon-bg)" stroke="currentColor" stroke-width="2"><circle cx="39" cy="22" r="5"/><circle cx="25" cy="42" r="5"/><circle cx="53" cy="42" r="5"/><circle cx="39" cy="58" r="5"/></g><path d="m36 26-8 12m16-12 8 12m-23 5h19m-11 5v7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M39 5v4m30 19 4-2m-4 27 4 2M9 28l-4-2m4 27-4 2" stroke="currentColor" stroke-width="1.5"/>`,
};

export function renderCapabilityIcon(name, theme = 'dark') {
  const p = palettes[theme], art = iconArt[name];
  if (!p || !art) throw new Error('Unknown capability icon or theme.');
  const themedArt = art.replaceAll('currentColor', p.cyan).replaceAll('var(--icon-bg)', p.bg);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80" role="img" aria-label="${name.replaceAll('-', ' ')} capability illustration" data-theme="${theme}"><defs><linearGradient id="tile" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p.cyan}" stop-opacity=".22"/><stop offset="1" stop-color="${p.blue}" stop-opacity=".1"/></linearGradient></defs><rect x="2" y="2" width="76" height="76" rx="13" fill="${p.bg}" stroke="${p.line}"/><path d="M8 15V8h7m50 0h7v7M8 65v7h7m50 0h7v-7" fill="none" stroke="${p.cyan}" stroke-opacity=".58"/>${themedArt}</svg>`;
}

export function renderAvatarProposal(kind) {
  const start = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-labelledby="title desc"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#080d14"/><stop offset="1" stop-color="#122735"/></linearGradient><radialGradient id="halo"><stop stop-color="#50d5f4" stop-opacity=".22"/><stop offset="1" stop-color="#50d5f4" stop-opacity="0"/></radialGradient></defs><rect width="512" height="512" rx="256" fill="url(#bg)"/><circle cx="256" cy="256" r="220" fill="url(#halo)"/><circle cx="256" cy="256" r="215" fill="none" stroke="#2b5360" stroke-width="2"/>`;
  const end = `<circle cx="256" cy="256" r="194" fill="none" stroke="#50d5f4" stroke-opacity=".42" stroke-width="1.5"/></svg>`;
  const art = {
    monogram: `<title id="title">VIRUNA monogram avatar proposal</title><desc id="desc">Premium geometric V slash monogram. Proposal only; no profile settings were changed.</desc><path d="M127 151h57l70 184 70-184h59L278 365h-49z" fill="#e7edf5"/><path d="M358 365l52-214h46l-52 214z" fill="#50d5f4"/><path d="M91 405h330" stroke="#50d5f4" stroke-opacity=".55" stroke-width="2"/>`,
    signal: `<title id="title">VIRUNA signal mark avatar proposal</title><desc id="desc">Orbital circuit mark with a central V geometry. Proposal only; no profile settings were changed.</desc><path d="M256 115v64m0 154v64M115 256h64m154 0h64M158 158l45 45m106 106 45 45m0-196-45 45m-106 106-45 45" stroke="#50d5f4" stroke-width="4" stroke-linecap="round"/><path d="M180 196h42l34 88 34-88h42l-57 132h-38z" fill="#e7edf5"/><path d="M330 328l26-132h31l-26 132z" fill="#50d5f4"/><circle cx="256" cy="256" r="145" fill="none" stroke="#527cf5" stroke-width="2" stroke-dasharray="4 12"/>`,
    personal: `<title id="title">Abstract developer identity avatar proposal</title><desc id="desc">Stylized non-likeness portrait built from abstract geometric shapes. Proposal only; not a depiction of the account owner and no profile settings were changed.</desc><path d="M155 363c11-65 49-100 101-100s90 35 101 100" fill="#122d3a" stroke="#50d5f4" stroke-width="3"/><path d="M190 218c0-58 29-91 66-91s66 33 66 91c0 45-29 83-66 83s-66-38-66-83" fill="#e7edf5"/><path d="M193 206c7-55 31-81 72-81 31 0 55 23 61 63-21-7-37-20-49-39-18 24-43 42-84 57" fill="#152c39"/><circle cx="234" cy="220" r="5" fill="#152c39"/><circle cx="279" cy="220" r="5" fill="#152c39"/><path d="M239 251q18 13 36 0" fill="none" stroke="#087c8d" stroke-width="4" stroke-linecap="round"/><path d="M355 151l35 35-35 35" fill="none" stroke="#50d5f4" stroke-width="4"/>`,
  }[kind];
  if (!art) throw new Error('Unknown avatar proposal.');
  return `${start}${art}${end}`;
}

export function renderFooter(theme = 'dark') {
  const p = palettes[theme];
  if (!p) throw new Error('Theme must be dark or light.');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="56" viewBox="0 0 1200 56" role="img" aria-labelledby="title desc" data-theme="${theme}"><title id="title">VIRUNA/ footer mark</title><desc id="desc">Build, experiment, evolve.</desc><path d="M0 1H1200M0 53H1200" stroke="${p.line}" stroke-width="1"/><path d="M2 27l12-11h11L13 27l12 11H14z" fill="${p.cyan}"/><text x="42" y="32" fill="${p.ink}" font-family="system-ui,Segoe UI,sans-serif" font-size="19" font-weight="800" letter-spacing="2">VIRUNA<tspan fill="${p.cyan}">/</tspan></text><path d="M172 14v28" stroke="${p.line}"/><text x="194" y="32" fill="${p.muted}" font-family="ui-monospace,Consolas,monospace" font-size="11" letter-spacing="2">BUILD · EXPERIMENT · EVOLVE</text><path d="M1147 27h35" stroke="${p.cyan}" stroke-width="2"/><circle cx="1140" cy="27" r="3" fill="${p.cyan}"/></svg>`;
}

export const projectModuleNames = Object.freeze(Object.keys(projects));
export const capabilityIconNames = Object.freeze(Object.keys(iconArt));
export const avatarProposalNames = Object.freeze(['monogram', 'signal', 'personal']);
