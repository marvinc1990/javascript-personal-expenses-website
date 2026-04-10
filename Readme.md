# 💰 Gestor de Gastos Personales

Aplicación web desarrollada con JavaScript, HTML y Tailwind CSS que permite gestionar ingresos y gastos, visualizar el balance y analizar los gastos por categoría mediante gráficos interactivos.

## 🚀 Demo

🔗 https://marvinc1990.github.io/javascript-personal-expenses-website/

---

## 🧠 Funcionalidades

* Registro de ingresos y gastos
* Selección de categoría por transacción
* Eliminación de transacciones
* Persistencia de datos con LocalStorage
* Cálculo automático de:

  * Total de ingresos
  * Total de gastos
  * Balance
* Visualización de gastos por categoría mediante gráfico tipo doughnut
* Interfaz moderna y responsive

---

## 🛠️ Tecnologías utilizadas

* HTML5
* CSS3
* Tailwind CSS
* JavaScript (ES Modules)
* Chart.js
* LocalStorage

---

## 🧱 Arquitectura

El proyecto está estructurado de forma modular:

* `app.js` → Punto de entrada
* `expenses.js` → Lógica de negocio
* `storage.js` → Persistencia (LocalStorage)
* `ui.js` → Renderizado del DOM

Esto permite mantener una separación clara de responsabilidades y facilita la escalabilidad del proyecto.

---

## 📊 Visualización de datos

Se utiliza Chart.js para representar los gastos agrupados por categoría.

---

## 💡 Aprendizajes

* Manejo del DOM de forma dinámica
* Uso de módulos ES6 (import/export)
* Gestión de estado en frontend sin frameworks
* Integración de librerías externas (Chart.js)
* Diseño de UI moderna con Tailwind CSS
* Persistencia de datos en el navegador

---

## 📸 Vista previa

![Vista Previa](images/screenshot.png)

---

## 👨‍💻 Autor

Desarrollado por Marvin Castro Girón

---
