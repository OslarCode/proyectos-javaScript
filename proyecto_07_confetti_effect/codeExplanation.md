### HTML, CSS y JavaScript para el Efecto de Confetti

#### HTML

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Celebración de 50k Suscriptores</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <div class="message">¡Gracias por 50k suscriptores!</div>
    <canvas id="confettiCanvas"></canvas>
    <script src="script.js"></script>
  </body>
</html>
```

#### CSS (styles.css)

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body,
html {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  background: #f8f9fa;
  font-family: "Arial", sans-serif;
}

.message {
  position: absolute;
  top: 20%;
  text-align: center;
  font-size: 3em;
  color: #343a40;
  z-index: 10;
  background: rgba(255, 255, 255, 0.8);
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
```

#### JavaScript (script.js)

```javascript
// Configuración del canvas y del contexto
const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Array para almacenar los confettis
const confettis = [];

// Configuración de los colores y tamaños del confetti
const colors = ["#FFC0CB", "#FFA07A", "#20B2AA", "#778899", "#B0C4DE"];
const maxConfetti = 300;

// Función para crear un confetti
function createConfettiPiece() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    size: Math.random() * 10 + 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    speed: Math.random() * 3 + 2,
    angle: Math.random() * 360,
  };
}

// Inicializa los confettis
for (let i = 0; i < maxConfetti; i++) {
  confettis.push(createConfettiPiece());
}

// Función para dibujar el confetti
function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettis.forEach((confetti, index) => {
    ctx.fillStyle = confetti.color;
    ctx.beginPath();
    ctx.ellipse(
      confetti.x,
      confetti.y,
      confetti.size,
      confetti.size / 2,
      confetti.angle,
      0,
      2 * Math.PI
    );
    ctx.fill();
  });
}

// Función para actualizar la posición del confetti
function updateConfetti() {
  confettis.forEach((confetti) => {
    confetti.y += confetti.speed;
    confetti.angle += 0.02;

    if (confetti.y > canvas.height) {
      confetti.x = Math.random() * canvas.width;
      confetti.y = 0 - confetti.size;
    }
  });
}

// Función para animar el confetti
function animateConfetti() {
  drawConfetti();
  updateConfetti();
  requestAnimationFrame(animateConfetti);
}

// Ajusta el tamaño del canvas al cambiar el tamaño de la ventana
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Inicia la animación del confetti
animateConfetti();
```

### Explicación del Código JavaScript

1. **Configuración del Canvas**:

   - Selecciona el canvas del HTML y establece su contexto en 2D.
   - Ajusta el tamaño del canvas para que cubra toda la ventana.

2. **Array y Configuración del Confetti**:

   - Se define un array `confettis` para almacenar cada pieza de confetti.
   - Se configuran los colores y el número máximo de confettis.

3. **Función `createConfettiPiece()`**:

   - Crea y devuelve un objeto confetti con propiedades aleatorias (posición, tamaño, color, velocidad y ángulo).

4. **Inicialización de Confettis**:

   - Llena el array `confettis` con piezas de confetti creadas mediante la función `createConfettiPiece()`.

5. **Función `drawConfetti()`**:

   - Limpia el canvas.
   - Dibuja cada pieza de confetti en su posición actual.

6. **Función `updateConfetti()`**:

   - Actualiza la posición de cada pieza de confetti para simular su caída.
   - Si una pieza de confetti sale de la pantalla, se reinicia su posición en la parte superior.

7. **Función `animateConfetti()`**:

   - Llama a `drawConfetti()` y `updateConfetti()` en un bucle continuo usando `requestAnimationFrame()` para crear la animación.

8. **Ajuste del Canvas al Redimensionar la Ventana**:

   - Ajusta el tamaño del canvas automáticamente cuando se redimensiona la ventana para mantener el efecto a pantalla completa.

9. **Inicio de la Animación**:
   - Llama a `animateConfetti()` para iniciar la animación del confetti.

Este código crea una animación de confetti colorido que cae continuamente desde la parte superior de la pantalla, creando un efecto festivo y alegre para celebrar los 50k suscriptores.
