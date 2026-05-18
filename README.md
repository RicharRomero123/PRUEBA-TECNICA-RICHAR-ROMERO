# Random Users App - Full Stack - Richar Romero - NTTDATA

## Descripción del proyecto

La solución fue desarrollada siguiendo una arquitectura cliente/servidor, donde el frontend consume un servicio REST desarrollado en Flask, y el backend se encarga de consumir y procesar la información proveniente de la API externa.

El sistema permite visualizar información como:

- Nombre completo
- Género
- Ubicación
- Correo electrónico
- Fecha de nacimiento
- Fotografía


## Arquitectura utilizada

La aplicación implementa una arquitectura cliente/servicio basada en consumo de APIs REST.

Flujo de funcionamiento:

Frontend (HTML/CSS/JavaScript) esta se conecta al Backend Flask API REST que va cob RandomUser API

El frontend realiza solicitudes HTTP al backend mediante fetch(), mientras que el backend actúa como intermediario encargado de consumir la API externa.

---

## Tecnologías utilizadas

- Python
- Flask
- JavaScript
- HTML5
- CSS3
---

## Experiencia:

Para el desarrollo del proyecto se eligió Flask debido a que es un framework ligero y adecuado para la construcción rápida de servicios RESTfull.

Tengo experiencia desarrollando soluciones backend utilizando APIs, procesamiento de datos y automatización de procesos mediante Python. Asimismo, he trabajado con tecnologías frontend para consumo de servicios REST y renderizado dinámico de información.

La elección de JavaScript, HTML5 y CSS3 permitió implementar una interfaz simple, ligera y enfocada en el consumo del servicio backend, respetando la arquitectura cliente/servidor solicitada en la consigna.

---

## Componentes desarrollados

### Código correspondiente al framework Flask

- Configuración del servidor web Flask
- Manejo de rutas
- Renderizado de templates
- Serialización JSON mediante jsonify()

Documentación oficial:
https://flask.palletsprojects.com/

## Instalación

```bash
pip install -r requirements.txt
```

---

## Ejecución del proyecto

```bash
python app.py
```

---

## Endpoint disponible

### Obtener listado de personas

```http
GET /api/personas
```

---

## Ejemplo de respuesta JSON

```json
[
  {
    "nombre": "John Doe",
    "genero": "male",
    "ubicacion": "New York, United States",
    "correo": "john@example.com",
    "fecha_nacimiento": "1990-01-01",
    "fotografia": "https://randomuser.me/api/portraits/men/1.jpg"
  }
]
```

## API externa utilizada

https://randomuser.me/

Documentación oficial:
https://randomuser.me/documentation