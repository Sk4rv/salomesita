const password = "Cristiano";

function checkPassword() {

    const input = document.getElementById("password").value;

    if (input === password) {

        document.querySelector(".pantalla").style.display = "none";
        document.getElementById("contenido").style.display = "block";

    } else {

        document.getElementById("mensaje").textContent = "Esa no es JAJAJA, pillada.";

    }

}
document.getElementById("continuar").addEventListener("click", function () {

    document.querySelector(".bienvenida").style.opacity = "0";

    setTimeout(() => {

        document.querySelector(".bienvenida").innerHTML = `

            <div class="carta">

    <h2>Para ti </h2>

    <p>
        No queria regalarte algo que fuera solo bonito,

        quiero que sea significativo,

        que puedas abrirlo despues de meses, o tal vez años,


        y que recuerdes que hubo un muchacho que un dia aprendio a hacer una pagina web solo para sorprenderte,

        cada detalle que vas a ver aquí tiene algo en común,

        todos fueron hechos pensando en ti.
    </p>

    <p>
        Así que echele ojo,

        porque esto va estar es melo
    </p>

    <button class="boton" id="irFotos">
        Ver algo más →
    </button>

</div>

        `;

        document.querySelector(".bienvenida").style.opacity = "1";

    },600);

});
setTimeout(() => {

    document.addEventListener("click", function(e){

        if(e.target && e.target.id === "irFotos"){

            document.getElementById("contenido").style.display = "none";
            document.getElementById("cartaLarga").style.display = "block";

        }

    });

},700);

document.addEventListener("click", function(e){

    if(e.target && e.target.id === "continuarFotos"){

        document.getElementById("cartaLarga").style.display = "none";

        document.getElementById("fotos").style.display = "block";

    }

});

document.getElementById("irPompesa").addEventListener("click", function(){

    document.getElementById("fotos").style.display="none";

    document.getElementById("pompesa").style.display="block";

});

document.getElementById("morir1").addEventListener("click", function(){

    alert("¿Por qué mientes?");

    location.reload();

});


document.getElementById("morir2").addEventListener("click", function(){

    alert("Mentiste, pq es el mio JAJAJA");

    location.reload();

});

document.getElementById("correcto").addEventListener("click", function(){

    document.getElementById("pompesa").style.display = "none";

    document.getElementById("playlist").style.display = "flex";

});

document.getElementById("ultimaCarta").addEventListener("click", function(){

    document.getElementById("playlist").style.display = "none";

    document.getElementById("despedida").style.display = "flex";

});