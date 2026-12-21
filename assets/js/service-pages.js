(function () {
  'use strict';

  var services = {
    'elevator-installation': {
      title: 'Elevator Installation',
      heroLine: 'A coordinated installation from first measurement to final handover.',
      heroIntro: 'BTI plans civil interfaces, equipment positioning, electrical coordination, installation, testing and user handover around the building programme.',
      overviewTitle: 'Built correctly from the first site check.',
      insightTitle: 'Installation quality begins before equipment reaches the site.',
      insightCopy: 'A reliable elevator depends on accurate dimensions, clear interface responsibilities and disciplined commissioning—not only good equipment.',
      insightPoints: [['Site readiness', 'Shaft, pit, headroom, access and power requirements are reviewed before installation.'], ['Coordinated execution', 'Mechanical, electrical and builder-side activities are aligned to reduce avoidable delays.'], ['Tested handover', 'Travel, levelling, doors, controls and safety functions are checked before operational handover.']],
      scopeContext: 'verified site conditions, correct sequencing and documented installation checks',
      benefitContext: 'reduce coordination gaps and support a smoother, dependable handover',
      processContext: 'each installation stage is completed in the right order and checked before progress',
      applicationContext: 'with planning adjusted to traffic, travel, capacity and building constraints',
      image: '/assets/images/elevator-installation-overview-generated.png',
      related: ['elevator-maintenance', 'elevator-inspection', 'custom-elevator-solutions']
    },
    'elevator-maintenance': {
      title: 'Elevator Maintenance',
      heroLine: 'Preventive care that keeps everyday elevator movement dependable.',
      heroIntro: 'Scheduled attention to doors, controls, drive systems, safety devices and ride performance helps identify wear before it becomes disruption.',
      overviewTitle: 'Maintenance focused on uptime, safety and equipment life.',
      insightTitle: 'Small observations can prevent larger interruptions.',
      insightCopy: 'Maintenance is most effective when service history, usage patterns and component condition are reviewed together—not as isolated checklist items.',
      insightPoints: [['Preventive checks', 'Technicians inspect operating components for wear, alignment, response and unusual behaviour.'], ['Performance attention', 'Ride comfort, levelling accuracy, door movement and control response are reviewed.'], ['Clear observations', 'Building teams receive practical notes on condition, priorities and recommended follow-up.']],
      scopeContext: 'planned checks of mechanical, electrical and safety-related components',
      benefitContext: 'improve day-to-day reliability and reveal developing issues earlier',
      processContext: 'maintenance findings turn into clear, prioritised action for the building team',
      applicationContext: 'with frequency matched to usage intensity and operating environment',
      image: '/assets/images/elevator-maintenance-overview-generated.png',
      related: ['elevator-amc', 'elevator-repair', 'elevator-spare-parts']
    },
    'elevator-modernization': {
      title: 'Elevator Modernization',
      heroLine: 'Upgrade ageing lift systems without losing sight of the building around them.',
      heroIntro: 'Modernization can improve controls, doors, ride quality, efficiency, appearance and maintainability through a carefully phased upgrade plan.',
      overviewTitle: 'A practical path from ageing equipment to modern performance.',
      insightTitle: 'Modernization should solve the right problems first.',
      insightCopy: 'The strongest upgrade plan separates critical safety and reliability needs from comfort, efficiency and appearance improvements, then phases work around building priorities.',
      insightPoints: [['Condition-led scope', 'Existing controls, drive, doors, fixtures and cabin condition are reviewed before defining upgrades.'], ['Phased planning', 'Work can be prioritised to fit operational needs, access constraints and available budget.'], ['Compatible upgrades', 'New components are selected with attention to system interfaces and long-term serviceability.']],
      scopeContext: 'condition assessment, interface compatibility and phased replacement planning',
      benefitContext: 'improve reliability, user experience and maintainability without unnecessary replacement',
      processContext: 'upgrade decisions remain tied to measured condition and operational priorities',
      applicationContext: 'especially where an existing lift needs better performance or a refreshed user experience',
      image: '/assets/images/elevator-modernization-overview-generated.png',
      related: ['elevator-inspection', 'elevator-spare-parts', 'elevator-maintenance']
    },
    'elevator-repair': {
      title: 'Elevator Repair',
      heroLine: 'Accurate fault diagnosis before parts and labour are committed.',
      heroIntro: 'BTI investigates operating symptoms, isolates likely causes, explains the repair direction and checks the lift carefully before returning it to service.',
      overviewTitle: 'Repair decisions based on evidence, not guesswork.',
      insightTitle: 'A symptom is not always the source of the fault.',
      insightCopy: 'Door failures, levelling problems, noise, vibration and control errors can have several causes. Structured diagnosis helps avoid unnecessary component replacement.',
      insightPoints: [['Fault isolation', 'Error history, operating behaviour and relevant components are checked systematically.'], ['Clear recommendation', 'The proposed repair, component need and expected outcome are explained before approved work.'], ['Return-to-service check', 'Operation is tested after repair with attention to the original fault and associated functions.']],
      scopeContext: 'systematic diagnosis, suitable component selection and post-repair verification',
      benefitContext: 'target the actual fault and restore operation with fewer avoidable interventions',
      processContext: 'the cause is understood before repair work proceeds',
      applicationContext: 'for intermittent faults, breakdowns, abnormal noise, door issues and ride problems',
      image: '/assets/images/elevator-repair-overview-generated.png',
      related: ['elevator-spare-parts', 'elevator-maintenance', 'elevator-inspection']
    },
    'elevator-amc': {
      title: 'Annual Maintenance Contract (AMC)',
      heroLine: 'Structured elevator care with planned visits and accountable follow-up.',
      heroIntro: 'An AMC turns maintenance into an organised service programme shaped around equipment type, building use and the level of coverage required.',
      overviewTitle: 'Predictable servicing for buildings that depend on their lifts.',
      insightTitle: 'The right AMC reflects how the elevator is actually used.',
      insightCopy: 'A lightly used home lift and a busy commercial passenger lift require different attention. Service frequency and coverage should follow duty, condition and building expectations.',
      insightPoints: [['Planned calendar', 'Visits are scheduled so preventive attention does not depend on a breakdown.'], ['Service continuity', 'Observations build over time, helping recurring patterns and wear become easier to track.'], ['Coverage clarity', 'The agreed service scope and exclusions are discussed so building teams know what to expect.']],
      scopeContext: 'a defined visit schedule, preventive checks and transparent service observations',
      benefitContext: 'make maintenance more consistent and building planning more predictable',
      processContext: 'the agreed service plan remains organised, traceable and relevant to equipment use',
      applicationContext: 'for residential, commercial, hospitality and institutional lift operations',
      image: '/assets/images/elevator-amc-overview-generated.png',
      related: ['elevator-maintenance', 'elevator-inspection', 'elevator-repair']
    },
    'elevator-inspection': {
      title: 'Elevator Inspection & Safety Check',
      heroLine: 'A focused view of equipment condition, operation and safety-critical details.',
      heroIntro: 'BTI inspections examine visible condition, operating behaviour and key safety-related functions to identify concerns and support informed maintenance decisions.',
      overviewTitle: 'Understand the condition of your elevator before deciding the next step.',
      insightTitle: 'An inspection turns uncertainty into an actionable picture.',
      insightCopy: 'A structured review helps distinguish immediate concerns from routine wear and longer-term improvement opportunities.',
      insightPoints: [['Operational review', 'Travel, levelling, doors, controls, alarms and user interfaces are observed in operation.'], ['Condition review', 'Accessible mechanical and electrical areas are checked for wear, damage or irregularity.'], ['Priority guidance', 'Findings are organised to help building teams plan maintenance, repair or modernization.']],
      scopeContext: 'visible condition checks, functional observations and safety-focused review',
      benefitContext: 'identify concerns earlier and support better maintenance or upgrade decisions',
      processContext: 'observations are recorded clearly and converted into practical priorities',
      applicationContext: 'before handover, after recurring issues or as part of periodic condition review',
      image: '/assets/images/elevator-inspection-overview-generated.png',
      related: ['elevator-maintenance', 'elevator-modernization', 'elevator-amc']
    },
    'elevator-spare-parts': {
      title: 'Elevator Spare Parts',
      heroLine: 'Component support matched to the diagnosed system requirement.',
      heroIntro: 'From door and control components to buttons, sensors, ropes and electrical parts, BTI helps identify suitable replacements for existing lift systems.',
      overviewTitle: 'The right component, selected for the right reason.',
      insightTitle: 'Compatibility matters as much as availability.',
      insightCopy: 'A part must suit the equipment interface, ratings, dimensions and operating role. Assessment before ordering helps reduce delays and avoid mismatched replacements.',
      insightPoints: [['Requirement confirmation', 'The affected component, symptoms and available equipment details are reviewed first.'], ['Compatibility check', 'Electrical, mechanical and dimensional requirements are considered before recommendation.'], ['Replacement support', 'Approved components can be fitted and operation checked as part of the repair scope.']],
      scopeContext: 'component identification, compatibility review and replacement guidance',
      benefitContext: 'support targeted repairs and avoid unsuitable or unnecessary part changes',
      processContext: 'the replacement is linked to a confirmed requirement and checked after fitting',
      applicationContext: 'across passenger, home, goods and hydraulic lift systems',
      image: '/assets/images/elevator-spare-parts-overview-generated.png',
      related: ['elevator-repair', 'elevator-modernization', 'elevator-maintenance']
    },
    'custom-elevator-solutions': {
      title: 'Custom Elevator Solutions',
      heroLine: 'Elevator planning shaped around unusual spaces and specific expectations.',
      heroIntro: 'BTI brings building constraints, user needs, capacity, finishes and equipment choices together in one coordinated project direction.',
      overviewTitle: 'Start with the building, then engineer the elevator around it.',
      insightTitle: 'Custom does not mean complicated when priorities are clear.',
      insightCopy: 'A strong custom solution balances space, movement, appearance, maintenance access and budget instead of treating cabin design as a separate decision.',
      insightPoints: [['Requirement discovery', 'Users, traffic, load, travel and visual expectations are defined at the beginning.'], ['Integrated planning', 'Shaft, structure, equipment, cabin and finishes are considered as one coordinated system.'], ['Project guidance', 'Options and trade-offs are explained so the chosen direction remains practical to build and maintain.']],
      scopeContext: 'site constraints, traffic needs, capacity, finishes and long-term maintenance access',
      benefitContext: 'create a lift solution that fits the building instead of forcing a standard arrangement',
      processContext: 'design choices remain coordinated from early planning through installation',
      applicationContext: 'for premium homes, hotels, offices and buildings with constrained or distinctive spaces',
      image: '/assets/images/custom-elevator-solutions-overview-generated.png',
      related: ['elevator-installation', 'elevator-modernization', 'elevator-inspection']
    }
  };

  var slug = window.location.pathname.split('/').filter(Boolean).pop();
  var data = services[slug];
  var page = document.querySelector('.product-page');
  if (!data || !page) return;

  function lowerFirst(text) {
    return text ? text.charAt(0).toLowerCase() + text.slice(1) : text;
  }

  var hero = page.querySelector('.product-hero');
  var heroHeadline = hero && hero.querySelector('.product-hero-headline');
  if (heroHeadline) heroHeadline.textContent = data.heroLine;
  if (heroHeadline && heroHeadline.nextElementSibling && heroHeadline.nextElementSibling.tagName === 'P') {
    heroHeadline.nextElementSibling.textContent = data.heroIntro;
  }

  if (hero) {
    var trust = document.createElement('section');
    trust.className = 'service-trust-strip';
    trust.setAttribute('aria-label', 'BTI service principles');
    trust.innerHTML = '<div class="container"><ul class="service-trust-grid">' +
      '<li><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><span><strong>Condition-led assessment</strong>Recommendations begin with the equipment</span></li>' +
      '<li><i class="fa-solid fa-clipboard-check" aria-hidden="true"></i><span><strong>Clear service scope</strong>Understand the proposed work</span></li>' +
      '<li><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span><strong>Safety-focused execution</strong>Checks at every relevant stage</span></li>' +
      '<li><i class="fa-solid fa-headset" aria-hidden="true"></i><span><strong>Responsive support</strong>Practical guidance after handover</span></li>' +
      '</ul></div>';
    hero.insertAdjacentElement('afterend', trust);
  }

  var overview = page.querySelector('.overview-copy .section-heading');
  if (overview) overview.textContent = data.overviewTitle;

  page.querySelectorAll('.product-section').forEach(function (section) {
    var kicker = section.querySelector('.section-kicker');
    if (!kicker) return;
    var label = kicker.textContent.trim().toLowerCase();
    var cards = section.querySelectorAll('.feature-card, .application-card');
    cards.forEach(function (card) {
      var heading = card.querySelector('h3');
      var copy = card.querySelector('p');
      var icon = card.querySelector('.feature-icon');
      if (!heading || !copy) return;
      var item = lowerFirst(heading.textContent.trim());
      if (label.indexOf('included') !== -1) {
        if (icon) icon.className = 'fa-solid fa-check feature-icon';
        copy.textContent = 'We address ' + item + ' with attention to ' + data.scopeContext + '.';
      } else if (label.indexOf('benefit') !== -1) {
        if (icon) icon.className = 'fa-solid fa-arrow-trend-up feature-icon';
        copy.textContent = heading.textContent.trim() + ' helps ' + data.benefitContext + '.';
      } else if (label.indexOf('process') !== -1) {
        copy.textContent = 'This step ensures ' + data.processContext + '.';
      } else if (label.indexOf('application') !== -1) {
        if (icon) icon.className = 'fa-solid fa-building feature-icon';
        copy.textContent = 'Planning is adapted for ' + item + ', ' + data.applicationContext + '.';
      }
    });
  });

  var overviewSection = page.querySelector('.overview-grid') && page.querySelector('.overview-grid').closest('.product-section');
  if (overviewSection) {
    var insight = document.createElement('section');
    insight.className = 'service-insight';
    insight.setAttribute('aria-labelledby', 'service-insight-title');
    insight.innerHTML = '<div class="container service-insight-grid">' +
      '<div class="service-insight-media"><img src="' + data.image + '" alt="' + data.title + ' service detail" loading="lazy"></div>' +
      '<div class="service-insight-copy"><p class="section-kicker">What makes the difference</p><h2 id="service-insight-title">' + data.insightTitle + '</h2><p>' + data.insightCopy + '</p><ul class="service-insight-list">' +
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
    related.setAttribute('aria-labelledby', 'related-services-title');
    related.innerHTML = '<div class="container"><div class="service-related-head"><div><p class="section-kicker">Continue exploring</p><h2 id="related-services-title">Related elevator services</h2></div><a href="/services/">View all services <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div><div class="service-related-grid">' +
      data.related.map(function (relatedSlug) {
        var item = services[relatedSlug];
        return '<article class="service-related-card"><img src="' + item.image + '" alt="' + item.title + '" loading="lazy"><div><p>BTI Elevator Services</p><h3>' + item.title + '</h3><a href="/services/' + relatedSlug + '/">Explore service <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div></article>';
      }).join('') + '</div></div>';
    finalCta.insertAdjacentElement('beforebegin', related);
  }
}());
