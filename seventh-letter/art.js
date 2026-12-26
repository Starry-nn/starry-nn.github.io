const glyphs={
 letter:'<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="m3 6 9 7 9-7M3 18l6.5-6.5M21 18l-6.5-6.5"/>',
 out:'<path d="M3 21h18M6 20V8a6 6 0 1 1 12 0v12M14 13h1M10 20V4"/>',
 sound:'<path d="M11 5 6 9H3v6h3l5 4Z"/><path d="M15 8q4 4 0 8m3-11q7 7 0 14"/>',
 quiet:'<path d="M11 5 6 9H3v6h3l5 4ZM16 10l5 5m0-5-5 5"/>',
 music:'<path d="M9 17V5l12-2v12M9 9l12-2"/><ellipse cx="6" cy="17" rx="3" ry="2.5"/><ellipse cx="18" cy="15" rx="3" ry="2.5"/>',
 camera:'<path d="M5 7h2l2-3h6l2 3h2q2 0 2 2v9q0 2-2 2H5q-2 0-2-2V9q0-2 2-2Z"/><circle cx="12" cy="13" r="4"/><path d="M18 10h.1"/>',
 moon:'<path d="M20.5 14A9 9 0 0 1 10 3.5a8.7 8.7 0 1 0 10.5 10.5Z"/><path d="m17 2 .8 3.2L21 6l-3.2.8L17 10l-.8-3.2L13 6l3.2-.8Z" stroke-width="1.15" fill="currentColor"/>',
 sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
 help:'<circle cx="12" cy="12" r="9.7"/><path d="M9 9a3 3 0 1 1 5.1 2.1c-1.2 1.2-2.1 1-2.1 3M12 17h.01" stroke-width="2.1"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',
 home:'<path d="M3 11a9 9 0 1 1 1.7 6M3 5v6h6"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
 spin:'<path d="M9 7C1 8 0 14 9 16M15 7c8 1 9 7-1 9m2-3-3 3 3 3M12 4v7"/>',
 hand:'<path d="M8 12V5q1-3 3 0v6-8q1-2.5 3 0v8-6q2-2 3 0v7-4q1.6-2 3 0v6q0 6-5 7H9q-3-2-6-9 1-3 5 2Z"/>',
 mouse:'<rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 6v4" stroke-width="2.3"/>',
 pinch:'<path d="M3 15v6h6M3 21l6-6M15 3h6v6M21 3l-6 6"/>',
 walk:'<path d="M5 13c-1-3.5-2-8 1-10s5 1 5 4c0 2-1 4-1 6ZM5 16h5c0 4-5 4-5 0ZM14 17c.5-3-3-8 1-10 4-1 6 4 4 10ZM14 20h5c0 4-5 4-5 0Z" fill="currentColor" stroke-width="1.1"/>',
 pause:'<rect x="6" y="4" height="16" width="4" rx="1" fill="currentColor"/><rect x="14" y="4" height="16" width="4" rx="1" fill="currentColor"/>',
 flight:'<path d="m2 6 7 1 3 4 3-4 7-1q-2 7-7 8l-3 6-3-6Q4 13 2 6Z"/>',
 star:'<path d="M12 1Q13.4 10.6 22.7 12 13.4 13.4 12 23 10.6 13.4 1.3 12 10.6 10.6 12 1Z" fill="currentColor" stroke-width="1"/>',
 clear:'<path d="m12 2 2 7 7.5 3-7.5 2-2 8-2.5-8-7-2 7-3Z" stroke-width="1.45"/>',
 check:'<path d="m5 12 5 5L20 6" stroke-width="2.5"/>',close:'<path d="M6 6 18 18M6 18 18 6"/>',
 reset:'<path d="M18 6a8 8 0 1 0 2 7M18 2v5h-5"/>',
 heart:'<path d="M12 21C2 15 0 7 5 4q4-2 7 2 3-4 7-2c5 3 3 11-7 17Z" fill="#bf4934" stroke-width="1.1"/>'
}
export function icon(key){return '<svg class="icon" width="21" height="21" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[key]+'</svg>'}
const stamps=[
'<ellipse cx="60" cy="59" rx="49" ry="15" fill="#f6cd80"/><path d="M29 56q0-36 19-36h22q18 0 21 36-24 13-62 0Z" fill="#f9da99"/><path d="M30 45q29 11 59 0l2 10q-28 12-62 0Z" fill="#926145"/><path d="M30 40c-24-3-13 21 0 14 8 20 26-2 10-6 12-14-9-20-10-8Z" fill="#da6151"/><circle cx="32" cy="48" r="4" fill="#ffd472"/><path d="M44 28l22-1M45 35l29-1m-29 6 34-1m-49 24q26 10 69-1" stroke="#b68952" fill="none" stroke-width="1.4"/>',
'<path d="M13 73H99L92 64H20Z" fill="#805738"/><path d="M38 70Q14 53 42 31l3 14Q61 25 56 10q20 12 22 32l9-9q10 33-13 37Z" fill="#ef7531"/><path d="M42 69q-5-11 11-18l5 6q9-9 8-21 21 27 4 33Z" fill="#ffce50" stroke="#f5aa3a"/><path d="M26 73h32m9 0h24" stroke="#3d2925"/><path d="m29 15 2 5 5 2-5 2-2 6-2-6-5-2 5-2Z" fill="#ffcb52" stroke-width="1.2"/>',
'',
'<circle cx="60" cy="45" r="33" fill="#fbf1d5"/><g fill="#c97746"><path d="M60 45 14 28l10-15 22 14Z"/><path d="M60 45 77 2l15 10-14 22Z"/><path d="M60 45 106 62l-10 15-22-14Z"/><path d="M60 45 43 88 28 78l14-22Z"/></g><circle cx="60" cy="45" r="8" fill="#eeae43"/>',
'<circle cx="60" cy="45" r="40" fill="#d09345"/><circle cx="60" cy="45" r="34" fill="#fff8e1"/><g transform="translate(60 45)">'+Array.from({length:12},(_,i)=>'<path transform="rotate('+30*i+')" d="M0-30v5"/>').join('')+'</g><path d="m43 34 17 11 11-24" fill="none" stroke-width="3"/><circle cx="60" cy="45" r="3" fill="#ac4b30"/>',
'<path d="M113 9Q73 38 60 56L35 40Q74 14 113 9" fill="#edb34f"/><path d="M105 17 57 42M76 13 38 33m53 6-26 19" stroke="#b4762d" fill="none"/><path d="m38 23 6 20 22 5-19 10-1 22-15-16-21 5 11-19-12-18 22 4Z" fill="#ffdc70"/>',
'<path d="M60 80C8 53 15 15 38 15q14 0 22 11 10-11 22-11c26 0 31 39-22 65Z" fill="#d75e47"/><path d="m46 20 4 12 12 4-12 3-4 13-3-13-12-3 12-4Z" fill="#ffe4a4" stroke="none"/>'
]
export function art(i){return i===2?'<span class="dial big"><span></span></span>':'<svg class="ornament" viewBox="0 0 120 90" stroke="#6f4228" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+stamps[i]+'</svg>'}
