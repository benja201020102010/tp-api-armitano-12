let p1 = document.querySelector('#p1')

let btnBuscar = document.querySelector('#btnBusqueda')

let textoBuscar = document.querySelector('#textoBuscar')

btnBuscar .onclick = function(){

    let nombre = textoBuscar.value 




    if(nombre == ""){
        p1.innerHTML = "Ingresá un producto"
        return
    }

    fetch(`https://dummyjson.com/products/search?q=${nombre}`)

    .then(respuesta => respuesta.json())






    .then(datos => {

        p1.innerHTML = ""

        datos.products.forEach(producto => {

            p1.innerHTML += `
                <div class="tarjeta">


                    <h2>${producto.title}</h2>

                    <img src="${producto.thumbnail}">

                    <p>Precio: $${producto.price}</p>

                    <p>Descripción: ${producto.description}</p>

                    <p>Marca: ${producto.brand}</p>

                    <p>Categoría: ${producto.category}</p>

                </div>
            `

        })

    })

}