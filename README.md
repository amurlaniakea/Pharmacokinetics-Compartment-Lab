# 🧬 Pharmacokinetics-Compartment-Lab

### Enfermería, Farmacología y Práctica Clínica · Modelos de Distribución de Fármacos

![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero%20(Vanilla%20HTML5%2FCSS3%2FJS)-00f3ff?style=for-the-badge)
![Languages](https://img.shields.io/badge/i18n-ES%20%7C%20FR%20%7C%20EN-00ff9d?style=for-the-badge)
![GitHub Pages Ready](https://img.shields.io/badge/GitHub%20Pages-Ready-ff007f?style=for-the-badge)
![License](https://img.shields.io/badge/License-AGPL--3.0--or--later-00f3ff?style=for-the-badge)

**Demo en vivo / Live Demo / Démo en direct:** https://amurlaniakea.github.io/Pharmacokinetics-Compartment-Lab/

**Pharmacokinetics-Compartment-Lab** es un simulador interactivo de código abierto diseñado para la docencia universitaria en **Enfermería, Medicina, Farmacia y Ciencias Biomédicas**. Permite visualizar en tiempo real cómo se distribuyen, equilibran y eliminan los fármacos en modelos de **uno y dos compartimentos** sin recurrir a software propietario complejo.

---

## ✨ Características Principales

- **Simulación Compartimental Visual con Geodésicas Neón (`Canvas shadowBlur`)**:
  - **Modelo Monocompartimental ($V_1$)**: El organismo actúa como un único compartimento central homogéneo (plasma y órganos altamente perfundidos).
  - **Modelo Bicompartimental ($V_1 + V_2$)**: Visualiza la transferencia bidireccional ($k_{12}$ y $k_{21}$) entre el plasma central y los tejidos periféricos, ilustrando el fenómeno clínico de **redistribución**.
  - **Intensidad Cromática Dinámica**: Los nodos compartimentales modifican su luminosidad y radio de resplandor según la concentración instantánea ($C_p$ y $C_t$).
- **Curva Concentración-Tiempo y Ventana Terapéutica**:
  - Trazado en tiempo real de $C_p(t)$ y $C_t(t)$ con sombreado de la **Zona Subterapéutica ($< \text{CME}$)**, **Ventana Terapéutica ($\text{CME} - \text{CMT}$)** y **Zona Tóxica ($> \text{CMT}$)**.
- **Vías y Regímenes de Administración**:
  - **Bolo Intravenoso (IV)**: Inyección directa instantánea en $V_1$ (permite simular dosis múltiples y acumulación).
  - **Infusión IV Continua ($R_0$)**: Permite observar la aproximación al estado estacionario (*steady-state*, $C_{ss} = R_0 / CL$) tras 4–5 vidas medias.
  - **Vía Oral / Extravascular ($k_a$)**: Simula el depósito gastrointestinal y la fase de absorción.
- **Casos Clínicos Preconfigurados**:
  - *Gentamicina IV* (1-Comp, índice terapéutico estrecho)
  - *Vancomicina en Perfusión* (2-Comp, infusión continua)
  - *Diazepam Lipofílico* (2-Comp, redistribución tisular rápida)
  - *Amoxicilina Oral* (1-Comp, cinética de absorción $k_a$)
- **Soporte Trilingüe Instantáneo (`ES` / `FR` / `EN`)**: Toda la interfaz, telemetría, etiquetas de los lienzos y guía clínica cambian al instante entre Español, Francés e Inglés.
- **Cero Dependencias Externas**: Todo el motor matemático (integración Runge-Kutta/Euler sub-escalonada), estilos CSS y renderizado Canvas reside en un único archivo `index.html`.

---

## 📐 Ecuaciones Farmacocinéticas Implementadas

$$\frac{dA_{\text{gut}}}{dt} = -k_a \cdot A_{\text{gut}}$$

$$\frac{dA_1}{dt} = R_0 + k_a \cdot A_{\text{gut}} - k_{el} \cdot A_1 - k_{12} \cdot A_1 + k_{21} \cdot A_2$$

$$\frac{dA_2}{dt} = k_{12} \cdot A_1 - k_{21} \cdot A_2$$

$$t_{1/2} = \frac{\ln(2)}{k_{el}} = \frac{0.693 \cdot V_1}{CL}$$

---

## 🚀 Uso

El simulador es **autocontenido** (cero dependencias externas): no requiere instalación.

1. **Demo en vivo:** abre <https://amurlaniakea.github.io/Pharmacokinetics-Compartment-Lab/> en cualquier navegador moderno.
2. **Local:** clona el repositorio y abre `index.html` directamente en el navegador.

Para verificar la integridad del repositorio (requiere Node.js ≥ 18):

```bash
node --test
```

---

## 📄 Licencia

Distribuido bajo la **GNU Affero General Public License v3.0 o posterior** (`AGPL-3.0-or-later`). Ver el archivo [LICENSE](LICENSE) para el texto íntegro de la licencia.

Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>

Al servirse como sitio estático público vía GitHub Pages, el código fuente está siempre disponible en el repositorio, en cumplimiento de la §13 (*Remote Network Interaction*) de la AGPL-3.0. El software se distribuye sin ninguna garantía; su uso es exclusivamente docente y no constituye consejo médico ni pauta de dosificación.

---

## 📧 Contacto

- **Autor**: Pedro Sordo Martínez
- **e-mail**: amurlaniakea@gmail.com
- **Hugging Face**: [MagoPredator](https://huggingface.co/MagoPredator)