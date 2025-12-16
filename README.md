# Portafolio Personal - Anthony Ortiz

Portafolio profesional desarrollado con React, TypeScript, Ant Design y Atomic Design.

## 🚀 Tecnologías

- **React 18** con **TypeScript**
- **Vite** como build tool
- **Ant Design 5** para componentes UI
- **EmailJS** para formulario de contacto
- **Atomic Design** para estructura de componentes

## 📁 Estructura del Proyecto

El proyecto sigue la metodología **Atomic Design**:

```
src/
├── atoms/          # Componentes básicos reutilizables
├── molecules/      # Combinaciones de atoms
├── organisms/      # Componentes complejos
├── templates/      # Layouts
├── pages/          # Páginas completas
├── constants/      # Datos y configuración
├── types/          # Definiciones TypeScript
└── styles/         # Estilos globales
```

## 🛠️ Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Configura EmailJS (opcional):
   - Edita `src/constants/config.ts`
   - Reemplaza las credenciales de EmailJS con las tuyas
   - O usa Formspree como alternativa

3. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

4. Construye para producción:
```bash
npm run build
```

## 📝 Personalización

### Agregar Proyectos

Edita `src/constants/data.ts` y agrega tus proyectos en el array `projects`:

```typescript
export const projects: Project[] = [
  {
    id: '1',
    title: 'Mi Proyecto',
    description: 'Descripción del proyecto',
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    githubUrl: 'https://github.com/usuario/proyecto',
    demoUrl: 'https://demo.com',
  },
];
```

### Configurar Formulario de Contacto

Para habilitar el envío de emails:

1. **EmailJS**:
   - Crea una cuenta en [EmailJS](https://www.emailjs.com/)
   - Configura un servicio de email
   - Crea un template
   - Actualiza `src/constants/config.ts` con tus credenciales

2. **Formspree** (Alternativa):
   - Crea una cuenta en [Formspree](https://formspree.io/)
   - Obtén tu endpoint
   - Actualiza `Contact.tsx` para usar Formspree en lugar de EmailJS

### Actualizar Información Personal

Edita `src/constants/data.ts` para actualizar:
- Información personal (`personalInfo`)
- Habilidades (`skills`)
- Experiencia (`experiences`)

### Actualizar Links de Contacto

Edita `src/organisms/Contact/Contact.tsx` para actualizar:
- Email
- LinkedIn
- GitHub

## 🎨 Características

- ✅ Diseño responsive (mobile-first)
- ✅ Estilos modernos con CSS variables
- ✅ Smooth scroll navigation
- ✅ Formulario de contacto funcional
- ✅ Estructura Atomic Design
- ✅ TypeScript para type safety
- ✅ SEO básico con meta tags

## 📄 Licencia

Este proyecto es personal y privado.

