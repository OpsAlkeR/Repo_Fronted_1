0. Manipulación del DOM

1. ¿Qué es la manipulación del DOM?
El DOM (Document Object Model) es la representación en forma de árbol que hace el navegador de un documento HTML. Manipular el DOM significa usar JavaScript para acceder, leer, modificar, agregar o eliminar elementos, atributos y estilos de una página web de forma dinámica, sin necesidad de recargar el navegador.

---

2. ¿Qué métodos se usan para capturar los datos en el DOM?
Para seleccionar o capturar elementos del HTML y leer sus datos (como texto o valores de un formulario), se usan principalmente estos métodos:

document.getElementById("id"): Captura un único elemento por su atributo id.
document.querySelector("selector"): Captura el primer elemento que coincida con un selector CSS (puede ser #id, .clase o una etiqueta como h1).
document.querySelectorAll("selector"): Captura todos los elementos que coincidan con un selector CSS y los devuelve en una lista (NodeList).
document.getElementsByClassName("clase"): Devuelve una colección de todos los elementos con esa clase.
document.getElementsByTagName("etiqueta"): Devuelve una colección de elementos por su nombre de etiqueta (ej. p, input).

3. ¿Cómo insertar datos con el DOM?
Una vez que tienes el elemento capturado, puedes insertar o cambiar su contenido usando estas propiedades y métodos:

.textContent`: Inserta o reemplaza solo texto plano (más seguro contra inyección de código).
