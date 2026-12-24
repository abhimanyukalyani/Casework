/* Subject icons: simple line drawings, one per subject, shared by every page */
(function () {
  'use strict';
  const ICON = {
    ethics: '<path d="M12 4v16M7 20h10M5 7h14M7 7l-3 6a3 3 0 0 0 6 0zM17 7l-3 6a3 3 0 0 0 6 0z"/>',
    quant: '<path d="M17 5H7l6 7-6 7h10"/>',
    economics: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.6 2.5 13.4 0 16M12 4c-2.5 2.6-2.5 13.4 0 16"/>',
    fsa: '<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 11h6M10 15h6M10 18h4"/>',
    corporate: '<path d="M4 21V8l8-4 8 4v13M4 21h16M9 21v-5h6v5M8 10h.01M12 10h.01M16 10h.01"/>',
    equity: '<path d="M4 18l5-5 4 3 7-8M15 8h5v5"/>',
    'fixed-income': '<path d="M3 17c4-1 6-9 9-9s5 6 9 4"/><path d="M3 21h18"/>',
    derivatives: '<circle cx="6" cy="12" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 11l8-4M8 13l8 4"/>',
    alternatives: '<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4l3 16 3-16"/>',
    portfolio: '<path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
    'private-wealth': '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/>',
    'private-markets': '<path d="M4 8h16v11H4z"/><path d="M9 8V5h6v3M4 13h16"/>',
    'exam-skills': '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/>'
  };
  window.SubjIcon = sid => '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICON[sid] || ICON['exam-skills']) + '</svg>';
})();
