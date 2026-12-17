const inventarioLibros = [
    {Titulo: "La vendedora de rosas", categoria: "Biografia", disponible: true, Autor: "Victor Garcia"},
    {Titulo: "El principito", categoria: "Narrativa", disponible: false, Autor: "Antoine"},
    {Titulo: "Rosario tijeras", categoria: "Biografia", disponible: true, Autor: "jorge Francisco"},
    {Titulo: "Habitos atomicos", categoria: "Autoayuda", disponible: false, Autor: "James clear"},
    {Titulo: "Luna de pluton", categoria: "Narrativa", disponible: true, Autor: "Dross Rotzank"},
    {Titulo: "Memento mori", categoria: "Autoayuda", disponible: false, Autor: "Cesar perez"},
];

inventarioLibros.push = {Titulo: "Paraíso Travel", categoria: "Narrativa", disponible: true, Autor: "Jorge Franco"};

const reservaLibros = {...inventarioLibros};

reservaLibros.push = {Titulo: "Vuelo nocturno", categoria: "Narrativa", disponible: true, Autor: "Antoine"};

console.log(inventarioLibros);
console.log(reservaLibros);

const {Titulo, Autor} = reservaLibros[0]

console.log(reservaLibros[0]);

const Recomendado = "Estimado usuario, el libro recomentado por su gran revuelo es: "

console.log(reservaLibros[0] && {Titulo, Autor});

