
class TotoGenerator extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });

    const wrapper = document.createElement('div');
    wrapper.setAttribute('class', 'toto-generator');

    const heading = document.createElement('h2');
    heading.textContent = 'Your Lucky Numbers';

    const numbersContainer = document.createElement('div');
    numbersContainer.setAttribute('class', 'numbers');

    const button = document.createElement('button');
    button.textContent = 'Generate';
    button.addEventListener('click', () => this.generateNumbers(numbersContainer));

    const style = document.createElement('style');
    style.textContent = `
      .toto-generator {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 2rem;
        border-radius: 1rem;
        background-color: #f0f0f0;
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
      }
      .numbers {
        display: flex;
        gap: 1rem;
        margin: 1.5rem 0;
      }
      .number {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 4rem;
        height: 4rem;
        border-radius: 50%;
        background-color: #fff;
        font-size: 1.5rem;
        font-weight: bold;
        color: #333;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      }
      button {
        padding: 0.8rem 1.5rem;
        border: none;
        border-radius: 0.5rem;
        background-color: #007bff;
        color: #fff;
        font-size: 1rem;
        cursor: pointer;
        transition: background-color 0.3s;
      }
      button:hover {
        background-color: #0056b3;
      }
    `;

    shadow.appendChild(style);
    shadow.appendChild(wrapper);
    wrapper.appendChild(heading);
    wrapper.appendChild(numbersContainer);
    wrapper.appendChild(button);

    this.generateNumbers(numbersContainer);
  }

  generateNumbers(container) {
    container.innerHTML = '';
    const numbers = new Set();
    while (numbers.size < 6) {
      const randomNumber = Math.floor(Math.random() * 49) + 1;
      numbers.add(randomNumber);
    }

    for (const number of numbers) {
      const numberElement = document.createElement('div');
      numberElement.setAttribute('class', 'number');
      numberElement.textContent = number;
      container.appendChild(numberElement);
    }
  }
}

customElements.define('toto-generator', TotoGenerator);
