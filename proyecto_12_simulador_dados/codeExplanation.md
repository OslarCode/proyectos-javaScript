```javascript
document.addEventListener("DOMContentLoaded", function () {
  // Se ejecuta cuando el contenido HTML ha sido completamente cargado

  // Obtener referencias a elementos del DOM que vamos a manipular
  const diceElement = document.getElementById("dice");
  const scoreElement = document.getElementById("score");
  const rollBtn = document.getElementById("rollBtn");
  const resetBtn = document.getElementById("resetBtn");

  let rolling = false; // Variable para controlar si el dado está girando o no

  rollBtn.addEventListener("click", function () {
    // Manejador de evento clic para el botón "Tirar Dado"

    if (!rolling) {
      // Verificar si el dado no está girando actualmente
      rolling = true; // Marcar que el dado está girando ahora
      rollDice(); // Llamar a la función para simular la tirada del dado
    }
  });

  resetBtn.addEventListener("click", function () {
    // Manejador de evento clic para el botón "Reiniciar"

    // Reiniciar el contenido del dado y la puntuación mostrada
    diceElement.querySelectorAll(".side").forEach(function (side) {
      side.textContent = "";
    });
    scoreElement.textContent = "Puntuación: ";
    rolling = false; // Indicar que el dado ya no está girando
  });

  function rollDice() {
    // Función para simular el giro del dado

    const rolls = 10; // Número de giros que realizará el dado
    let totalRolls = 0; // Contador para el número total de giros realizados
    let randomNumber; // Variable para almacenar el número aleatorio generado

    // Intervalo de tiempo entre cada giro del dado
    let rollInterval = setInterval(function () {
      totalRolls++; // Incrementar el contador de giros
      // Generar un número aleatorio del 1 al 6 simulando las caras del dado
      randomNumber = Math.floor(Math.random() * 6) + 1;

      // Actualizar el contenido de las caras del dado mientras gira
      diceElement.querySelector(".front").textContent = randomNumber;
      diceElement.querySelector(".back").textContent = 7 - randomNumber;
      diceElement.querySelector(".right").textContent =
        randomNumber % 4 === 0 ? 4 : randomNumber % 4;
      diceElement.querySelector(".left").textContent =
        randomNumber % 4 === 0 ? 3 : 7 - (randomNumber % 4);
      diceElement.querySelector(".top").textContent =
        randomNumber % 3 === 0 ? 3 : randomNumber % 3;
      diceElement.querySelector(".bottom").textContent =
        randomNumber % 3 === 0 ? 4 : 7 - (randomNumber % 3);

      // Detener la animación después de alcanzar el número de giros deseados
      if (totalRolls >= rolls) {
        clearInterval(rollInterval); // Detener el intervalo de animación
        scoreElement.textContent = `Puntuación: ${randomNumber}`; // Mostrar la puntuación final
        rolling = false; // Indicar que el dado ya no está girando
      }
    }, 100); // Intervalo de 100 milisegundos entre cada giro del dado

    // Activar la animación de giro del dado
    diceElement.querySelector(".cube").style.animation =
      "spin 1s ease-out forwards";

    // Reiniciar la animación después de que termine el número deseado de giros
    setTimeout(function () {
      diceElement.querySelector(".cube").style.animation = "none";
    }, rolls * 100); // Duración total de la animación
  }
});
```

### Explicación:

1. **DOMContentLoaded:**

   - `document.addEventListener('DOMContentLoaded', function () { ... });` espera a que todo el contenido HTML se haya cargado antes de ejecutar el código JavaScript. Esto asegura que todos los elementos del DOM a los que se hace referencia ya existan cuando se inicia el script.

2. **Obtención de referencias:**

   - `const diceElement`, `scoreElement`, `rollBtn` y `resetBtn` son variables que almacenan referencias a elementos HTML relevantes mediante el uso de `document.getElementById()`.

3. **Manejo de eventos:**

   - `rollBtn.addEventListener('click', function () { ... });` y `resetBtn.addEventListener('click', function () { ... });` son manejadores de eventos que responden al clic en los botones "Tirar Dado" y "Reiniciar" respectivamente.

4. **Variable `rolling`:**

   - `rolling` es una bandera booleana que se utiliza para evitar iniciar múltiples animaciones simultáneamente. Cuando `rolling` es `true`, impide que se inicie una nueva animación del dado.

5. **Función `rollDice()`:**
   - `rollDice()` simula el giro del dado. Utiliza un intervalo (`setInterval`) para actualizar el contenido de las caras del dado mientras rota (`randomNumber` se genera aleatoriamente simulando una tirada de dado).
   - Después de un número fijo de giros (`rolls`), detiene la animación (`clearInterval(rollInterval)`) y muestra el resultado final en `scoreElement`.
   - Activar la animación de giro del dado (`diceElement.querySelector('.cube').style.animation = 'spin 1s ease-out forwards';`) y reiniciarla (`setTimeout(function () { diceElement.querySelector('.cube').style.animation = 'none'; }, rolls * 100);`) después de terminar el giro.

Esta estructura garantiza que la simulación de tirada de dado y la animación 3D sean controladas de manera efectiva, ofreciendo una experiencia interactiva al usuario con una interfaz limpia y receptiva.
