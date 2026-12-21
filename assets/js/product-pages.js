(function () {
  'use strict';

  var products = {
    'home-elevator': {
      title: 'Home Elevator',
      heroLine: 'Comfortable floor-to-floor movement designed around the way your family lives.',
      heroIntro: 'BTI plans home elevators for villas, duplexes and existing residences with careful attention to space, comfort, appearance and everyday ease of use.',
      overviewTitle: 'A residential elevator that feels considered—not added later.',
      insightTitle: 'The best home elevator begins with the home itself.',
      insightCopy: 'Available space, user needs, travel levels, door direction, noise expectations and interior finishes should be considered together from the start.',
      insightPoints: [['Space-aware planning', 'The lift arrangement is shaped around the staircase, shaft location and circulation route.'], ['Comfort-led travel', 'Smooth starting, stopping, levelling and simple controls support confident daily use.'], ['Interior coordination', 'Cabin materials, lighting, doors and finishes can be aligned with the home.']],
      featureContext: 'quiet daily use, accessible controls and integration with the residential layout',
      benefitContext: 'make every level easier to use while supporting the character and value of the home',
      applicationContext: 'with the arrangement adjusted to household needs, available space and travel levels',
      image: '/assets/images/home-elevator-premium-generated-v2.png',
      hero: '/assets/images/home-elevator-premium-generated.png',
      related: ['pitless-elevator', 'hydraulic-elevator', 'straight-stair-lift']
    },
    'passenger-elevator': {
      title: 'Passenger Elevator',
      heroLine: 'Reliable passenger movement planned for your building’s real traffic.',
      heroIntro: 'From residential towers to hotels and offices, BTI balances capacity, speed, waiting time, cabin durability and presentation for a better everyday journey.',
      overviewTitle: 'Passenger flow, comfort and finish in one coordinated system.',
      insightTitle: 'Capacity alone does not define passenger performance.',
      insightCopy: 'A successful passenger lift considers peak traffic, floor count, entrance arrangement, waiting time, door operation and the experience inside the cabin.',
      insightPoints: [['Traffic-led selection', 'Expected users and peak periods help guide capacity and operating strategy.'], ['Comfort and control', 'Acceleration, levelling, door timing and indicators shape the passenger experience.'], ['Durable presentation', 'Cabin finishes are selected for the building type and level of daily use.']],
      featureContext: 'traffic demand, smooth ride behaviour, durable finishes and intuitive passenger controls',
      benefitContext: 'improve building circulation and create a more confident visitor experience',
      applicationContext: 'with capacity and finishes matched to the property’s traffic profile',
      image: '/assets/images/passenger-elevator-overview-generated.png',
      hero: '/assets/images/passenger-elevator-hero-generated.png',
      related: ['capsule-elevator', 'hospital-elevator', 'hydraulic-elevator']
    },
    'goods-elevator': {
      title: 'Goods Elevator',
      heroLine: 'Heavy-duty vertical movement engineered around the load and workflow.',
      heroIntro: 'BTI goods elevators support warehouses, factories, retail stockrooms and commercial operations with robust cabins, practical loading access and capacity-led design.',
      overviewTitle: 'Move material efficiently without compromising the operating environment.',
      insightTitle: 'The load path matters as much as the lifting capacity.',
      insightCopy: 'Goods lift planning should consider trolley dimensions, loading direction, floor interfaces, door protection, frequency of use and how material approaches each landing.',
      insightPoints: [['Load-defined design', 'Capacity and cabin dimensions follow the goods, pallets or trolleys being moved.'], ['Practical loading access', 'Door arrangement and landing approach are planned to support the workflow.'], ['Durable construction', 'Cabin surfaces, flooring and controls are selected for demanding use.']],
      featureContext: 'load type, loading access, impact-resistant finishes and repeated industrial operation',
      benefitContext: 'reduce manual handling and create a safer, more organised vertical material flow',
      applicationContext: 'with cabin and door planning matched to goods, pallets and site logistics',
      image: '/assets/images/goods-elevator-overview-generated.png',
      hero: '/assets/images/goods-elevator-hero-generated.png',
      related: ['hydraulic-elevator', 'platform-lift', 'passenger-elevator']
    },
    'hydraulic-elevator': {
      title: 'Hydraulic Elevator',
      heroLine: 'Smooth, practical lifting for low-rise buildings and useful load requirements.',
      heroIntro: 'Hydraulic elevator systems offer flexible project planning for homes, showrooms, clinics, offices and goods applications where controlled low-rise travel is the priority.',
      overviewTitle: 'A versatile lift solution for low-rise movement.',
      insightTitle: 'Hydraulic planning is about pressure, space and purpose.',
      insightCopy: 'The correct power unit, cylinder arrangement, platform or cabin size and duty cycle depend on the intended load, travel and available equipment space.',
      insightPoints: [['Purpose-led configuration', 'Passenger, accessibility and goods applications require different platform and control choices.'], ['Controlled travel', 'Hydraulic drive supports smooth starting, stopping and useful lifting capability.'], ['Flexible integration', 'Equipment placement and cabin options can be considered around project constraints.']],
      featureContext: 'controlled low-rise travel, useful lifting force and site-responsive equipment placement',
      benefitContext: 'support varied passenger or goods needs with a practical low-rise system',
      applicationContext: 'where travel, capacity and building layout suit hydraulic operation',
      image: '/assets/images/hydraulic-elevator-overview-generated.png',
      hero: '/assets/images/hydraulic-elevator-hero-generated.png',
      related: ['home-elevator', 'goods-elevator', 'pitless-elevator']
    },
    'capsule-elevator': {
      title: 'Capsule Elevator',
      heroLine: 'Panoramic passenger movement designed as an architectural feature.',
      heroIntro: 'BTI capsule elevators combine glass, metal, lighting and smooth travel to create a strong focal point in atriums, hotels, malls, offices and premium showrooms.',
      overviewTitle: 'An elevator experience that contributes to the architecture.',
      insightTitle: 'Transparency changes both the cabin and the building around it.',
      insightCopy: 'Glass geometry, structure, heat, glare, maintenance access, lobby views and finish detailing must be coordinated for a capsule elevator to look refined from every angle.',
      insightPoints: [['Panoramic composition', 'Viewing panels and cabin shape are planned around the primary architectural sightlines.'], ['Coordinated finishes', 'Metal, glass, lighting, flooring and door details are treated as one visual system.'], ['Passenger comfort', 'Capacity, controls and ride quality remain central despite the premium presentation.']],
      featureContext: 'panoramic visibility, architectural detailing and a polished passenger experience',
      benefitContext: 'turn vertical circulation into a premium focal point without losing practical performance',
      applicationContext: 'in buildings where the elevator forms part of the public architectural experience',
      image: '/assets/images/capsule-elevator-overview-generated.png',
      hero: '/assets/images/capsule-elevator-hero-generated.png',
      related: ['passenger-elevator', 'home-elevator', 'hospital-elevator']
    },
    'hospital-elevator': {
      title: 'Hospital Elevator',
      heroLine: 'Clinical movement planned for patients, stretchers, attendants and critical routines.',
      heroIntro: 'BTI hospital elevators prioritise usable cabin space, wide access, smooth travel, durable easy-clean surfaces and clear controls for healthcare environments.',
      overviewTitle: 'Patient movement needs more than a larger passenger cabin.',
      insightTitle: 'Healthcare circulation has its own operational demands.',
      insightCopy: 'Stretcher turning, bed dimensions, attendants, door clearances, cleaning routines and emergency workflows must be understood before the cabin and landing arrangement are finalised.',
      insightPoints: [['Stretcher-led space', 'Cabin depth, clear opening and landing approach are considered for patient transfer.'], ['Smooth operation', 'Controlled travel and accurate levelling support patients, attendants and wheeled equipment.'], ['Clinical practicality', 'Durable, easy-clean finishes and clear controls support daily healthcare use.']],
      featureContext: 'stretcher access, smooth travel, hygiene-focused finishes and attendant workflow',
      benefitContext: 'support safer, calmer patient movement and more practical clinical circulation',
      applicationContext: 'with planning aligned to patient transfer, wheelchair use and healthcare routines',
      image: '/assets/images/hospital-elevator-overview-generated.png',
      hero: '/assets/images/hospital-elevator-hero-generated.png',
      related: ['passenger-elevator', 'platform-lift', 'capsule-elevator']
    },
    'pitless-elevator': {
      title: 'Pitless Elevator',
      heroLine: 'Accessible vertical movement for sites where a conventional pit is difficult.',
      heroIntro: 'Pitless and reduced-pit planning can help existing buildings, renovations and compact properties introduce lift access with less dependence on deep civil work.',
      overviewTitle: 'A practical approach to constrained retrofit conditions.',
      insightTitle: 'Reduced civil work still requires precise site planning.',
      insightCopy: 'Floor levels, available headroom, structure, drainage, landing access and equipment clearances must be reviewed carefully before a pitless arrangement is selected.',
      insightPoints: [['Existing-building focus', 'The proposal begins with measured conditions rather than an assumed standard shaft.'], ['Compact integration', 'Platform, enclosure and doors are coordinated around the available footprint.'], ['Accessible transition', 'Landing details are planned to support a clean, usable entry route.']],
      featureContext: 'reduced-pit construction, compact integration and accessible landing transitions',
      benefitContext: 'create lift access in sites where conventional civil provisions are limited',
      applicationContext: 'for renovation and constrained locations after a detailed site review',
      image: '/assets/images/pitless-elevator-overview-generated.png',
      hero: '/assets/images/pitless-elevator-hero-generated.png',
      related: ['home-elevator', 'platform-lift', 'hydraulic-elevator']
    },
    'straight-stair-lift': {
      title: 'Straight Stair Lift',
      heroLine: 'A simple way to keep a straight staircase usable and familiar.',
      heroIntro: 'Purpose-fitted rails, fold-away seating and easy controls help residents move between floors while preserving the home they already know.',
      overviewTitle: 'Focused accessibility with minimal change to the staircase.',
      insightTitle: 'A stair lift should support both the rider and everyone else using the stairs.',
      insightCopy: 'Rail position, seat transfer, landing clearance, folded width and charging points are considered together so the installation remains practical every day.',
      insightPoints: [['Measured to the staircase', 'Rail length and landing positions follow accurate site measurements.'], ['Confident transfer', 'Swivel seating, arm controls and footrest arrangements support safer entry and exit.'], ['Shared stair access', 'Fold-away components help retain usable space for other household members.']],
      featureContext: 'safe transfer, simple controls, smooth travel and continued shared use of the staircase',
      benefitContext: 'support independent movement while keeping the existing home layout familiar',
      applicationContext: 'for private residences with a consistent straight stair flight',
      image: '/assets/images/straight-stair-lift.png',
      hero: '/assets/images/straight-stair-lift.png',
      related: ['curved-stair-lift', 'platform-lift', 'home-elevator']
    },
    'curved-stair-lift': {
      title: 'Curved Stair Lift',
      heroLine: 'Custom rail engineering for turns, landings and complex stair geometry.',
      heroIntro: 'BTI curved stair lifts are planned from detailed staircase measurements to provide continuous travel around bends and across intermediate landings.',
      overviewTitle: 'Accessibility shaped precisely to a non-standard staircase.',
      insightTitle: 'Every curved rail is a site-specific route.',
      insightCopy: 'Bend radius, rail position, landing overrun, parking location and transfer space all influence how comfortably the stair lift fits and operates.',
      insightPoints: [['Custom rail geometry', 'The rail follows the staircase turns, gradients and landing transitions.'], ['Thoughtful parking', 'Start, finish and parking positions are planned to preserve circulation space.'], ['Comfort through curves', 'Travel behaviour and seat positioning are considered across the complete route.']],
      featureContext: 'custom bends, landing transitions, safe seat transfer and compact parking',
      benefitContext: 'extend home accessibility across staircases that cannot use a straight rail',
      applicationContext: 'for turning staircases, intermediate landings and multi-flight private homes',
      image: '/assets/images/curved-stair-lift.png',
      hero: '/assets/images/curved-stair-lift.png',
      related: ['straight-stair-lift', 'platform-lift', 'home-elevator']
    },
    'platform-lift': {
      title: 'Platform Lift',
      heroLine: 'Inclusive access across short level changes for wheelchair users and visitors.',
      heroIntro: 'Platform lifts provide a compact route between levels in homes, clinics, schools, offices and public buildings, with guarded platforms and accessible controls.',
      overviewTitle: 'A practical accessibility route where ramps are not feasible.',
      insightTitle: 'The complete accessible journey matters—not only the lift platform.',
      insightCopy: 'Approach space, gates, landing clearances, controls, weather exposure and the user’s turning needs should be planned as one continuous route.',
      insightPoints: [['Wheelchair-ready platform', 'Usable platform size and entry direction are matched to the user and site.'], ['Protected movement', 'Gates, edge protection, controls and emergency provisions support confident operation.'], ['Indoor or outdoor planning', 'Materials and equipment protection are considered for the installation environment.']],
      featureContext: 'wheelchair access, guarded movement, simple controls and compact level-change planning',
      benefitContext: 'create a more inclusive route without requiring a long ramp footprint',
      applicationContext: 'for homes and public-facing buildings with short vertical level changes',
      image: '/assets/images/0001.jpg',
      hero: '/assets/images/0001.jpg',
      related: ['pitless-elevator', 'straight-stair-lift', 'hospital-elevator']
    }
  };

  var slug = window.location.pathname.split('/').filter(Boolean).pop();
  var data = products[slug];
  var page = document.querySelector('.product-page');
  if (!data || !page) return;

  function lowerFirst(text) {
    return text ? text.charAt(0).toLowerCase() + text.slice(1) : text;
  }

  var hero = page.querySelector('.product-hero');
  var headline = hero && hero.querySelector('.product-hero-headline');
  if (headline) headline.textContent = data.heroLine;
  if (headline && headline.nextElementSibling && headline.nextElementSibling.tagName === 'P') headline.nextElementSibling.textContent = data.heroIntro;

  if (hero) {
    var facts = document.createElement('section');
    facts.className = 'service-trust-strip';
    facts.setAttribute('aria-label', data.title + ' planning principles');
    facts.innerHTML = '<div class="container"><ul class="service-trust-grid">' +
      '<li><i class="fa-solid fa-ruler-combined" aria-hidden="true"></i><span><strong>Site-measured planning</strong>Designed from actual building conditions</span></li>' +
      '<li><i class="fa-solid fa-weight-hanging" aria-hidden="true"></i><span><strong>Capacity-led selection</strong>Matched to users, load and traffic</span></li>' +
      '<li><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span><strong>Safety integrated</strong>Controls and protection considered early</span></li>' +
      '<li><i class="fa-solid fa-screwdriver-wrench" aria-hidden="true"></i><span><strong>Lifecycle support</strong>Installation, service and maintenance</span></li>' +
      '</ul></div>';
    hero.insertAdjacentElement('afterend', facts);
  }

  var overview = page.querySelector('.overview-copy .section-heading');
  if (overview) overview.textContent = data.overviewTitle;

  page.querySelectorAll('.product-section').forEach(function (section) {
    var kicker = section.querySelector('.section-kicker');
    if (!kicker) return;
    var label = kicker.textContent.trim().toLowerCase();
    section.querySelectorAll('.feature-card, .application-card').forEach(function (card) {
      var heading = card.querySelector('h3');
      var copy = card.querySelector('p');
      var icon = card.querySelector('.feature-icon');
      if (!heading || !copy) return;
      var item = lowerFirst(heading.textContent.trim());
      if (label.indexOf('feature') !== -1) {
        if (icon) icon.className = 'fa-solid fa-check feature-icon';
        copy.textContent = 'This supports ' + item + ' with attention to ' + data.featureContext + '.';
      } else if (label.indexOf('benefit') !== -1 || label.indexOf('choose this') !== -1) {
        if (icon) icon.className = 'fa-solid fa-arrow-trend-up feature-icon';
        copy.textContent = heading.textContent.trim() + ' helps ' + data.benefitContext + '.';
      } else if (label.indexOf('application') !== -1) {
        if (icon) icon.className = 'fa-solid fa-building feature-icon';
        copy.textContent = 'Suitable for ' + item + ', ' + data.applicationContext + '.';
      }
    });
  });

  var overviewGrid = page.querySelector('.overview-grid');
  var overviewSection = overviewGrid && overviewGrid.closest('.product-section');
  if (overviewSection) {
    var insight = document.createElement('section');
    insight.className = 'service-insight';
    insight.setAttribute('aria-labelledby', 'product-insight-title');
    insight.innerHTML = '<div class="container service-insight-grid">' +
      '<div class="service-insight-media"><img src="' + data.image + '" alt="' + data.title + ' design detail" loading="lazy"></div>' +
      '<div class="service-insight-copy"><p class="section-kicker">Planning insight</p><h2 id="product-insight-title">' + data.insightTitle + '</h2><p>' + data.insightCopy + '</p><ul class="service-insight-list">' +
      data.insightPoints.map(function (point) { return '<li><i class="fa-solid fa-check" aria-hidden="true"></i><span><strong>' + point[0] + '</strong>' + point[1] + '</span></li>'; }).join('') +
      '</ul></div></div>';
    overviewSection.insertAdjacentElement('afterend', insight);
  }

  var finalCta = page.querySelector('.product-final-cta');
  if (finalCta) {
    var finalContainer = finalCta.querySelector('.container');
    var finalHeading = finalContainer && finalContainer.querySelector(':scope > h2');
    var finalCopy = finalContainer && finalContainer.querySelector(':scope > p');
    if (finalContainer && finalHeading && finalCopy) {
      var finalText = document.createElement('div');
      finalText.className = 'product-final-cta-copy';
      finalContainer.insertBefore(finalText, finalHeading);
      finalText.appendChild(finalHeading);
      finalText.appendChild(finalCopy);
    }

    var related = document.createElement('section');
    related.className = 'service-related';
    related.setAttribute('aria-labelledby', 'related-products-title');
    related.innerHTML = '<div class="container"><div class="service-related-head"><div><p class="section-kicker">Compare your options</p><h2 id="related-products-title">Related elevator solutions</h2></div><a href="/products/">View all products <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div><div class="service-related-grid">' +
      data.related.map(function (relatedSlug) {
        var item = products[relatedSlug];
        return '<article class="service-related-card"><img src="' + item.hero + '" alt="' + item.title + '" loading="lazy"><div><p>BTI Elevator Products</p><h3>' + item.title + '</h3><a href="/products/' + relatedSlug + '/">Explore product <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div></article>';
      }).join('') + '</div></div>';
    finalCta.insertAdjacentElement('beforebegin', related);
  }
}());
