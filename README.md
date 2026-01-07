# Student Attendance System 🎓

Plataforma integral para la gestión académica personal, diseñada para estudiantes y profesores. Permite organizar horarios, tareas y calificaciones de manera eficiente, accesible desde web y dispositivos móviles.

## 🚀 Características Principales

### 📅 Agenda y Organización (Dashboard)
- **Calendario Interactivo**: Visualización mensual con selección de fechas.
- **Gestión de Tareas**: Crear, completar y eliminar tareas asociadas a días específicos.
- **Indicadores Visuales**: Puntos de estado para días con tareas pendientes.
- **Resumen Diario**: Vista filtrada de actividades para la fecha seleccionada.

### 📊 Gestión Académica (Calificaciones)
- **Registro de Notas**: Agrega calificaciones por materia con descripción.
- **Cálculo Automático**: Promedios por asignatura y promedio general acumulado en tiempo real.
- **Feedback Visual**: Código de colores según el rendimiento (Verde/Índigo/Naranja/Rojo).

### 🛠️ Tecnología y Persistencia
- **Persistencia de Datos**: Todo se guarda automáticamente en el navegador (`localStorage`), no pierdes nada al recargar.
- **Diseño Responsivo**: Interfaz optimizada para escritorio y móviles.
- **Modo Oscuro**: Soporte nativo para temas claros y oscuros (basado en preferencias del sistema).

## 🛠️ Stack Tecnológico

- **Frontend**: [Vue 3](https://vuejs.org/) (Composition API)
- **Estado**: [Pinia](https://pinia.vuejs.org/)
- **Estilos**: [Tailwind CSS](https://tailwindcss.com/)
- **Build Tool**: [Vite](https://vitejs.dev/)

## 📦 Instalación y Uso

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/jairayafranco/students-attendance.git
   cd students-attendance
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar servidor de desarrollo**
   ```bash
   npm run dev
   ```
   La aplicación estará disponible en `http://localhost:5173`.

## 📱 Vista Previa

El sistema cuenta con dos módulos principales accesibles mediante pestañas:
1. **Dashboard**: Tu centro de mando diario.
2. **Calificaciones**: Tu historial académico detallado.

---
Desarrollado con ❤️ para mejorar la productividad estudiantil.
