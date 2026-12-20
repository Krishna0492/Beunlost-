/* ============================================================
   UNLOST — IIT campus showcase
   Real campus photographs from Wikimedia Commons (not stock or
   AI images), each credited with its licence. Names/locations
   match the existing college records in assets/js/data.js;
   IIT Guwahati is shown here as a showcase entry and links to
   the full colleges directory.
   ============================================================ */
(function () {
  'use strict';

  var IITS = [
    {
      id: 'iit-bombay', name: 'IIT Bombay', fullName: 'Indian Institute of Technology Bombay',
      place: 'Powai, Mumbai, Maharashtra',
      photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/IITBMainBuildingCROP.jpg/500px-IITBMainBuildingCROP.jpg',
      alt: 'Main building of IIT Bombay, Powai, Mumbai',
      credit: 'Arne Hückelheim', licence: 'CC BY-SA 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:IITBMainBuildingCROP.jpg'
    },
    {
      id: 'iit-delhi', name: 'IIT Delhi', fullName: 'Indian Institute of Technology Delhi',
      place: 'Hauz Khas, New Delhi',
      photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/IIT_Delhi_campus_wide_view.jpg/500px-IIT_Delhi_campus_wide_view.jpg',
      alt: 'Wide view of the IIT Delhi campus, Hauz Khas',
      credit: 'Mahi zahidi', licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:IIT_Delhi_campus_wide_view.jpg'
    },
    {
      id: 'iit-madras', name: 'IIT Madras', fullName: 'Indian Institute of Technology Madras',
      place: 'Chennai, Tamil Nadu',
      photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/IIT_Madras_campus_main_gate.jpg/500px-IIT_Madras_campus_main_gate.jpg',
      alt: 'Main gate of the IIT Madras campus, Chennai',
      credit: 'Tester051005', licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:IIT_Madras_campus_main_gate.jpg'
    },
    {
      id: 'iit-kanpur', name: 'IIT Kanpur', fullName: 'Indian Institute of Technology Kanpur',
      place: 'Kalyanpur, Kanpur, Uttar Pradesh',
      photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Indian_Institute_of_Technology_Kanpur.jpg/500px-Indian_Institute_of_Technology_Kanpur.jpg',
      alt: 'Indian Institute of Technology Kanpur campus',
      credit: 'NiteshSingh6789', licence: 'CC0',
      licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Indian_Institute_of_Technology_Kanpur.jpg'
    },
    {
      id: 'iit-kharagpur', name: 'IIT Kharagpur', fullName: 'Indian Institute of Technology Kharagpur',
      place: 'Kharagpur, West Bengal · the first IIT (1951)',
      photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/IIT_Kharagpur_Campus_-_West_Midnapore_2015-09-28_4522.JPG/500px-IIT_Kharagpur_Campus_-_West_Midnapore_2015-09-28_4522.JPG',
      alt: 'IIT Kharagpur campus, West Bengal',
      credit: 'Biswarup Ganguly', licence: 'CC BY 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/3.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:IIT_Kharagpur_Campus_-_West_Midnapore_2015-09-28_4522.JPG'
    },
    {
      id: 'iit-roorkee', name: 'IIT Roorkee', fullName: 'Indian Institute of Technology Roorkee',
      place: 'Roorkee, Uttarakhand · est. 1847',
      photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Main_building_IIT_Roorkee.jpg/500px-Main_building_IIT_Roorkee.jpg',
      alt: 'Main building of IIT Roorkee, Uttarakhand',
      credit: 'Vishalnagula', licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Main_building_IIT_Roorkee.jpg'
    },
    {
      id: 'iit-guwahati', name: 'IIT Guwahati', fullName: 'Indian Institute of Technology Guwahati',
      place: 'Guwahati, Assam',
      photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/IIT_Guwahati_Campus_2.jpg/500px-IIT_Guwahati_Campus_2.jpg',
      alt: 'IIT Guwahati campus, Assam',
      credit: 'Ganesh Mohan T', licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:IIT_Guwahati_Campus_2.jpg',
      directoryOnly: true
    },
    {
      id: 'iit-hyderabad', name: 'IIT Hyderabad', fullName: 'Indian Institute of Technology Hyderabad',
      place: 'Kandi, Sangareddy, Telangana',
      photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/IIT_Hyderabad_Campus%2C_Sanga_Reddy_District%2C_Telangana.jpg/500px-IIT_Hyderabad_Campus%2C_Sanga_Reddy_District%2C_Telangana.jpg',
      alt: 'IIT Hyderabad campus, Sangareddy, Telangana',
      credit: 'Rohitjahnavi', licence: 'CC0',
      licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:IIT_Hyderabad_Campus,_Sanga_Reddy_District,_Telangana.jpg'
    }
  ];

  // Lets colleges.html use the real photo as each IIT card's first slide.
  window.UNLOST_IIT_PHOTOS = {};
  IITS.forEach(function (iit) {
    window.UNLOST_IIT_PHOTOS[iit.id] = {
      src: iit.photo,
      caption: 'Real campus photo · ' + iit.credit + ' (' + iit.licence + ')',
      alt: iit.alt
    };
  });
  window.UNLOST_IITS = IITS;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function cardHtml(iit) {
    var href = iit.directoryOnly
      ? './colleges.html'
      : './college-details.html?id=' + encodeURIComponent(iit.id);
    return '' +
      '<article class="iit-card">' +
        '<a class="iit-card-media" href="' + href + '" aria-label="Explore ' + esc(iit.fullName) + '">' +
          '<img src="' + esc(iit.photo) + '" alt="' + esc(iit.alt) + '" loading="lazy" decoding="async" width="500" height="320" referrerpolicy="no-referrer">' +
        '</a>' +
        '<div class="iit-card-body">' +
          '<span class="iit-card-name">' + esc(iit.name) + '</span>' +
          '<span class="iit-card-place"><span class="iit-place-pin" aria-hidden="true">' + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>' + '</span>' + esc(iit.place) + '</span>' +
          '<a class="teaser-lock" href="' + href + '">View college →</a>' +
          '<span class="iit-card-credit">Photo: <a href="' + esc(iit.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' +
            esc(iit.credit) + '</a>, <a href="' + esc(iit.licenceUrl) + '" target="_blank" rel="noopener noreferrer">' +
            esc(iit.licence) + '</a> via Wikimedia Commons</span>' +
        '</div>' +
      '</article>';
  }

  function render() {
    document.querySelectorAll('[data-iit-showcase]').forEach(function (el) {
      el.innerHTML = IITS.map(cardHtml).join('');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
