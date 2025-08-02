//Variables
let numeroSecreto = 4;
let numeroUsuario = 0;
let intentos = 1;

let palabraVeces = 'vez';


while (numeroUsuario != numeroSecreto) {

        let numeroUsuario = prompt("Me indicas un número entre 1 y 10 por favor:");

        console.log(numeroUsuario);

        if (numeroUsuario == numeroSecreto) {
            //Acertamos, fue verdadera la condición
            alert(`Acertaste, el número es: ${numeroUsuario}. lo hiciste en ${intentos} ${palabraVeces}`);
        } else {
            if( numeroUsuario > numeroSecreto){
                alert('El número es menor que el que has indicado');
                
            }else{
                alert('El número es mayor que el que has indicado');
                
            }
            intentos++;
            //en este esta linea lo que hacemos es moficar el valor de la 
            //variable palabraVeces, para que se adapte al número de intentos
            palabraVeces = "veces"; 
    }
}