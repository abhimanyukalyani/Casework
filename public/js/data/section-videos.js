/* The video behind the Watch button beside a section's title. A section with none shows no button.
   Keys are the chapter id, then the section id (never a number, since order can change):
     'r2-fi-01': { 'forward-rates': { id: 'the 11 characters after watch?v=', title, channel, length: '12:30', start: seconds, embed: false } }
   start is optional. embed: false means the owner does not allow playing on other sites, so the button opens YouTube. */
window.SECTION_VIDEOS = {
  'r2-fi-01': {
    'forward-rates': { id: '6C48PLyxNaU', title: 'Spot, par and forward curves', channel: 'AnalystPrep' },
    'riding-curve': { id: 'Zkn42lfhzNI', title: 'Riding the yield curve and rolling down', channel: 'Ryan O’Connell' },
    'swap-curve': { id: 'XU1Y3QnA7X8', title: 'Swap rate versus spot rate', channel: 'Bionic Turtle' },
    'theories': { id: 'cfKzEbGsc68', title: 'Theories of the term structure', channel: 'IFT' }
  }
};
