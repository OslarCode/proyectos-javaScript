```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Generador de Contraseñas</title>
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
      }
      input[type="text"] {
        width: 80%;
        padding: 10px;
        font-size: 1.25em;
        margin: 10px 0;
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
      button.generate {
        background-color: #007bff;
      }
      button.reset {
        background-color: #6c757d;
      }
      button.copy {
        background-color: #28a745;
      }
      button:active {
        background-color: #0056b3;
      }
      button.reset:active {
        background-color: #5a6268;
      }
      button.copy:active {
        background-color: #218838;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <input type="text" id="password" readonly />
      <br />
      <button class="generate" onclick="generatePassword()">
        Generar Contraseña
      </button>
      <button class="reset" onclick="resetPassword()">Resetear</button>
      <button class="copy" onclick="copyPassword()">Copiar</button>
    </div>

    <script>
      // Función para generar una contraseña aleatoria
      function generatePassword() {
        const length = 16;
        const charset =
          "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
        let password = "";
        for (let i = 0, n = charset.length; i < length; ++i) {
          password += charset.charAt(Math.floor(Math.random() * n));
        }
        document.getElementById("password").value = password;
      }

      // Función para resetear el campo de la contraseña
      function resetPassword() {
        document.getElementById("password").value = "";
      }

      // Función para copiar la contraseña al portapapeles
      function copyPassword() {
        const passwordField = document.getElementById("password");
        passwordField.select();
        document.execCommand("copy");
        alert("Contraseña copiada al portapapeles!");
      }
    </script>
  </body>
</html>
```

### Descripción de los cambios en el CSS:

1. **Colores y Fuentes**: Se cambió el fondo a un color claro (`#f8f9fa`) y el texto a un color oscuro (`#343a40`).
2. **Contenedor**:
   - **Fondo**: Color blanco con un sombreado sutil para darle un efecto de tarjeta.
   - **Padding**: Añadido para espaciar el contenido.
   - **Bordes**: Redondeados para un efecto más suave.
3. **Campo de Entrada**:
   - Se ajustaron los bordes, el tamaño de la fuente, y el padding para asemejarse a los inputs de Bootstrap.
4. **Botones**:
   - Se les dio colores distintivos (`#007bff` para generar, `#6c757d` para resetear, `#28a745` para copiar).
   - **Bordes**: Redondeados para un look más moderno.
   - **Estados Activos**: Colores ligeramente más oscuros para indicar la acción de presionar el botón.

Con estos cambios, el diseño del generador de contraseñas es más similar al estilo de Bootstrap, proporcionando una interfaz más atractiva y moderna.
