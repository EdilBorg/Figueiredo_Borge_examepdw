/* JavaScript básico - CasaNova Imobiliária */

/* Função para validar o formulário de contacto */
function validarFormulario(event) {
    var nome = document.getElementById("nome").value;
    var email = document.getElementById("email").value;
    var telefone = document.getElementById("telefone").value;
    var mensagem = document.getElementById("mensagem").value;
    var tipo = document.getElementById("tipo").value;

    var temErro = false;
    var mensagemErro = "";

    /* Verificar campos obrigatórios */
    if (nome == "") {
        temErro = true;
        mensagemErro = mensagemErro + "O nome é obrigatório.\n";
    }

    if (email == "") {
        temErro = true;
        mensagemErro = mensagemErro + "O email é obrigatório.\n";
    } else {
        /* Verificar se tem @ e ponto no email */
        if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
            temErro = true;
            mensagemErro = mensagemErro + "O email deve ser válido (exemplo: nome@email.com).\n";
        }
    }

    if (telefone == "") {
        temErro = true;
        mensagemErro = mensagemErro + "O telefone é obrigatório.\n";
    } else {
        /* Verificar se tem exatamente 9 dígitos */
        if (telefone.length != 9 || isNaN(telefone)) {
            temErro = true;
            mensagemErro = mensagemErro + "O telefone deve ter exatamente 9 dígitos.\n";
        } else {
            /* Verificar se começa com 82, 83, 84, 85, 86 ou 87 */
            var prefixo = telefone.substring(0, 2);
            if (prefixo != "82" && prefixo != "83" && prefixo != "84" && prefixo != "85" && prefixo != "86" && prefixo != "87") {
                temErro = true;
                mensagemErro = mensagemErro + "O telefone deve começar com 82, 83, 84, 85, 86 ou 87.\n";
            }
        }
    }

    if (tipo == "") {
        temErro = true;
        mensagemErro = mensagemErro + "Selecione o tipo de imóvel.\n";
    }

    if (mensagem == "") {
        temErro = true;
        mensagemErro = mensagemErro + "A mensagem é obrigatória.\n";
    }

    /* Se tiver erro, usa preventDefault() e mostra o alerta */
    if (temErro == true) {
        event.preventDefault();
        alert(mensagemErro);
    } else {
        alert("Mensagem enviada com sucesso! Entraremos em contacto em breve.");
    }
}

/* Função para filtrar os imóveis na tabela */
function filtrarImoveis() {
    var filtro = document.getElementById("filtro-tipo").value;
    var linhas = document.getElementsByClassName("linha-imovel");
    var i;

    for (i = 0; i < linhas.length; i++) {
        var tipoImovel = linhas[i].getAttribute("data-tipo");

        if (filtro == "todos" || filtro == tipoImovel) {
            linhas[i].style.display = "";
        } else {
            linhas[i].style.display = "none";
        }
    }
}

/* Função para agendar visita (alteração dinâmica da página) */
function agendarVisita(nomeImovel) {
    var lista = document.getElementById("lista-visitas");
    var item = document.createElement("li");
    item.innerHTML = nomeImovel + " - Visita marcada";
    lista.appendChild(item);
    alert("Visita agendada para: " + nomeImovel);
}

/* Função para limpar a lista de visitas */
function limparVisitas() {
    var lista = document.getElementById("lista-visitas");
    lista.innerHTML = "";
    alert("Lista de visitas limpa.");
}