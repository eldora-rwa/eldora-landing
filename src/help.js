import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { landingFaqs as FAQ } from "./data/landingFaqs.js";

{
const ICONS = {"trendUp": "<path d=\"M240,56v64a8,8,0,0,1-16,0V75.31l-82.34,82.35a8,8,0,0,1-11.32,0L96,123.31,29.66,189.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0L136,140.69,212.69,64H168a8,8,0,0,1,0-16h64A8,8,0,0,1,240,56Z\"/>", "trendDown": "<path d=\"M240,128v64a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h44.69L136,107.31l-34.34,34.35a8,8,0,0,1-11.32,0l-72-72A8,8,0,0,1,29.66,58.34L96,124.69l34.34-34.35a8,8,0,0,1,11.32,0L224,172.69V128a8,8,0,0,1,16,0Z\"/>", "check": "<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z\"/>", "brain": "<path d=\"M248,124a56.11,56.11,0,0,0-32-50.61V72a48,48,0,0,0-88-26.49A48,48,0,0,0,40,72v1.39a56,56,0,0,0,0,101.2V176a48,48,0,0,0,88,26.49A48,48,0,0,0,216,176v-1.41A56.09,56.09,0,0,0,248,124ZM88,208a32,32,0,0,1-31.81-28.56A55.87,55.87,0,0,0,64,180h8a8,8,0,0,0,0-16H64A40,40,0,0,1,50.67,86.27,8,8,0,0,0,56,78.73V72a32,32,0,0,1,64,0v68.26A47.8,47.8,0,0,0,88,128a8,8,0,0,0,0,16,32,32,0,0,1,0,64Zm104-44h-8a8,8,0,0,0,0,16h8a55.87,55.87,0,0,0,7.81-.56A32,32,0,1,1,168,144a8,8,0,0,0,0-16,47.8,47.8,0,0,0-32,12.26V72a32,32,0,0,1,64,0v6.73a8,8,0,0,0,5.33,7.54A40,40,0,0,1,192,164Zm16-52a8,8,0,0,1-8,8h-4a36,36,0,0,1-36-36V80a8,8,0,0,1,16,0v4a20,20,0,0,0,20,20h4A8,8,0,0,1,208,112ZM60,120H56a8,8,0,0,1,0-16h4A20,20,0,0,0,80,84V80a8,8,0,0,1,16,0v4A36,36,0,0,1,60,120Z\"/>", "chartLine": "<path d=\"M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0v94.37L90.73,98a8,8,0,0,1,10.07-.38l58.81,44.11L218.73,90a8,8,0,1,1,10.54,12l-64,56a8,8,0,0,1-10.07.38L96.39,114.29,40,163.63V200H224A8,8,0,0,1,232,208Z\"/>", "globe": "<path d=\"M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm88,104a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48ZM40,128a87.61,87.61,0,0,1,3.33-24H81.84a157.44,157.44,0,0,0,0,48H43.33A87.61,87.61,0,0,1,40,128ZM154,88H102a115.11,115.11,0,0,1,26-45A115.27,115.27,0,0,1,154,88Zm52.33,0H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM107.59,42.4A135.28,135.28,0,0,0,85.29,88H49.63A88.29,88.29,0,0,1,107.59,42.4ZM49.63,168H85.29a135.28,135.28,0,0,0,22.3,45.6A88.29,88.29,0,0,1,49.63,168Zm98.78,45.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z\"/>", "bookmark": "<path d=\"M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z\"/>", "chat": "<path d=\"M128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z\"/>", "donut": "<path d=\"M128,24a8,8,0,0,0-8,8V88a8,8,0,0,0,8,8,32,32,0,1,1-27.72,16,8,8,0,0,0-2.93-10.93l-48.5-28A8,8,0,0,0,37.92,76,104,104,0,1,0,128,24ZM48.09,91.1,83,111.26A48.09,48.09,0,0,0,80,128c0,1.53.08,3,.22,4.52L41.28,143A88.16,88.16,0,0,1,48.09,91.1Zm-2.67,67.31,39-10.44A48.1,48.1,0,0,0,120,175.32v40.31A88.2,88.2,0,0,1,45.42,158.41ZM136,215.63V175.32a48,48,0,0,0,0-94.65V40.36a88,88,0,0,1,0,175.27Z\"/>", "out": "<path d=\"M224,104a8,8,0,0,1-16,0V59.32l-66.33,66.34a8,8,0,0,1-11.32-11.32L196.68,48H152a8,8,0,0,1,0-16h64a8,8,0,0,1,8,8Zm-40,24a8,8,0,0,0-8,8v72H48V80h72a8,8,0,0,0,0-16H48A16,16,0,0,0,32,80V208a16,16,0,0,0,16,16H176a16,16,0,0,0,16-16V136A8,8,0,0,0,184,128Z\"/>", "bar": "<path d=\"M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z\"/>", "code": "<path d=\"M58.34,101.66l-32-32a8,8,0,0,1,0-11.32l32-32A8,8,0,0,1,69.66,37.66L43.31,64,69.66,90.34a8,8,0,0,1-11.32,11.32Zm40,0a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0,0-11.32l-32-32A8,8,0,0,0,98.34,37.66L124.69,64,98.34,90.34A8,8,0,0,0,98.34,101.66ZM200,40H176a8,8,0,0,0,0,16h24V200H56V136a8,8,0,0,0-16,0v64a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Z\"/>", "crown": "<path d=\"M248,80a28,28,0,1,0-51.12,15.77l-26.79,33L146,73.4a28,28,0,1,0-36.06,0L85.91,128.74l-26.79-33a28,28,0,1,0-26.6,12L47,194.63A16,16,0,0,0,62.78,208H193.22A16,16,0,0,0,209,194.63l14.47-86.85A28,28,0,0,0,248,80ZM128,40a12,12,0,1,1-12,12A12,12,0,0,1,128,40ZM24,80A12,12,0,1,1,36,92,12,12,0,0,1,24,80ZM220,92a12,12,0,1,1,12-12A12,12,0,0,1,220,92Z\"/>", "clock": "<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z\"/>", "info": "<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z\"/>", "caret": "<path d=\"M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z\"/>", "caretR": "<path d=\"M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z\"/>", "minus": "<path d=\"M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z\"/>", "plus": "<path d=\"M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z\"/>", "linkedin": "<path d=\"M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24ZM96,176a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0ZM88,96a12,12,0,1,1,12-12A12,12,0,0,1,88,96Zm96,80a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140Z\"/>", "arrowR": "<path d=\"M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z\"/>", "x": "<path d=\"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z\"/>", "list": "<path d=\"M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z\"/>", "rocket": "<path d=\"M152,224a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,224ZM128,112a12,12,0,1,0-12-12A12,12,0,0,0,128,112Zm95.62,43.83-12.36,55.63a16,16,0,0,1-25.51,9.11L158.51,200h-61L70.25,220.57a16,16,0,0,1-25.51-9.11L32.38,155.83a16.09,16.09,0,0,1,3.32-13.71l28.56-34.26a123.07,123.07,0,0,1,8.57-36.67c12.9-32.34,36-52.63,45.37-59.85a16,16,0,0,1,19.6,0c9.34,7.22,32.47,27.51,45.37,59.85a123.07,123.07,0,0,1,8.57,36.67l28.56,34.26A16.09,16.09,0,0,1,223.62,155.83ZM99.43,184h57.14c21.12-37.54,25.07-73.48,11.74-106.88C156.55,47.64,134.49,29,128,24c-6.51,5-28.57,23.64-40.33,53.12C74.36,110.52,78.31,146.46,99.43,184Zm-15,5.85Q68.28,160.5,64.83,132.16L48,152.36,60.36,208l.18-.13ZM208,152.36l-16.83-20.2q-3.42,28.28-19.56,57.69l23.85,18,.18.13Z\"/>", "coins": "<path d=\"M184,89.57V84c0-25.08-37.83-44-88-44S8,58.92,8,84v40c0,20.89,26.25,37.49,64,42.46V172c0,25.08,37.83,44,88,44s88-18.92,88-44V132C248,111.3,222.58,94.68,184,89.57ZM232,132c0,13.22-30.79,28-72,28-3.73,0-7.43-.13-11.08-.37C170.49,151.77,184,139,184,124V105.74C213.87,110.19,232,122.27,232,132ZM72,150.25V126.46A183.74,183.74,0,0,0,96,128a183.74,183.74,0,0,0,24-1.54v23.79A163,163,0,0,1,96,152,163,163,0,0,1,72,150.25Zm96-40.32V124c0,8.39-12.41,17.4-32,22.87V123.5C148.91,120.37,159.84,115.71,168,109.93ZM96,56c41.21,0,72,14.78,72,28s-30.79,28-72,28S24,97.22,24,84,54.79,56,96,56ZM24,124V109.93c8.16,5.78,19.09,10.44,32,13.57v23.37C36.41,141.4,24,132.39,24,124Zm64,48v-4.17c2.63.1,5.29.17,8,.17,3.88,0,7.67-.13,11.39-.35A121.92,121.92,0,0,0,120,171.41v23.46C100.41,189.4,88,180.39,88,172Zm48,26.25V174.4a179.48,179.48,0,0,0,24,1.6,183.74,183.74,0,0,0,24-1.54v23.79a165.45,165.45,0,0,1-48,0Zm64-3.38V171.5c12.91-3.13,23.84-7.79,32-13.57V172C232,180.39,219.59,189.4,200,194.87Z\"/>", "shield": "<path d=\"M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z\"/>", "arrowDown": "<path d=\"M50.34,117.66a8,8,0,0,1,11.32-11.32L120,164.69V32a8,8,0,0,1,16,0V164.69l58.34-58.35a8,8,0,0,1,11.32,11.32l-72,72a8,8,0,0,1-11.32,0ZM216,208H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z\"/>", "search": "<path d=\"M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z\"/>", "caretL": "<path d=\"M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z\"/>", "caretR2": "<path d=\"M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z\"/>", "chatDots": "<path d=\"M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128ZM84,116a12,12,0,1,0,12,12A12,12,0,0,0,84,116Zm88,0a12,12,0,1,0,12,12A12,12,0,0,0,172,116Zm60,12A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-16,0A88,88,0,1,0,51.81,172.06a8,8,0,0,1,.66,6.54L40,216,77.4,203.53a7.85,7.85,0,0,1,2.53-.42,8,8,0,0,1,4,1.08A88,88,0,0,0,216,128Z\"/>", "caretDown": "<path d=\"M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z\"/>"};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const icon = k => `<svg class="ic" viewBox="0 0 256 256" aria-hidden="true">${ICONS[k]}</svg>`;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const G = typeof gsap !== 'undefined';
if (G && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);


const esc = t => t.replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
$('#qs').innerHTML = FAQ.map(([c, q, a], i) => `<div class="q" data-cat="${c}" data-i="${i}"><button aria-expanded="false" aria-controls="a${i}" id="b${i}"><span class="qt">${esc(q)}</span>${icon('caretDown')}</button><div class="a" id="a${i}" role="region" aria-labelledby="b${i}"><p>${esc(a)}</p></div></div>`).join('');
const items = $$('.q');

function toggle(q, open) {
  const a = $('.a', q), b = $('button', q);
  open = open ?? !q.classList.contains('open');
  q.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
  if (!G) { a.style.height = open ? 'auto' : '0'; return; }
  gsap.to(a, { height: open ? 'auto' : 0, duration: .5, ease: 'expo.inOut' });
  if (open) gsap.fromTo($('p', a), { y: -8, opacity: 0 }, { y: 0, opacity: 1, duration: .5, delay: .1, ease: 'expo.out' });
}
items.forEach(q => $('button', q).addEventListener('click', () => toggle(q)));
toggle(items[0], true);

/* search and topic filter */
let cat = null;
const input = $('#q');
const CAT_NAMES = { start: 'Getting Started', invest: 'Investing and assets', security: 'Security and contact', withdraw: 'Withdrawals' };
function filter() {
  const term = input.value.trim().toLowerCase(); let shown = 0;
  items.forEach((q, i) => {
    const [c, qt, at] = FAQ[i];
    const hit = (!cat || c === cat) && (!term || (qt + ' ' + at).toLowerCase().includes(term));
    const was = q.style.display !== 'none';
    q.style.display = hit ? '' : 'none'; if (hit) shown++;
    const t = $('.qt', q), p = $('.a p', q);
    if (term && hit) { const rx = new RegExp('(' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'); t.innerHTML = esc(qt).replace(rx, '<mark>$1</mark>'); p.innerHTML = esc(at).replace(rx, '<mark>$1</mark>'); }
    else { t.textContent = qt; p.textContent = at; }
    if (hit && !was && G) gsap.fromTo(q, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .45, ease: 'expo.out' });
  });
  if (term && shown) { const first = items.find(q => q.style.display !== 'none'); if (!first.classList.contains('open')) toggle(first, true); }
  $('#empty').style.display = shown ? 'none' : 'block';
  $('#faqTitle').textContent = cat ? CAT_NAMES[cat] : (term ? `Results for “${input.value.trim()}”` : 'Popular questions');
  $('#clear').hidden = !(cat || term);
}
input.addEventListener('input', filter);
$$('.cat').forEach(b => b.addEventListener('click', () => {
  cat = cat === b.dataset.cat ? null : b.dataset.cat;
  $$('.cat').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.cat === cat)));
  filter();
  if (cat && G && window.scrollY < 300) gsap.to(window, { duration: .01 });
  $('#faq').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}));
$('#clear').addEventListener('click', () => { cat = null; input.value = ''; $$('.cat').forEach(x => x.setAttribute('aria-pressed', 'false')); filter(); });
addEventListener('keydown', e => { if (e.key === '/' && document.activeElement !== input) { e.preventDefault(); input.focus(); } });

if (G) {
  /* nav: full bar at top, pill once you scroll */
  const shell = $('#navShell');
  const nv = () => { const W = innerWidth, pad = W < 1000 ? 20 : Math.min(120, W*.0833);
    return { a:{'--nw':W+'px','--np':pad+'px','--nt':'0px','--nr':'0px','--nb':0}, b:{'--nw':Math.min(1200, W-32)+'px','--np':(W<1000?12:32)+'px','--nt':(W<700?12:16)+'px','--nr':'999px','--nb':1} }; };
  let tw; const make = () => { const v = nv(); tw && tw.kill(); gsap.set(shell, v.a); tw = gsap.to(shell, { ...v.b, duration: .7, ease: 'expo.inOut', paused: true }); };
  make(); addEventListener('resize', () => { const p = tw.progress(); make(); tw.progress(p); });
  ScrollTrigger.create({ start: 80, onEnter: () => tw.play(), onLeaveBack: () => tw.reverse() });

  if (!reduce) {
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .from('.nav-shell > *', { y: -12, opacity: 0, duration: .8, stagger: .06 })
      .from('.hx', { y: 26, opacity: 0, duration: 1, stagger: .1 }, .1)
      .from('.cat', { y: 40, opacity: 0, duration: 1, stagger: .08 }, .35)
      .from('.cat .bx', { scale: .4, rotate: -20, duration: .8, stagger: .08, ease: 'back.out(2)' }, .5);
    gsap.from('.q', { y: 24, opacity: 0, duration: .8, stagger: .05, ease: 'expo.out', scrollTrigger: { trigger: '#qs', start: 'top 88%' } });
    gsap.from('.still', { y: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.still', start: 'top 90%' } });
    gsap.from('.r', { y: 40, opacity: 0, duration: 1, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.rs', start: 'top 90%' } });
    gsap.from('.r img', { y: 20, rotate: 12, scale: .7, duration: 1, stagger: .1, ease: 'back.out(1.8)', scrollTrigger: { trigger: '.rs', start: 'top 90%' } });
    gsap.fromTo('#wordmark', { yPercent: 100 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: .6 } });
  }
}
/* ASCII ripple background for "Still need help?" */
{
  const cv = $('#ascii'), box = $('.still'), ctx = cv.getContext('2d');
  const CH = ' .·:-=+*#%@';
  const CW = 9, RH = 14;
  let W = 0, H = 0, cols = 0, rows = 0, dpr = 1, run = false, raf = 0, t0 = performance.now();
  const drops = [];
  let px = null, py = null, pa = 0;
  function size() { const r = box.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height; cv.width = W*dpr; cv.height = H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    cols = Math.ceil(W / CW); rows = Math.ceil(H / RH);
    ctx.font = '500 12px ui-monospace, "JetBrains Mono", Menlo, monospace'; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; }
  function frame(now) {
    const t = (now - t0) / 1000; ctx.clearRect(0, 0, W, H);
    const cx = W/2, cy = H/2;
    pa += ((px === null ? 0 : 1) - pa) * .06;
    for (let k = drops.length - 1; k >= 0; k--) if (t - drops[k].t > 3.2) drops.splice(k, 1);
    for (let j = 0; j < rows; j++) {
      const y = j*RH + RH/2;
      for (let i = 0; i < cols; i++) {
        const x = i*CW + CW/2;
        const d = Math.hypot(x - cx, y - cy) / 300;
        let v = Math.sin(d*14 - t*2.4) * .5 + .5;
        v *= Math.min(1, d*1.6) * Math.max(0, 1.25 - d*.55);
        if (pa > .01) { const qd = Math.hypot(x - px, y - py) / 300; v += pa * Math.max(0, Math.sin(qd*22 - t*5)) * Math.max(0, .55 - qd) * 1.4; }
        for (const dr of drops) { const age = t - dr.t, qd = Math.hypot(x - dr.x, y - dr.y) / 300, front = age*.7;
          const w = Math.exp(-Math.pow((qd - front) / .05, 2)) * (1 - age/3.2); v += w * 1.2; }
        if (v < .06) continue;
        v = Math.min(1, v);
        const ci = Math.min(CH.length - 1, Math.floor(v * CH.length));
        const a = .14 + v*.56;
        ctx.fillStyle = v > .62 ? `rgba(0,70,254,${a})` : `rgba(108,147,255,${a*.85})`;
        ctx.fillText(CH[ci], x, y);
      }
    }
    if (run && !reduce) raf = requestAnimationFrame(frame);
  }
  size(); addEventListener('resize', () => { size(); if (!run) frame(performance.now()); });
  box.addEventListener('pointermove', e => { const r = box.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; });
  box.addEventListener('pointerleave', () => { px = py = null; });
  box.addEventListener('pointerdown', e => { const r = box.getBoundingClientRect(); drops.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: (performance.now() - t0)/1000 }); });
  new IntersectionObserver(es => es.forEach(e => { const on = e.isIntersecting;
    if (on && !run) { run = true; raf = requestAnimationFrame(frame); }
    if (!on) { run = false; cancelAnimationFrame(raf); } })).observe(box);
  frame(performance.now());
}
if (location.hash === '#faq') setTimeout(() => $('#faq').scrollIntoView(), 50);
}
