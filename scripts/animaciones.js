//==================================================
// ANIMACIONES
//==================================================

function scrollChat(){

    const mensajes=document.getElementById("mensajesAsistente");

    mensajes.scrollTop=mensajes.scrollHeight;

}

function efectoEntrada(elemento){

    elemento.animate(

        [

            {

                opacity:0,
                transform:"translateY(12px)"

            },

            {

                opacity:1,
                transform:"translateY(0)"

            }

        ],

        {

            duration:180,
            easing:"ease-out"

        }

    );

}