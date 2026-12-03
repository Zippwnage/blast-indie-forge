
'use strict';

// Fill in the verified itch.io URL and contact email to enable their controls.
const contact = { itchUrl: 'https://zippwnage.itch.io/', email: 'umbraegissaga@gmail.com' };
const tiles = [...document.querySelectorAll('.tile')];
const spriteData = [
  [
    "Malandro",
    "Malandro",
    "Personagem",
    "Character",
    "24 × 24 px",
    "Classe jogável com opções de combate à distância com arco e de ataque corpo a corpo.",
    "A playable class with ranged bow attacks and melee options.",
    "Sprite frontal de Malandro",
    "Front-facing sprite of Malandro"
  ],
  [
    "Sabichão",
    "Sabichão",
    "Personagem",
    "Character",
    "24 × 24 px",
    "Visual de Sabichão, mostrado aqui em sua pose de espera.",
    "Sabichão’s character art, shown here in its idle pose.",
    "Sprite frontal de Sabichão",
    "Front-facing sprite of Sabichão"
  ],
  [
    "Brutamontes",
    "Brutamontes",
    "Personagem",
    "Character",
    "24 × 24 px",
    "Classe jogável que aparece no vídeo de gameplay, com habilidades e equipamentos no inventário.",
    "A playable class shown in the gameplay video, with abilities and gear in the inventory.",
    "Sprite frontal de Brutamontes",
    "Front-facing sprite of Brutamontes"
  ],
  [
    "Fantasma",
    "Ghost",
    "Inimigo",
    "Enemy",
    "32 × 32 px",
    "Inimigo espectral com animações próprias de ataque e repouso.",
    "A spectral enemy with its own attack and idle animations.",
    "Sprite do Fantasma em repouso",
    "Idle sprite of the Ghost"
  ],
  [
    "Lobo",
    "Wolf",
    "Inimigo",
    "Enemy",
    "24 × 24 px",
    "Inimigo que aparece aqui em um quadro da caminhada lateral.",
    "An enemy shown here in a frame from its side-facing walk cycle.",
    "Sprite lateral do Lobo",
    "Side-facing sprite of the Wolf"
  ],
  [
    "Observador",
    "Observador",
    "Inimigo",
    "Enemy",
    "24 × 24 px",
    "Inimigo mostrado em um quadro da animação de caminhada frontal.",
    "An enemy shown in a frame from its front-facing walk cycle.",
    "Sprite frontal do Observador",
    "Front-facing sprite of the Observador"
  ],
  [
    "Urso em ataque",
    "Bear attack",
    "Inimigo",
    "Enemy",
    "29 × 29 px",
    "Quadro frontal da animação de ataque do urso, com o arco do golpe visível.",
    "Front-facing frame from the bear’s attack animation, showing the arc of the strike.",
    "Urso atacando com um arco claro à sua frente",
    "Bear attacking with a pale arc in front"
  ],
  [
    "Zumbi em ataque",
    "Zombie attack",
    "Inimigo",
    "Enemy",
    "24 × 24 px",
    "Quadro frontal da animação de ataque do zumbi.",
    "Front-facing frame from the zombie’s attack animation.",
    "Zumbi em pose de ataque frontal",
    "Zombie in a front-facing attack pose"
  ],
  [
    "Arco",
    "Bow",
    "Equipamento",
    "Equipment",
    "16 × 16 px",
    "Sprite de arco para o conjunto de equipamentos de combate à distância.",
    "Bow sprite from the ranged equipment set.",
    "Arco de madeira com a corda esticada",
    "Wooden bow with its string drawn taut"
  ],
  [
    "Escudo pequeno",
    "Small shield",
    "Equipamento",
    "Equipment",
    "16 × 16 px",
    "Escudo redondo com aro metálico e detalhe dourado no centro.",
    "Round shield with a metal rim and a gold detail in the center.",
    "Escudo redondo com centro dourado",
    "Round shield with a gold center"
  ],
  [
    "Poção",
    "Potion",
    "Item",
    "Item",
    "16 × 16 px",
    "Quadro do frasco de poção usado para representar o item no chão.",
    "Frame of the potion bottle used to represent the item on the ground.",
    "Frasco de poção em rosa e azul",
    "Pink and blue potion bottle"
  ],
  [
    "Explosão",
    "Explosion",
    "Efeito",
    "Effect",
    "64 × 64 px",
    "Quadro em que a explosão ocupa mais espaço, com núcleo claro e bordas alaranjadas.",
    "Frame showing the explosion at its widest, with a bright core and orange edges.",
    "Explosão em pixel art com centro amarelo",
    "Pixel art explosion with a yellow center"
  ],
  [
    "Relâmpago em cadeia",
    "Chain lightning",
    "Efeito",
    "Effect",
    "16 × 32 px",
    "Quadro intermediário do efeito de relâmpago, com um traço azul quebrado.",
    "Mid-sequence frame of the lightning effect, with a jagged blue stroke.",
    "Traço irregular de relâmpago azul",
    "Jagged blue lightning stroke"
  ],
  [
    "Portal azul",
    "Blue portal",
    "Cenário",
    "Environment",
    "32 × 32 px",
    "Quadro da abertura do portal, com a energia azul visível dentro da moldura de pedra.",
    "Frame from the portal opening sequence, with blue energy inside the stone frame.",
    "Portal de pedra com energia azul",
    "Stone portal filled with blue energy"
  ],
  [
    "Pedra e lava",
    "Stone and lava",
    "Conjunto de tiles",
    "Tileset",
    "80 × 64 px",
    "Conjunto de peças de piso de pedra e bordas de lava para montar áreas da masmorra.",
    "Set of stone floor tiles and lava edges for building dungeon areas.",
    "Conjunto de tiles cinza de pedra com bordas de lava laranja",
    "Gray stone tiles with orange lava edges"
  ]
];
const sprites = spriteData.map((entry, index) => {
  const [namePt, nameEn, categoryPt, categoryEn, resolution, descriptionPt, descriptionEn, altPt, altEn] = entry;
  return {
    tile: tiles[index],
    image: tiles[index].querySelector('img'),
    resolution,
    pt: { name: namePt, category: categoryPt, description: descriptionPt, alt: altPt },
    en: { name: nameEn, category: categoryEn, description: descriptionEn, alt: altEn },
  };
});

const translations = [...document.querySelectorAll('[data-en]')]
  .map(element => ({ element, pt: element.textContent, en: element.dataset.en }));
const accessibleLabels = [...document.querySelectorAll('[data-en-label]')]
  .map(element => ({ element, pt: element.getAttribute('aria-label'), en: element.dataset.enLabel }));
const accessibleImages = [...document.querySelectorAll('[data-en-alt]')]
  .map(element => ({ element, pt: element.alt, en: element.dataset.enAlt }));
const metaDescription = document.querySelector('meta[name="description"]');
const originalDescription = metaDescription?.content;
const languageButtons = [...document.querySelectorAll('[data-lang]')];
const modal = document.querySelector('dialog');
const modalTitle = document.querySelector('#detail-title');
const modalImage = document.querySelector('#detail-image');
const modalCategory = document.querySelector('#detail-category');
const modalResolution = document.querySelector('#detail-resolution');
const modalDescription = document.querySelector('#detail-description');
const spritePosition = document.querySelector('#sprite-position');
const emailStatus = document.querySelector('#copy-status');

let language = 'pt';
let activeIndex = 0;
let opener;
let copyResult;

const feedback = {
  success: { pt: 'E-mail copiado.', en: 'Email copied.' },
  failure: { pt: 'Não foi possível copiar. Endereço: ', en: 'Could not copy. Address: ' },
};

function renderCopyStatus() {
  if (copyResult) {
    emailStatus.textContent = feedback[copyResult][language] + (copyResult === 'failure' ? contact.email : '');
  }
}

function renderSprite() {
  const sprite = sprites[activeIndex];
  const content = sprite[language];
  modalTitle.textContent = content.name;
  modalImage.src = sprite.image.src;
  modalImage.alt = content.alt;
  modalCategory.textContent = content.category;
  modalResolution.textContent = sprite.resolution;
  modalDescription.textContent = content.description;
  spritePosition.textContent = (activeIndex + 1) + ' / ' + sprites.length;
}

function setLanguage(next) {
  language = next;
  if (metaDescription) metaDescription.content = next === 'en' ? metaDescription.dataset.enContent : originalDescription;
  document.documentElement.lang = next === 'en' ? 'en' : 'pt-BR';
  translations.forEach(({element, ...copy}) => { element.textContent = copy[next]; });
  accessibleLabels.forEach(({element, ...copy}) => element.setAttribute('aria-label', copy[next]));
  accessibleImages.forEach(({element, ...copy}) => { element.alt = copy[next]; });
  sprites.forEach(sprite => { sprite.image.alt = sprite[next].alt; });
  languageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === next)));
  if (modal.open) renderSprite();
  renderCopyStatus();
}

function moveSprite(offset) {
  activeIndex = (activeIndex + offset + sprites.length) % sprites.length;
  renderSprite();
}

languageButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
sprites.forEach(({tile}, index) => tile.addEventListener('click', () => {
  opener = tile;
  activeIndex = index;
  renderSprite();
  modal.showModal();
}));
document.querySelector('#prev-sprite').addEventListener('click', () => moveSprite(-1));
document.querySelector('#next-sprite').addEventListener('click', () => moveSprite(1));
modal.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const offset = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!offset) return;
  event.preventDefault();
  moveSprite(offset);
});
modal.addEventListener('close', () => opener?.focus());

const pending = document.querySelector('#contact-pending');
const emailButton = document.querySelector('#copy-email');

function enableLink(id, href) {
  const link = document.querySelector(id);
  link.href = href;
  link.removeAttribute('role');
  link.removeAttribute('aria-disabled');
  link.removeAttribute('aria-describedby');
}

if (contact.itchUrl) enableLink('#itch-link', contact.itchUrl);
if (contact.email) {
  enableLink('#email-link', 'mailto:' + contact.email);
  emailButton.disabled = false;
  emailButton.addEventListener('click', async () => {
    emailStatus.hidden = false;
    try {
      await navigator.clipboard.writeText(contact.email);
      copyResult = 'success';
    } catch {
      copyResult = 'failure';
    }
    renderCopyStatus();
  });
}
pending.hidden = Boolean(contact.itchUrl && contact.email);
setLanguage('pt');

