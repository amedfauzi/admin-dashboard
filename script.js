const words = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis, enim. Vero nihil quisquam sapiente deserunt maxime quae, ut ipsa ab, dolores expedita, repellendus aspernatur.';

function getRandomWords(sentence, count) {
  const words = sentence.split(/\s+/).filter(word => word.length > 0);

  const result = [];

  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(Math.random() * words.length);
    result.push(words[randomIndex]);
  }

  return result.join(" ");
}

function createIconButton(iconId) {
  const button = document.createElement("button", "icon-btn");
  button.classList.add('header-button');

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");

  use.setAttribute("href", `#${iconId}`);
  svg.setAttribute("viewBox", "0 0 24 24");

  svg.appendChild(use);
  button.appendChild(svg);

  return button;
}

const cards = [
  {
    title: "Super Cool Project",
    desc: getRandomWords(words, 15)
  },
  {
    title: "Less Cool Project",
    desc: getRandomWords(words, 15)
  },
  {
    title: "Impossible App",
    desc: getRandomWords(words, 15)
  },
  {
    title: "Easy Peasy App",
    desc: getRandomWords(words, 15)
  },
  {
    title: "Ad Blocker",
    desc: getRandomWords(words, 15)
  },
  {
    title: "Money Maker",
    desc: getRandomWords(words, 15)
  }
];

const cardsContainer = document.querySelector(".project-cards-container");

document.addEventListener("DOMContentLoaded", () => {
  cards.forEach(card => {
    const cardElement = document.createElement('div');
    cardElement.classList.add('card');

    const cardTitleElement = document.createElement('h3');
    cardTitleElement.classList.add('card-title');
    cardTitleElement.textContent = card.title;

    const cardDescElement = document.createElement("p");
    cardDescElement.textContent = card.desc;

    const cardActionsElement = document.createElement("div");
    cardActionsElement.classList.add("card-actions");

    const iconButtonElement = document.createElement("button");
    iconButtonElement.classList.add("icon-btn");

    // create icons
    const icons = ["star", "eye", "share"];

    icons.forEach(name => {
      const btn = createIconButton(`icon-${name}`);
      cardActionsElement.appendChild(btn);
    });

    cardElement.append(cardTitleElement, cardDescElement, cardActionsElement);
    cardsContainer.appendChild(cardElement);
  });

  document.querySelectorAll(".lorem").forEach(el => {
    el.textContent = getRandomWords(words, 10);
  });
});