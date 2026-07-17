# 🚀 JavaScript Projects Monorepo

Bienvenido a mi colección de proyectos JavaScript. Cada proyecto está en su propia carpeta con su propia configuración y dependencias.

## 📁 Estructura

mi-repo/
├── 📁 proyecto-1-to-do-list/
├── 📁 proyecto-2-calculadora/
├── 📁 proyecto-3-juego-ahorcado/
└── 📁 ...
```

## 📋 Proyectos

| Proyecto | Descripción | Tecnologías |
|----------|-------------|-------------|
| [To-Do List](./proyecto-1-to-do-list/) | Aplicación de tareas moderna | Vite, Vanilla JS, Vitest |
| [Calculadora](./proyecto-2-calculadora/) | Calculadora científica | Vanilla JS, CSS3 |
| [Ahorcado](./proyecto-3-juego-ahorcado/) | Juego del ahorcado | Vanilla JS, HTML Canvas |

## 🛠️ Instalación General

Cada proyecto tiene sus propias dependencias. Navega a la carpeta del proyecto:

```bash
cd proyecto-1-to-do-list
npm install
npm run dev
```

## 📚 Documentación

Cada proyecto contiene su propia documentación en formato Markdown.

## 🤝 Contribución

Por favor, lee las guías de contribución de cada proyecto antes de hacer cambios.
```

### 2. Scripts Globales (Opcional)

Si quieres scripts para manejar todos los proyectos desde la raíz:

**`package.json`** en la raíz:
```json
{
  "name": "javascript-projects-monorepo",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "install:all": "npm run install:todo && npm run install:calc",
    "install:todo": "cd proyecto-1-to-do-list && npm install",
    "install:calc": "cd proyecto-2-calculadora && npm install",
    "test:all": "npm run test:todo && npm run test:calc",
    "test:todo": "cd proyecto-1-to-do-list && npm test",
    "test:calc": "cd proyecto-2-calculadora && npm test",
    "dev:todo": "cd proyecto-1-to-do-list && npm run dev",
    "dev:calc": "cd proyecto-2-calculadora && npm run dev"
  }
}
```

## ⚠️ Posibles Conflictos y Soluciones

### 1. Conflictos en `package.json`
**Problema:** Cada proyecto tiene su propio `package.json` con diferentes versiones.

**Solución:** Usar `private: true` en el `package.json` de la raíz para evitar publicaciones accidentales.

### 2. Conflictos de Puertos
**Problema:** Múltiples servidores de desarrollo usan el puerto 5173.

**Solución:** Configurar puertos diferentes en cada proyecto o usar `--port` en los scripts:

```json
{
  "scripts": {
    "dev": "vite --port 5173",
    "dev": "vite --port 5174"
  }
}
```

### 3. Conflictos de Dependencias
**Problema:** Versiones diferentes de la misma dependencia en diferentes proyectos.

**Solución:** No hay problema, cada proyecto gestiona sus propias dependencias en su carpeta `node_modules`.

### 4. Conflictos en `.gitignore`
**Problema:** Cada proyecto podría tener su propio `.gitignore`.

**Solución:** Usar un `.gitignore` global en la raíz y eliminar los `.gitignore` individuales, o mantener ambos (el global sobrescribirá las reglas).
