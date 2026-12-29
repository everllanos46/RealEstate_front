# RealEstate (front)

## Qué hace

Interfaz en React y Material UI para la API de inmuebles: listar, filtrar, ver detalle y crear propiedades, propietarios y trazas.

## Qué se necesita

- Node.js 18 o superior y npm
- RealEstate API corriendo

## Cómo correrlo

Pon la URL de la API en `.env` (`REACT_APP_API_URL`).

```powershell
npm install
npm start
```

Abre http://localhost:3000.

## Instalar (una sola vez)

```powershell
winget install -e --id Git.Git
winget install -e --id OpenJS.NodeJS.22
```

## Configuración y claves

Ya vienen en el repositorio: `.env`.

Variables que lee el código (no todas son obligatorias):

| Para qué | Variables |
|---|---|
| dirección de un servicio | `REACT_APP_API_URL` |

---

_Guía escrita a partir de la lectura del código. Los pasos no se han probado._
