const icons={
 paw:'<g fill="currentColor" stroke="none"><ellipse cx="4" cy="10" rx="2.7" ry="3.5" transform="rotate(-22 4 10)"/><ellipse cx="9" cy="5" rx="2.6" ry="3.6"/><ellipse cx="15.5" cy="5" rx="2.6" ry="3.6"/><ellipse cx="20" cy="10" rx="2.7" ry="3.5" transform="rotate(22 20 10)"/><path d="M4 18Q4 15 9 11Q12 8 15 11Q21 16 20 19C19 24 14 21 12 21S3 24 4 18"/></g>',
 user:'M10 13a8 8 0 0 0-8 8h14M14 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0M19 9v7M15.5 12.5h7',
 audio:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 4q7 8 0 16',
 mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
 book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
 skip:'M4 5l11 7-11 7zM19 5v14',
 chat:'M8 19l-5 3 1-6Q2 14 2 11C2 0 22 0 22 11Q22 20 8 19M7.5 11h.1m4.4 0h.1m4.4 0h.1',
 search:'M17 17l5 5M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
 undo:'M9 4L3 10l6 6M3 10h11q8 0 7 10'
}
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'+(k==='paw'?icons[k]:'<path d="'+icons[k]+'"/>')+'</svg>'

icons.screen='M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6'
icons.wave='M5 13L3 8q0-3 2-1l3 4-2-7q0-3 2-1l3 7V3q1-2 2 0l1 7 2-5q2-2 2 1l-1 8 3-2q3-1 1 2l-5 7q-8 3-11-8Z'
icons.play='M6 4l13 8-13 8Z'
icons.home='M2 11l10-8 10 8m-17-1v11h14v-11M10 21v-7h4v7'
export {icon}
