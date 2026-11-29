-----Servicio Web con Express-----

Tarea 5 de Programación Web - ITLA
Nicole Alejandra Santana Sánchez - 2025-1213

Pues en las tareas 3 y 4 yo usaba el servicio del profe (raydelto.org/agenda.php) para traer y guardar los contactos. En esta me tocó hacer mi propio servicio, o sea el backend, con Node.js y la librería Express.

¿Y qué hace? Pues tiene dos rutas:

GET /agenda me devuelve la lista de todos los contactos en JSON.
POST /agenda guarda un contacto nuevo. Hay que mandarle un JSON con el nombre, el apellido y el teléfono, y si falta algo me devuelve un error.

Los contactos se guardan en el archivo contactos.json, así no se pierden cuando apago el servidor. También le puse lo de CORS para que otras páginas se puedan conectar, por ejemplo mi agenda de la tarea 3 si le cambio la dirección.

Y le hice una paginita en la carpeta public con los mismos colores de mi agenda, para probar el GET y el POST sin tener que usar otra herramienta.

Para correrlo hay que tener Node.js instalado y poner en la terminal:

npm install
npm start

Y después abrir http://localhost:3000 en el navegador.

Así se ve la página de prueba:

![Captura de la página de prueba](captura.png)

Y así responde el GET cuando entras a /agenda:

![Captura del GET](captura-get.png)
