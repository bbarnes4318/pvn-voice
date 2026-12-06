export function mountTechnologyExperience(root) {
  if (!root) return () => {};
  const listeners = [];
  const on = (el, type, fn) => { if (!el) return; el.addEventListener(type, fn); listeners.push(() => el.removeEventListener(type, fn)); };
  const q = (selector) => root.querySelector(selector);
  const qa = (selector) => Array.from(root.querySelectorAll(selector));
  const steps = [
    ['Customer record located', "Mary · synthetic customer record. Access is checked against the current user's role.", 'Customer context retrieved for review.'],
    ['Relevant information retrieved', 'Existing coverage and permitted record details are assembled for the agent.', 'Coverage context ready for comparison.'],
    ['Coverage options presented', 'Available options are organized for a licensed agent to evaluate. No recommendation is executed automatically.', 'Options presented for licensed review.'],
    ['Application workflow prepared', 'A draft application checklist is prepared using synthetic information.', 'Draft only · nothing submitted.'],
    ['Human approval requested', 'A licensed agent must review the information and authorize the next action.', 'Approval required · execution paused.'],
    ['Onboarding follow-up prepared', 'After the required approval, a follow-up could be scheduled using authorized customer information.', 'Illustrative completion · no real appointment created.'],
  ];
  const contextStates = [
    ['Located','Mary · Example customer','Record found · role-aware access',['Available','Review pending','Not prepared','Not scheduled']],
    ['Context ready','Customer context','Permitted information retrieved',['Available','Retrieved','Not prepared','Not scheduled']],
    ['Review required','Coverage options','Licensed agent comparison required',['Available','Options organized','Not prepared','Not scheduled']],
    ['Draft ready','Application workspace','Synthetic draft · not submitted',['Available','Review required','Draft prepared','Not scheduled']],
    ['Approval required','Licensed approval','Execution paused for authorization',['Available','Review required','Awaiting approval','Not scheduled']],
    ['Prepared only','Onboarding follow-up','Conditional on authorization · no appointment created',['Available','Review required','Not submitted','Draft follow-up']]
  ];
  const fieldLabels = ['Customer record','Existing coverage','Application','Onboarding'];
  let index = 0, timer = null;
  const play = q('[data-action="play"]');
  const stop = () => { if (timer !== null) clearInterval(timer); timer = null; if (play) { play.textContent = 'Play demo'; play.setAttribute('aria-pressed', 'false'); } };
  const update = (next, announce = true) => { index = Math.max(0, Math.min(steps.length - 1, next)); const [title, detail, result] = steps[index]; q('#q-count').textContent = String(index + 1).padStart(2, '0') + ' / 06'; q('#q-title').textContent = title; q('#q-detail').textContent = detail; q('#q-result').textContent = result; const [status, name, sub, fields] = contextStates[index]; q('#q-context-status').textContent = status; q('#q-context-name').textContent = name; q('#q-context-sub').textContent = sub; q('#q-context-fields').querySelectorAll('strong').forEach((el, i) => { el.textContent = fields[i]; }); q('#q-progress').style.width = ((index + 1) / steps.length * 100) + '%'; q('.concept-workspace').dataset.stage = String(index); qa('[data-step]').forEach((el, i) => { el.classList.toggle('done', i < index); if (i === index) el.setAttribute('aria-current', 'step'); else el.removeAttribute('aria-current'); }); q('[data-action="prev"]').disabled = index === 0; q('[data-action="next"]').disabled = index === steps.length - 1; if (announce) q('#q-live').textContent = 'Step ' + (index + 1) + ': ' + title; if (index === steps.length - 1) stop(); };
  qa('[data-step]').forEach((el) => on(el, 'click', () => { stop(); update(Number(el.dataset.step)); }));
  on(q('[data-action="prev"]'), 'click', () => { stop(); update(index - 1); });
  on(q('[data-action="next"]'), 'click', () => { stop(); update(index + 1); });
  on(q('[data-action="reset"]'), 'click', () => { stop(); update(0); });
  on(play, 'click', () => { if (timer !== null) { stop(); return; } if (index === steps.length - 1) update(0); play.textContent = 'Pause demo'; play.setAttribute('aria-pressed', 'true'); timer = setInterval(() => update(index + 1), 3500); });
  qa('[data-route]').forEach((el) => on(el, 'click', () => { const scenario = el.dataset.route; const fail = scenario === 'failover', voice = scenario === 'intelligent'; q('.route-grid').dataset.scenario = scenario; qa('[data-route]').forEach((item) => item.setAttribute('aria-pressed', String(item === el))); q('#carrier-a').textContent = fail ? '503 · simulated failure' : voice ? 'Not selected' : 'Selected route'; q('#carrier-b').textContent = fail ? 'Next configured route' : 'Standby'; q('#voice-state').textContent = voice ? 'Speech / model / tools' : 'Separate integration'; q('#route-message').textContent = fail ? 'Carrier failure: routing advances to the next configured carrier. Busy, decline and hangup responses are not retried. Illustration only.' : voice ? 'Intelligent voice: a separate integration path combines speech recognition, reasoning, synthesis and authorized workflow tools. Illustrative, not a shared deployment.' : 'Normal route: the configured primary carrier is selected. Architecture demonstration, not live traffic.'; }));
  const menu = q('.menu'), nav = q('#tech-navigation');
  const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
  on(menu, 'click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
  on(nav, 'click', (event) => { if (event.target.closest('a')) closeMenu(); });
  on(root, 'keydown', (event) => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
  qa('img').forEach((img) => { const fallback = () => { img.hidden = true; const next = img.nextElementSibling; if (next?.classList.contains('fixture-fallback')) next.hidden = false; }; on(img, 'error', fallback); on(img, 'load', () => { img.hidden = false; const next = img.nextElementSibling; if (next?.classList.contains('fixture-fallback')) next.hidden = true; }); if (img.complete && img.naturalWidth === 0) fallback(); });
  const studio = q('#studio-image');
  const captures = { desk: ['take-machine-studio.png', 'Editorial desk'], hosts: ['take-machine-hosts.png', 'Synthetic host configuration'], episode: ['take-machine-episode.png', 'Episode production'] };
  qa('[data-studio]').forEach((button) => on(button, 'click', () => { const [file, caption] = captures[button.dataset.studio]; qa('[data-studio]').forEach((item) => item.setAttribute('aria-pressed', String(item === button))); studio.hidden = false; studio.nextElementSibling.hidden = true; studio.alt = 'Take Machine ' + caption + ' acceptance fixture'; studio.src = '/images/technology/' + file; q('#studio-caption').textContent = 'Take Machine ' + caption + ' · repository acceptance fixture'; }));
  const audio = q('#episode-audio');
  const audioError = () => { q('#audio-fallback').hidden = false; };
  on(audio, 'playing', () => { q('#audio-fallback').hidden = true; q('.episode-art').classList.add('playing'); }); on(audio, 'pause', () => q('.episode-art').classList.remove('playing')); on(audio, 'ended', () => q('.episode-art').classList.remove('playing'));
  on(audio, 'error', audioError); on(audio.querySelector('source'), 'error', audioError);
  update(0, false);
  return () => { stop(); listeners.forEach((off) => off()); };
}
