# Sitio Web Universidad Nacional

Un sitio web profesional y responsivo para una universidad con múltiples páginas y funcionalidades.

## 📋 Descripción

Este proyecto es un sitio web completo para una institución educativa que incluye:

- **Página de Inicio** - Presentación principal con información destacada
- **Página Acerca de** - Información sobre la misión, visión y valores
- **Página de Programas** - Catálogo de programas académicos
- **Página de Contacto** - Información de contacto y formulario

## 🎨 Características

✅ Diseño moderno y profesional
✅ Completamente responsivo (mobile, tablet, desktop)
✅ Navegación intuitiva
✅ Formulario de contacto funcional
✅ Animaciones suaves
✅ Colores corporativos personalizables
✅ Optimizado para SEO
✅ Código limpio y bien estructurado

## 📁 Estructura del Proyecto

```
lab-git-mathew/
├── index.html          # Página de inicio
├── about.html          # Página acerca de
├── programs.html       # Página de programas académicos
├── contact.html        # Página de contacto
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidades JavaScript
└── README.md           # Este archivo
```

## 🚀 Cómo Usar

### Opción 1: Abrir Localmente
1. Clone o descargue el repositorio
2. Abra `index.html` en su navegador web
3. ¡Comience a explorar!

### Opción 2: Con un Servidor Local

Si desea probar con un servidor local:

**Con Python 3:**
```bash
python -m http.server 8000
```

**Con Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Con Node.js (http-server):**
```bash
npx http-server
```

Luego visite: `http://localhost:8000`

## 🎯 Páginas

### Inicio (index.html)
- Sección hero con call-to-action
- Tarjetas de fortalezas
- Estadísticas de la universidad

### Acerca de (about.html)
- Historia de la institución
- Misión y visión
- Valores fundamentales

### Programas (programs.html)
- 6 programas académicos destacados
- Información de duración
- Descripción de cada programa

### Contacto (contact.html)
- Información de contacto completa
- Horarios de atención
- Formulario funcional con validación

## 🎨 Personalización

### Cambiar Colores
Edite las variables de color en `styles.css`:

```css
:root {
    --primary-color: #003366;      /* Color principal */
    --secondary-color: #0066cc;    /* Color secundario */
    --accent-color: #ff9900;       /* Color de acento */
    /* ... más colores */
}
```

### Cambiar Nombre de la Universidad
Busque "Universidad Nacional" en los archivos HTML y reemplace con el nombre deseado.

### Agregar Más Programas
Duplique una `.program-card` en `programs.html` y modifique el contenido.

### Modificar Información de Contacto
Edite la sección `.contact-info` en `contact.html`.

## 📱 Responsividad

El sitio está diseñado para funcionar perfectamente en:
- **Desktop** (1024px+)
- **Tablet** (768px - 1023px)
- **Mobile** (480px - 767px)
- **Dispositivos pequeños** (< 480px)

## 🔧 Funcionalidades JavaScript

- Validación de formulario de contacto
- Detección de página activa en navegación
- Animaciones de desplazamiento suave
- Mensajes de éxito del formulario
- Efectos de hover interactivos

## 📧 Formulario de Contacto

El formulario incluye:
- Validación de campos requeridos
- Validación de correo electrónico
- Selección de asunto
- Mensaje de confirmación de envío
- Animación de elementos

## 🌐 SEO Básico

Cada página incluye:
- Meta charset UTF-8
- Meta viewport para responsividad
- Títulos descriptivos
- Estructura HTML semántica

## 🔒 Seguridad

Para una implementación en producción, considere:
- Agregar HTTPS
- Implementar backend para procesamiento de formulario
- Validación de servidor
- Protección contra CSRF
- Rate limiting

## 📞 Próximos Pasos

Para mejorar el sitio:
1. Implementar un backend para procesar formularios
2. Agregar base de datos de programas
3. Crear sistema de admisiones online
4. Agregar calendario de eventos
5. Implementar chat en vivo
6. Agregar galería de imágenes
7. Crear perfil de empleados/profesores
8. Integrar redes sociales

## 📄 Licencia

Este proyecto está disponible para uso educativo y comercial.

## ✨ Créditos

Desarrollado como proyecto educativo de sitio web universitario.

---

**¡Gracias por usar este tema! 🎓**
