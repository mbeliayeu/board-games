// Original miniature illustrations. Each symbol shares a 64-unit drawing space.
const house=(roof='#b45134',tower=false)=>`
<path fill="#f7d69a" d="M12 31h40v24H12z"/>
<path fill="${roof}" d="M6 32 31 10l27 22z"/>
<path fill="#805135" d="M26 55V43a6 6 0 0 1 12 0v12"/>
<path d="M17 39v5m30-5v5M8 56h48"/>
${tower?'<path fill="#f4d89f" d="M22 30V15h18v15"/><path fill="#456964" d="M18 16 31 1l13 15z"/><path d="M31 21v4"/>':''}`;
const art={
 church:house('#637a70',true),house:house(),hall:house('#749188'),
 donkey:'<path fill="#ad9781" d="M13 30h23l4-13-4-12 8 9 5-11 1 15 10 10-4 6-10-3-4 13v13h-6l-2-14H21l-2 14h-6z"/><path d="M13 31Q5 29 5 44m45-22h1"/><path fill="#b84e32" d="M19 28h15v11H19z"/>',
 person:'<path fill="#458278" d="M14 54l8-25 10-6 11 6 8 25H38l-6-8-6 8z"/><circle fill="#f4cb89" cx="32" cy="19" r="10"/><path fill="#b75533" d="M19 18 30 6l11 3 3 9z"/><path d="M22 38h20"/>',
 road:'<path fill="#93b6aa" d="M3 50q8-5 15 0t15 0 15 0 13 0v7H3z"/><path fill="#bc844d" d="M5 30Q32 7 59 30v15h-9q-18-27-36 0H5z"/><path d="M6 34Q32 12 58 34M9 20v18m46-18v18M32 12v12"/>',
 hammer:'<path fill="#bd8549" d="m12 51 31-36 7 6-31 37z"/><path fill="#94aaa6" d="m23 13 9-8 24 21-10 10-8-12-6-5-13 2z"/>',
 market:house()+'<path fill="#fff4ce" d="M7 25h50v11H7z"/><path fill="#be5036" d="M8 25h9v11H8zm20 0h9v11h-9zm20 0h9v11h-9z"/><path fill="#ce9654" d="M10 46h44v10H10z"/>',
 gold:'<circle cx="32" cy="32" r="22" fill="#ecb540"/><circle cx="32" cy="32" r="16" fill="none"/><path fill="#ffde7c" d="m32 20 7 12-7 12-7-12z"/>',
 flag:'<path d="M16 57V7"/><path fill="#ba5033" d="M17 9q10-6 20 0t19 0l-6 13 6 10q-9 6-19 0t-20 0z"/>',
 book:'<path fill="#f7dfaa" d="M4 13q15-5 28 3 13-8 28-3v39q-15-5-28 2-13-7-28-2z"/><path d="M32 16v38M11 23l13 2m-13 6 13 2m16-8 13-2m-13 10 13-2"/>',
 scroll:'<path fill="#f8da94" d="M14 8h38q9 2 4 12h-9v29q0 8-7 8H10q-7-4-3-12h9V15z"/><path d="M52 8q-5 1-5 12M16 45h21q-4 10 3 12M23 21h16m-16 8h16m-16 8h9"/>',
 cup:'<path fill="#e8ae43" d="M17 9h30q0 25-12 29v10l11 5v3H18v-3l11-5V38Q17 34 17 9z"/><path d="M17 15H7q0 16 14 16m26-16h10q0 16-14 16"/>',
 bag:'<path fill="#dbb174" d="m22 8 20 1-5 12q36 37-5 36T27 21z"/><path d="M22 21h20m-16 7-6 10"/>',
 wood:'<path fill="#aa683c" d="M7 36 40 9q15-3 17 16L24 54z"/><ellipse fill="#efbf77" cx="16" cy="45" rx="10" ry="12"/><path d="M15 41q7 3 3 8M25 32l20-17"/>',
 stone:'<path fill="#96a5a0" d="m5 45 11-26 21-9 17 15 5 23-32 7z"/><path d="m16 19 16 12 22-6M32 31l-5 24"/>',
 wheat:'<path d="M17 59 44 8"/><path fill="#efb640" d="M23 48Q9 43 16 29l11 10 1-18 6 4 3-15 10-7-1 17 9 1-16 11 11 3z"/>',
 lute:'<path fill="#e3aa57" d="M28 27 48 5l7 5-21 24q4 17-13 23Q2 61 7 42q5-15 21-15z"/><circle fill="#58422f" cx="22" cy="41" r="5"/><path d="m15 47 6 5M43 8l9 8"/>',
 end:'<circle cx="32" cy="31" r="15" fill="#f3bf51"/><path d="M4 40h56M12 47h40m-31 7h22M32 4v5M8 15l5 4m43-4-5 4"/>',
 mill:house()+'<path fill="#ffe9b6" d="m31 27-20-9 4-8 16 17 9-22 8 5-17 17 21 10-5 8-16-18-9 20-8-5z"/>'
};
function icon(key){return `<svg aria-hidden="true" class="icon" viewBox="0 0 64 64" fill="none" stroke="#403529" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${art[key]}</svg>`}
