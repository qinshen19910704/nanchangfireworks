const shapes = {
 camera:'<path d="M5 6h2.5l1.8-2.6h5.4L16.5 6H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"/><circle cx="12" cy="12.9" r="4.2"/>',
 cube:'<path d="M12 2 21 7v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>',
 orbit:'<path d="M18 15c2.3-.8 4-2 4-3.5C22 9 17.5 7 12 7S2 9 2 11.5 6.5 16 12 16h2m-3-3 3 3-3 3"/>',
 minus:'<path d="M5 12h14"/>',
 topview:'<path d="M4 9 12 5 20 9 12 13 4 9ZM4 13l8 4 8-4M4 17l8 4 8-4"/>',
 sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 pause:'<path stroke="none" fill="currentColor" d="M5 4h5v16H5zm9 0h5v16h-5z"/>',
 expand:'<path d="M8 4H4v4m16 0V4h-4M4 16v4h4m8 0h4v-4"/>',
 shift:'<path d="m8 8-4 4 4 4m8-8 4 4-4 4"/>',
 restart:'<path d="M3 10a9 9 0 1 1 1 7M3 4v6h6"/>',
 cross:'<path d="M5 12h14M12 5v14"/>',
 north:'<path d="M12 21V3m-7 7 7-7 7 7"/>',
 factory:'<path d="M3 20V5h4v8l7-5v5l7-5v12zM7 16v1m5-1v1m5-1v1"/>',
 arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
 northeast:'<path d="M5 19 19 5M6 5h13v13"/>',
 chevron:'<path d="m6 9 6 6 6-6"/>',
 globe:'<circle cx="12" cy="12" r="9.6"/><ellipse cx="12" cy="12" rx="4.2" ry="9.6"/><path d="M2.5 12h19"/>',
 menu:'<path d="M2 8h20M2 16h20"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
 image:'<rect x="2" y="4" width="20" height="16" rx="2.2"/><circle cx="8" cy="9.4" r="1.65"/><path d="m4 20 8-8 3 3 3-3 4 4"/>',
 down:'<path d="M12 3v18m-7-7 7 7 7-7"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
 phone:'<path d="M7 2H4a2 2 0 0 0-2 2C2 13 11 22 20 22a2 2 0 0 0 2-2v-3l-5-3-2.5 2.5a18 18 0 0 1-7-7L10 7Z"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2"/>',
 zoom:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
 book:'<path d="M12 6C9 4 5 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-7-1-10 1Zm0 0v14"/>',
 play:'<path stroke="none" fill="currentColor" d="M6 4.6c0-1.25 1.12-1.88 2.21-1.26l12.3 7.4c1.02.62 1.02 1.9 0 2.52l-12.3 7.4C7.12 21.28 6 20.65 6 19.4Z"/>',
 check:'<path d="m4 12 5 5L20 6"/>'
};
export function icon(id, cls='') {
 if (!shapes[id]) throw new Error('Missing icon '+id);
 return `<svg class="icon ${cls}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[id]}</svg>`;
}
