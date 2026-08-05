```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Generador de Colores RGB</title>
    <style>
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
        font-family: "Arial", sans-serif;
        background-color: #f8f9fa;
        color: #343a40;
      }
      .container {
        text-align: center;
        background: #ffffff;
        padding: 30px;
        border-radius: 10px;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        width: 80%;
        max-width: 600px;
      }
      .slider {
        width: 100%;
        margin: 20px 0;
      }
      .slider-label {
        font-size: 1.2em;
        margin-bottom: 5px;
      }
      .output {
        font-size: 1.5em;
        margin: 20px 0;
        padding: 10px;
        border: 1px solid #ced4da;
        border-radius: 0.25rem;
        background-color: #e9ecef;
      }
      .color-box {
        width: 100%;
        height: 100px;
        margin-top: 20px;
        border: 1px solid #ced4da;
        border-radius: 0.25rem;
      }
      button {
        padding: 10px 20px;
        font-size: 1em;
        margin: 10px 5px;
        cursor: pointer;
        border: none;
        border-radius: 0.25rem;
        color: #fff;
      }
      button.copy {
        background-color: #007bff;
      }
      button:active {
        background-color: #0056b3;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="slider">
        <div class="slider-label">Red</div>
        <input
          type="range"
          min="0"
          max="255"
          value="0"
          class="form-range"
          id="redRange"
        />
      </div>
      <div class="slider">
        <div class="slider-label">Green</div>
        <input
          type="range"
          min="0"
          max="255"
          value="0"
          class="form-range"
          id="greenRange"
        />
      </div>
      <div class="slider">
        <div class="slider-label">Blue</div>
        <input
          type="range"
          min="0"
          max="255"
          value="0"
          class="form-range"
          id="blueRange"
        />
      </div>
      <div class="output" id="rgbOutput">rgb(0, 0, 0)</div>
      <button class="copy" onclick="copyColor()">Copiar Código</button>
      <div class="color-box" id="colorBox"></div>
    </div>

    <script>
      // Obtiene los elementos del DOM
      const redRange = document.getElementById("redRange");
      const greenRange = document.getElementById("greenRange");
      const blueRange = document.getElementById("blueRange");
      const rgbOutput = document.getElementById("rgbOutput");
      const colorBox = document.getElementById("colorBox");

      // Agrega event listeners a los sliders
      redRange.addEventListener("input", updateColor);
      greenRange.addEventListener("input", updateColor);
      blueRange.addEventListener("input", updateColor);

      // Función para actualizar el color
      function updateColor() {
        const r = redRange.value;
        const g = greenRange.value;
        const b = blueRange.value;
        const rgbString = `rgb(${r}, ${g}, ${b})`;

        // Actualiza el texto del código RGB
        rgbOutput.textContent = rgbString;

        // Actualiza el fondo del recuadro de color
        colorBox.style.backgroundColor = rgbString;
      }

      // Función para copiar el código RGB al portapapeles
      function copyColor() {
        const rgbString = rgbOutput.textContent;
        navigator.clipboard
          .writeText(rgbString)
          .then(() => {
            alert("Código RGB copiado al portapapeles!");
          })
          .catch((err) => {
            alert("Error al copiar el código RGB.");
          });
      }
    </script>
  </body>
</html>
```

### Explicación del Código

1. **HTML**:

   - Contiene tres sliders (`input[type="range"]`) para los valores de rojo, verde y azul.
   - Una `div` para mostrar el código RGB.
   - Un botón para copiar el código RGB.
   - Un recuadro para mostrar el color generado.

2. **CSS**:

   - Estiliza el contenedor central con un fondo blanco, bordes redondeados y sombra.
   - Los sliders y botones están estilizados para parecerse a los componentes de Bootstrap.
   - El recuadro de color y el campo de salida del código RGB tienen estilos adicionales para mejor visualización.

3. **JavaScript**:
   - **Elementos del DOM**: Obtiene referencias a los sliders, el campo de salida del código RGB y el recuadro de color.
   - **Event Listeners**: Añade escuchadores de eventos a los sliders para actualizar el color en tiempo real.
   - **updateColor()**: Calcula el valor RGB basado en los valores de los sliders y actualiza el campo de salida y el recuadro de color.
   - **copyColor()**: Copia el valor RGB al portapapeles utilizando la API del portapapeles de JavaScript y muestra una alerta confirmando la acción.

Este código crea una interfaz de usuario intuitiva y estilizada que permite a los usuarios generar colores RGB de manera interactiva y copiar fácilmente el código generado para usar en CSS.
