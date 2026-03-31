import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import "./ClickCounter.js";

describe("ClickCounter", () => {
  let el;

  beforeEach(() => {
    el = document.createElement("click-counter");
    document.body.append(el);
  });

  afterEach(() => el.remove());

  describe("registro y renderizado inicial", () => {
    it("se registra como custom element", () => expect(customElements.get("click-counter")).toBeDefined());
    it("renderiza un botón al conectarse", () => expect(el.querySelector("button")).not.toBeNull());
    it("empieza en 0", () => expect(el.querySelector("button").textContent).toBe("Clicks: 0"));
  });

  describe("interacción con el botón", () => {
    it("incrementa el contador al pulsar el botón", () => {
      el.querySelector("button").click();
      expect(el.querySelector("button").textContent).toBe("Clicks: 1");
    });

    it("acumula múltiples clicks", () => {
      el.querySelector("button").click();
      el.querySelector("button").click();
      el.querySelector("button").click();
      expect(el.querySelector("button").textContent).toBe("Clicks: 3");
    });

    it("no incrementa al pulsar fuera del botón", () => {
      el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      expect(el.querySelector("button").textContent).toBe("Clicks: 0");
    });

    it("no incrementa al desconectar el componente", () => {
      el.remove();
      el.querySelector("button").click();
      expect(el.querySelector("button").textContent).toBe("Clicks: 0");
    });
  });

  describe("evento count-changed", () => {
    it("dispara count-changed al pulsar el botón", () => {
      const handler = vi.fn();
      el.addEventListener("count-changed", handler);
      el.querySelector("button").click();
      expect(handler).toHaveBeenCalledOnce();
    });

    it("el evento incluye el valor actual en detail", () => {
      const handler = vi.fn();
      el.addEventListener("count-changed", handler);
      el.querySelector("button").click();
      expect(handler.mock.calls[0][0].detail).toBe(1);
    });

    it("no dispara count-changed al pulsar fuera del botón", () => {
      const handler = vi.fn()
      el.addEventListener("count-changed", handler)
      el.dispatchEvent(new MouseEvent("click", { bubbles: true }))
      expect(handler).not.toHaveBeenCalled()
    });
  })

  describe("reset", () => {
    it("vuelve el contador a 0", () => {
      el.querySelector("button").click();
      el.querySelector("button").click();
      el.reset();
      expect(el.querySelector("button").textContent).toBe("Clicks: 0");
    });

    it("no dispara count-changed al hacer reset", () => {
      const handler = vi.fn();
      el.addEventListener("count-changed", handler);
      el.reset();
      expect(handler).not.toHaveBeenCalled();
    });
  });

  describe("snapshot", () => {
    it("el markup inicial coincide con el snapshot", () => {
      expect(el.innerHTML).toMatchSnapshot();
    });

    it("el markup tras un click coincide con el snapshot", () => {
      el.querySelector("button").click();
      expect(el.innerHTML).toMatchSnapshot();
    });
  })
})
