const descricao = document.getElementById("descricao");
const valor = document.getElementById("valor");
const tipo = document.getElementById("tipo");

const adicionar = document.getElementById("adicionar");

const lista = document.getElementById("lista");


const entradas = document.getElementById("entradas");
const saidas = document.getElementById("saidas");
const saldo = document.getElementById("saldo");



let transacoes = JSON.parse(
    localStorage.getItem("financeUp")
) || [];





function salvar(){

    localStorage.setItem(
        "financeUp",
        JSON.stringify(transacoes)
    );

}




function atualizar(){


    lista.innerHTML="";


    let totalEntrada = 0;

    let totalSaida = 0;



    transacoes.forEach((item,index)=>{


        if(item.tipo==="entrada"){

            totalEntrada += item.valor;

        }else{

            totalSaida += item.valor;

        }




        const li=document.createElement("li");


        li.classList.add("transacao");



        if(item.tipo==="saida"){

            li.classList.add("saida");

        }




        li.innerHTML=`

        <div class="info">

            <strong>${item.descricao}</strong>

            <span>
            ${item.tipo}
            </span>

        </div>


        <div>

            <span class="valor">

            R$ ${item.valor.toFixed(2)}

            </span>


            <button 
            class="delete"
            onclick="remover(${index})">

            X

            </button>


        </div>

        `;



        lista.appendChild(li);



    });



    entradas.innerHTML =
    "R$ " + totalEntrada.toFixed(2);



    saidas.innerHTML =
    "R$ " + totalSaida.toFixed(2);



    saldo.innerHTML =
    "R$ " + 
    (totalEntrada-totalSaida)
    .toFixed(2);



}





adicionar.addEventListener(
"click",
()=>{


    if(
        descricao.value==="" ||
        valor.value===""
    ){

        alert(
        "Preencha todos os campos"
        );

        return;

    }



    const nova = {


        descricao:
        descricao.value,


        valor:
        Number(valor.value),


        tipo:
        tipo.value


    };



    transacoes.push(nova);



    salvar();

    atualizar();



    descricao.value="";

    valor.value="";


});





function remover(index){


    transacoes.splice(
        index,
        1
    );


    salvar();

    atualizar();


}




atualizar();