import "bootstrap";
import "./style.css";

window.onload = function() {

let pronoun = ['the', 'our'];
let adject = ['great', 'big'];
let noun = ['jogger', 'racoon'];

let dominios = "" ;

pronoun.map((p) => {
    adject.map((a) => {
        noun.map((n) => {
            dominios += `<p> ${p}${a}${n}.com </p>`
        })
    })
})

 const lista = document.querySelector('#domains');
 lista.innerHTML = dominios

}



