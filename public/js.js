const API="/atividades";

const form=document.getElementById("formAtividade");

const id=document.getElementById("id");

const titulo=document.getElementById("titulo");

const descricao=document.getElementById("descricao");

const data=document.getElementById("data");

const horario=document.getElementById("horario");

const prioridade=document.getElementById("prioridade");

const status=document.getElementById("status");

const lista=document.getElementById("listaAtividades");

async function carregar(){

    const resposta=await fetch(API);

    const atividades=await resposta.json();

    lista.innerHTML="";

    atividades.forEach(item=>{

        lista.innerHTML+=`

        <div class="card">

        <h3>${item.titulo}</h3>

        <p>${item.descricao}</p>

        <p>Data: ${item.data}</p>

        <p>Horário: ${item.horario}</p>

        <p>Prioridade: ${item.prioridade}</p>

        <p>Status: ${item.status}</p>

        <button onclick="editar(${item.id})">Editar</button>

        <button onclick="excluir(${item.id})">Excluir</button>

        </div>

        `;

    });

}

form.addEventListener("submit",async(e)=>{

    e.preventDefault();

    const atividade={

        titulo:titulo.value,

        descricao:descricao.value,

        data:data.value,

        horario:horario.value,

        prioridade:prioridade.value,

        status:status.value

    };

    if(id.value==""){

        await fetch(API,{

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify(atividade)

        });

    }else{

        await fetch(`${API}/${id.value}`,{

            method:"PUT",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify(atividade)

        });

    }

    limpar();

    carregar();

});

async function editar(codigo){

    const resposta=await fetch(API);

    const atividades=await resposta.json();

    const atividade=atividades.find(item=>item.id===codigo);

    id.value=atividade.id;

    titulo.value=atividade.titulo;

    descricao.value=atividade.descricao;

    data.value=atividade.data;

    horario.value=atividade.horario;

    prioridade.value=atividade.prioridade;

    status.value=atividade.status;

}

async function excluir(codigo){

    await fetch(`${API}/${codigo}`,{

        method:"DELETE"

    });

    carregar();

}

function limpar(){

    id.value="";

    titulo.value="";

    descricao.value="";

    data.value="";

    horario.value="";

    prioridade.value="Baixa";

    status.value="Pendente";

}

document.getElementById("btnLimpar").addEventListener("click",limpar);

carregar();

