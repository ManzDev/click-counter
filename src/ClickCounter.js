class ClickCounter extends HTMLElement {
  #count = 0

  handleEvent(ev) {
    if (!ev.target.closest("button")) return;
    if (ev.type === "click") this.incr();
  }

  connectedCallback() {
    this.addEventListener("click", this);
    this.render();
  }

  disconnectedCallback() {
    this.removeEventListener("click", this);
  }

  incr() {
    this.#count++;
    this.render();
    const event = new CustomEvent("count-changed", {
      detail: this.#count
    });
    this.dispatchEvent(event);
  }

  reset() {
    this.#count = 0;
    this.render()
  }

  render() {
    this.innerHTML = /* html */`<button>Clicks: ${this.#count}</button>`;
  }
}

customElements.define("click-counter", ClickCounter);
