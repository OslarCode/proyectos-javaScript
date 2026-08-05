### Explicación del Código

1. **Función de Conversión a Romano**:

   - `numeroARomano(num)`: Esta función convierte el número `num` a su equivalente en números romanos. Maneja números desde 1 hasta 3999.
     - Utiliza un array de objetos `valoresRomanos` que contiene pares de valores decimales y sus correspondientes símbolos romanos.
     - Recorre el array de valores romanos, restando el valor correspondiente del número y añadiendo el símbolo romano al resultado hasta que el número se reduce a cero.

2. **Interacción con el Usuario**:
   - `solicitarNumero()`: Esta función solicita al usuario que introduzca un número mediante `prompt()`.
     - Valida que la entrada sea un número dentro del rango permitido (1-3999).
     - Muestra el resultado en números romanos utilizando `alert()`.

### Consideraciones

- El programa maneja números desde 1 hasta 3999, ya que los números romanos tradicionales no manejan valores fuera de este rango.
- La entrada se solicita usando `prompt()`, que es una forma simple de interactuar con el usuario en un navegador.

Este programa proporciona una manera sencilla de convertir números decimales a números romanos e interactuar con el usuario para obtener la entrada y mostrar el resultado. Puedes ampliar la funcionalidad según sea necesario para ajustarse a requisitos específicos.
