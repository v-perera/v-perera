const palettes = {
  dark: { bg: '#0a1620', panel: '#10232f', line: '#285260', ink: '#e7edf5', muted: '#9db0bd', cyan: '#50d5f4', blue: '#527cf5', warm: '#dcae73', zero: '#09121a' },
  light: { bg: '#f4f7f6', panel: '#e7efed', line: '#b5cbc9', ink: '#152c39', muted: '#526a75', cyan: '#087c8d', blue: '#4168cb', warm: '#956a36', zero: '#ffffff' },
};

const projects = {
  portfolio: {
    label: '01 / PORTFOLIO SYSTEM', title: 'VIRUNA/ Portfolio',
    artwork: p => `<g fill="none" stroke="${p.cyan}" stroke-width="1.4"><path d="M331 52h248v120H331z"/><path d="M331 74h248M350 95h90m-90 12h120m-120 12h78"/><path d="M482 98h72v55h-72z" stroke="${p.blue}"/><circle cx="518" cy="126" r="17" stroke="${p.cyan}"/><path d="M508 126h20m-10-10v20"/></g><circle cx="536" cy="105" r="40" fill="${p.cyan}" opacity=".07"/><path d="M330 174h250" stroke="${p.line}"/>`,
  },
  landslide: {
    label: '02 / ENVIRONMENTAL SENSING', title: 'IoT Landslide Early Warning',
    artwork: p => `<path d="M318 171c45-14 59-67 108-65 35 2 50 31 78 24 27-7 42-52 83-50" fill="none" stroke="${p.cyan}" stroke-width="2"/><path d="M318 181c53-9 68-58 110-55 36 3 47 26 76 18 31-9 48-47 83-43M327 190c52-6 68-48 107-44 37 4 47 20 75 11 31-10 45-35 77-30" fill="none" stroke="${p.line}" stroke-width="1.3"/><path d="M440 67v53m-13 0h27l-13 23z" fill="${p.panel}" stroke="${p.cyan}" stroke-width="1.6"/><circle cx="440" cy="67" r="5" fill="${p.warm}"/><path d="M451 80q16 10 0 20m8-27q27 17 0 34" fill="none" stroke="${p.blue}" stroke-width="1.5"/><path d="M318 193h270" stroke="${p.line}"/>`,
  },
  studio: {
    label: '03 / DESIGN ENGINEERING', title: 'VIRUNA Design Studio',
    artwork: p => `<g stroke="${p.line}" fill="${p.panel}"><rect x="325" y="57" width="62" height="105" rx="5"/><rect x="407" y="77" width="62" height="85" rx="5"/><rect x="489" y="42" width="62" height="120" rx="5"/><rect x="571" y="67" width="44" height="95" rx="5"/></g><g fill="none" stroke="${p.cyan}" stroke-width="1.7"><path d="M338 81h35m-35 12h25m-25 12h31M420 101l18-11 18 11-18 12zM424 130h34m-34 10h23M503 68h33m-33 12h24m-24 12h29m-29 12h16M581 94h23m-23 10h23m-23 10h17"/><path d="M386 110h18m65 0h18m64 0h20" stroke-dasharray="3 4"/></g><path d="M318 174h300" stroke="${p.line}"/>`,
  },
  robotics: {
    label: '04 / PHYSICAL COMPUTING', title: 'Robotics and Physical AI',
    artwork: p => `<path d="M330 174h280M350 166l44-18 47 17-45 18z" fill="${p.panel}" stroke="${p.line}"/><path d="M390 151l18-49 23-7 20 39M430 95l58-35 20 12-48 42" fill="none" stroke="${p.cyan}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="408" cy="101" r="13" fill="${p.panel}" stroke="${p.edge}" stroke-width="3"/><circle cx="490" cy="62" r="11" fill="${p.panel}" stroke="${p.edge}" stroke-width="3"/><path d="M505 70l21-10 11 7-17 16" fill="none" stroke="${p.ink}" stroke-width="4" stroke-linecap="round"/><rect x="548" y="101" width="55" height="48" rx="4" fill="${p.panel}" stroke="${p.edge}" stroke-width="1.5"/><path d="M558 113h14v14h-14zm23 0h12m-12 9h12m-23 11h35" fill="none" stroke="${p.cyan}" stroke-width="1.5"/><circle cx="565" cy="140" r="2" fill="${p.warm}"/><circle cx="586" cy="140" r="2" fill="${p.cyan}"/><path d="M500 110q19 11 0 22m8-30q34 19 0 38" fill="none" stroke="${p.blue}" stroke-width="1.5"/><circle cx="509" cy="121" r="45" fill="none" stroke="${p.line}" stroke-dasharray="2 6"/>`,
  },
};

const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');

export function renderProjectModule(name, theme = 'dark') {
  const project = projects[name], p = palettes[theme];
  if (!project || !p) throw new Error('Unknown project module or theme.');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="220" viewBox="0 0 640 220" role="img" aria-labelledby="title desc" data-theme="${theme}">
<title id="title">${esc(project.title)} — concept illustration</title><desc id="desc">Original conceptual engineering artwork; not a project screenshot or evidence of a deployed system.</desc>
<defs><linearGradient id="surface" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p.bg}"/><stop offset="1" stop-color="${p.panel}"/></linearGradient><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="${p.line}" stroke-opacity=".28" stroke-width=".7"/></pattern><radialGradient id="glow"><stop stop-color="${p.cyan}" stop-opacity=".14"/><stop offset="1" stop-color="${p.cyan}" stop-opacity="0"/></radialGradient></defs>
<rect width="640" height="220" rx="10" fill="url(#surface)"/><rect width="640" height="220" rx="10" fill="url(#grid)"/><ellipse cx="495" cy="109" rx="155" ry="120" fill="url(#glow)"/>
<path d="M24 31h42" stroke="${p.cyan}" stroke-width="2"/><text x="78" y="35" fill="${p.muted}" font-family="ui-monospace,Consolas,monospace" font-size="11" font-weight="700" letter-spacing="1.3">${esc(project.label)}</text>
<text x="28" y="101" fill="${p.ink}" font-family="system-ui,Segoe UI,sans-serif" font-size="23" font-weight="750">${esc(project.title)}</text><text x="29" y="126" fill="${p.muted}" font-family="ui-monospace,Consolas,monospace" font-size="10" letter-spacing="1">CONCEPT ART · NOT PROJECT EVIDENCE</text>
${project.artwork(p)}<path d="M24 198H616" stroke="${p.line}" stroke-width=".8"/><text x="28" y="214" fill="${p.muted}" font-family="ui-monospace,Consolas,monospace" font-size="8" letter-spacing=".8">SYSTEM / VIRUNA</text><text x="612" y="214" text-anchor="end" fill="${p.cyan}" font-family="ui-monospace,Consolas,monospace" font-size="8" letter-spacing=".8">${theme.toUpperCase()} · MODULE 0${Object.keys(projects).indexOf(name) + 1}</text>
</svg>`;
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
export const avatarProposalNames = Object.freeze(['monogram', 'signal', 'personal']);
