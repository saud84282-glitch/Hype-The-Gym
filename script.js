// Hype The Gym — navigation and lightweight FAQ assistant
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const launcher = document.getElementById('chatLauncher');
const panel = document.getElementById('chatPanel');
const closeChat = document.getElementById('chatClose');
const messages = document.getElementById('chatMessages');
const form = document.getElementById('chatForm');
const input = document.getElementById('chatInput');

function toggleChat(open) {
  panel.classList.toggle('open', open);
  panel.setAttribute('aria-hidden', String(!open));
  if (open) input.focus();
}
launcher.addEventListener('click', () => toggleChat(!panel.classList.contains('open')));
closeChat.addEventListener('click', () => toggleChat(false));

function addMessage(text, type) {
  const bubble = document.createElement('div');
  bubble.className = type === 'user' ? 'user-msg' : 'bot-msg';
  bubble.textContent = text;
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}
function getReply(question) {
  const q = question.toLowerCase();
  if (/address|location|where|map|direction/.test(q))
    return 'We are at COMM-8, Kashiram Chowk, Midpoint Mart, Plot No 7 C, Siddharth Vihar, Indirapuram, Ghaziabad, UP 201009. Use the Google Maps directions link in the Contact section.';
  if (/phone|call|contact|number|whatsapp/.test(q))
    return 'You can call or WhatsApp Hype The Gym at +91 92898 31118.';
  if (/time|timing|open|close|hour/.test(q))
    return 'The listing shows the gym closing at 10:30 PM. Please call +91 92898 31118 to confirm today’s opening and closing hours.';
  if (/fee|price|cost|membership|plan|join/.test(q))
    return 'For current membership fees, offers and plans, please WhatsApp the gym directly at +91 92898 31118. We don’t want to share outdated pricing.';
  if (/trainer|personal|coach/.test(q))
    return 'The gym listing highlights supportive trainers and personalized guidance. Contact the team to ask about current trainer availability.';
  if (/equipment|machine|facility|steam/.test(q))
    return 'The listing mentions free weights, resistance machines and facilities including steam baths and clean restrooms. Please contact the gym to confirm what is currently available.';
  if (/hello|hi|hey/.test(q))
    return 'Hey! Welcome to Hype The Gym. Ask me about location, timings, trainers or membership.';
  return 'I can help with the gym location, contact number, listed timings, facilities and membership enquiries. For anything else, WhatsApp the team at +91 92898 31118.';
}
function ask(question) {
  const clean = question.trim();
  if (!clean) return;
  addMessage(clean, 'user');
  input.value = '';
  window.setTimeout(() => addMessage(getReply(clean), 'bot'), 250);
}
form.addEventListener('submit', event => {
  event.preventDefault();
  ask(input.value);
});
document.querySelectorAll('.quick-questions button').forEach(button => {
  button.addEventListener('click', () => ask(button.dataset.question));
});
