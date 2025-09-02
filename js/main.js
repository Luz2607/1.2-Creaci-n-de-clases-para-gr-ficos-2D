// js/main.js
// ============================================================
// Demo: Objetos 2D con Canvas usando OOP + posiciones seguras
// - Canvas 1: círculo fijo centrado
// - Canvas 2: círculo aleatorio (posición y radio) que NO se sale
// - Canvas 3: múltiples círculos aleatorios que NO se salen
// ============================================================

"use strict";

// ---------------------------
// Referencias a los canvas
// ---------------------------
const canvasOOP = document.getElementById("canvasOOP");
const canvasRandom = document.getElementById("canvasRandom");
const canvasMultiple = document.getElementById("canvasMultiple");

// Contextos 2D
const ctx = canvasOOP.getContext("2d");
const ctxRandom = canvasRandom.getContext("2d");
const ctxMultiple = canvasMultiple.getContext("2d");

// Tamaños (fijos para esta demo)
canvasOOP.height = 200;
canvasOOP.width = 300;

canvasRandom.height = 200;
canvasRandom.width = 300;

canvasMultiple.height = 200;
canvasMultiple.width = 300;

// Estilos de fondo para diferenciar áreas
canvasOOP.style.background = "#ff8";
canvasRandom.style.background = "#e6f7f6";
canvasMultiple.style.background = "#fcfb97";

// Grosor de línea usado al dibujar (debe coincidir con el de draw())
const STROKE_WIDTH = 5;
// “pad” evita que el trazo se recorte en el borde
const PAD = STROKE_WIDTH / 2;

/**
 * Clase Circle
 * Representa un círculo con borde, relleno y texto centrado.
 */
class Circle {
  /**
   * @param {number} x         Centro X
   * @param {number} y         Centro Y
   * @param {number} radius    Radio
   * @param {string} color     Color del borde
   * @param {string|number} text  Texto centrado
   * @param {string} backcolor Color de relleno
   */
  constructor(x, y, radius, color, text, backcolor) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.color = color;
    this.text = text;
    this.backcolor = backcolor;
  }

  /**
   * Dibuja el círculo en el contexto dado.
   * Mantiene lineWidth coherente con STROKE_WIDTH.
   */
  draw(context) {
    context.beginPath();
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);

    // Relleno
    context.fillStyle = this.backcolor;
    context.fill();

    // Borde
    context.lineWidth = STROKE_WIDTH;
    context.strokeStyle = this.color;
    context.stroke();

    // Texto centrado
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "bold 20px cursive";
    context.fillStyle = "white";
    context.fillText(String(this.text), this.posX, this.posY);

    context.closePath();
  }
}

/* -----------------------------------------------------------
 * Utilidades para generar aleatorios “seguros”
 * ---------------------------------------------------------*/

/**
 * Número aleatorio en rango [min, max).
 */
function randIn(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Genera una posición (x, y) válida para que un círculo
 * de radio r no se salga del canvas (considerando PAD).
 * @returns {{x: number, y: number}}
 */
function randPosForCircle(canvas, r, pad = PAD) {
  const minX = r + pad;
  const maxX = canvas.width - r - pad;
  const minY = r + pad;
  const maxY = canvas.height - r - pad;

  return {
    x: randIn(minX, maxX),
    y: randIn(minY, maxY),
  };
}

/**
 * Calcula un radio aleatorio que siempre quepa dentro del canvas.
 * Garantiza: r <= (min(ancho, alto)/2 - PAD)
 */
function randRadiusThatFits(canvas, minR, maxR) {
  // Radio máximo permitido por geometría del canvas
  const hardMax = Math.floor(Math.min(canvas.width, canvas.height) / 2 - PAD);
  const upper = Math.max(minR, Math.min(maxR, hardMax));
  const lower = Math.min(minR, upper);
  return Math.floor(randIn(lower, upper + 1)); // +1 para incluir upper
}

/* -----------------------------------------------------------
 * Canvas 1: Círculo fijo centrado (no cambia al recargar)
 * ---------------------------------------------------------*/
const fixedCircle = new Circle(
  canvasOOP.width / 2,
  canvasOOP.height / 2,
  50, // radio fijo
  "red",
  "Tec",
  "rgb(66, 135, 245)"
);
fixedCircle.draw(ctx);

/* -----------------------------------------------------------
 * Canvas 2: Círculo aleatorio que NO se sale
 * - Radio entre 30 y “máximo que quepa”
 * - Posición válida según el radio
 * ---------------------------------------------------------*/
{
  const minR = 30;
  const maxR = 100; // tope blando; se ajusta a lo que quepa si es necesario
  const r = randRadiusThatFits(canvasRandom, minR, maxR);
  const { x, y } = randPosForCircle(canvasRandom, r);

  const randomCircle = new Circle(x, y, r, "green", "Tec", "rgb(83, 186, 52)");
  randomCircle.draw(ctxRandom);
}

/* -----------------------------------------------------------
 * Canvas 3: Múltiples círculos aleatorios que NO se salen
 * - 5 círculos
 * - Radio entre 20 y 30 (inclusive)
 * - Cada uno con posición válida según su radio
 * ---------------------------------------------------------*/
const arrayCircle = [];
for (let i = 0; i < 5; i++) {
  const r = randRadiusThatFits(canvasMultiple, 20, 30);
  const { x, y } = randPosForCircle(canvasMultiple, r);

  const c = new Circle(x, y, r, "#9e500d", i + 1, "#f29a4e");
  arrayCircle.push(c);
  c.draw(ctxMultiple);
}

// Fin del archivo
