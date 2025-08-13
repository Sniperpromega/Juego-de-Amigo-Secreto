// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.


ListadeNombres = []; 

// titulo
function AsignarTexto(elemento, texto){
let ElementoHTML = document.querySelector(elemento);
ElementoHTML.innerHTML = texto;
return;
}
//Agregar Los amigos 
function agregarAmigo(){
    
    let nombreDeUsuario = document.getElementById('amigo').value.trim(); //Para capturar el valor que coloca el nombre
    let Lista = document.getElementById('listaAmigos'); //La lista de los nombres en la pagina

    // si el nombre que se agrego ya esta en la lista.
    if (ListadeNombres.includes(nombreDeUsuario)){
        AsignarTexto('h2',`El Nombre "${nombreDeUsuario}" ya esta en la lista`)
    return agregarAmigo; //eso hace que la funcion se llame asi misma.
     
    }  else if(nombreDeUsuario === ''){
        AsignarTexto('h2', 'Debes de Colocar un nombre'); // en caso de que agregue el nombre en espacio.

        return false; //false quiere decir que no agregue el valor.
    }
    // si todo procede bien y que el nombre se agregue al array.
     else {
        AsignarTexto('h2', 'Digita los Demas Nombres');

        ListadeNombres.push(nombreDeUsuario);
        Lista.innerHTML = ListadeNombres.join(', '); // .join() es para los espacios.

        LimpiarCaja();
        
        return true;
    }
}
//Sortear los Nombres.
 function sortearAmigo() {
    let NombreElegido = ListadeNombres[Math.floor(Math.random() * ListadeNombres.length)]; //para generar el nombre ramdom.
    if (ListadeNombres.length == 0){                                                      // en caso de que no coloquen ningun nombre y quieran sortear
        AsignarTexto('h2', 'Coloca algun Nombre para Comenzar a Sortear');
    } else {
        AsignarTexto('h2', `Felicitaciones!! Ha ganado '${NombreElegido}'`);

        ReiniciarSorteo();
        return;
    }
    
}   
//limpiar el input o lo que el usuario tiene escrito.
function LimpiarCaja(){
    document.querySelector('#amigo').value = '';
}
//Esta funcion reinicia todo bacanamente. 

function ReiniciarSorteo(){

    LimpiarCaja()
    ListadeNombres.length = '';        //para limpiar el array.

    let items = document.querySelectorAll('#listaAmigos');
    items.forEach(item => item.remove());
    
    return;
}

