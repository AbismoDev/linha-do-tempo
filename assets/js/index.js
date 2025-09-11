document.addEventListener("DOMContentLoaded", () => {

    let linhaDoTempo = [];
    let ultimoID = 0;

    let containerLinhaDoTempo = document.querySelector("#linha--tempo");

    const form = document.querySelector("#form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const inputNomeEvento = document.querySelector("#input--nome--evento");
        const inputDataEvento = document.querySelector("#input--data--evento");
        const inputDescEvento = document.querySelector("#input--desc--evento");

        if(inputNomeEvento.value === "" || inputDataEvento.value === "" || inputDescEvento.value === "") {
            // erro mensagem
            // <div class="erro">
            //     <p>Insira o nome, data do evento e a descrição do evento!</p>
            // </div>
            alert("Insira o nome, data do evento e a descrição do evento!")
            return;
        }

        const nomeEvento = inputNomeEvento.value;
        const valorDataEvento = inputDataEvento.value;
        const descEvento = inputDescEvento.value;

        const dataEvento = new Date(valorDataEvento + "T00:00:00");
        const diaEvento = (dataEvento.getDate() < 10) ? `0${dataEvento.getDate()}`: dataEvento.getDate();
        const mesEvento = ((dataEvento.getMonth() + 1) < 10) ? `0${(dataEvento.getMonth() + 1)}` : (dataEvento.getMonth() + 1);
        const anoEvento = dataEvento.getFullYear();

        let id = ultimoID + 1;
        ultimoID = id;
        
        linhaDoTempo.push(
            {
                id: id,
                nome: nomeEvento, 
                data: `${diaEvento}/${mesEvento}/${anoEvento}`, 
                dataTime: dataEvento.getTime(), 
                descricao: descEvento
            }
        );

        console.log("evento adicionado: ", linhaDoTempo);

    });

    // Abrir o modal
    const abrirModal = document.querySelector("#abrirModal");
    abrirModal.addEventListener('click', () => {
        let modal = document.querySelector("#modal");
        modal.style.display = "flex";

        // Depois de abrirmos o modal, devemos mostrar toda nossa lista de eventos    
        containerLinhaDoTempo.innerHTML = "";
        if(linhaDoTempo.length === 0) {
            containerLinhaDoTempo.style.overflow = "auto";
        }  

        let linhaDoTempoOrdenada = linhaDoTempo.sort((a, b) =>  a.dataTime - b.dataTime);

        exibirLinhaDoTempo(linhaDoTempoOrdenada);
        eventoDeletar(linhaDoTempoOrdenada);

        document.querySelector("#fechar--modal").addEventListener("click", () => modal.style.display = "none");
    });

    function exibirLinhaDoTempo(linhaDoTempoOrdenada) {  
        containerLinhaDoTempo.innerHTML = "";
        linhaDoTempoOrdenada.forEach((eventos) => {
            containerLinhaDoTempo.innerHTML += 
            `
                <div class="container--evento">
                    <div class="bullet--tempo"></div>
                    <div class="container--evento--texto">
                        <p><b>Nome:</b> ${eventos.nome}</p>
                        <p><b>Descrição:</b> ${eventos.descricao}</p>
                        <p><b>Data:</b> ${eventos.data}</p>
                    </div>
                    <button type="button" id="${eventos.id}" class="btn--excluir"><i class="fa-solid fa-trash"></i> Excluir evento</button>
                </div>
            `;  
        });     
    }

    function deletarEvento (e, linhaDoTempoOrdenada) {
        const id = parseInt(e.target.id);
        const index = linhaDoTempoOrdenada.findIndex(evento => evento.id === id);
        linhaDoTempoOrdenada.splice(index, 1);
        console.log("id clicado: ", id) 
        
        exibirLinhaDoTempo(linhaDoTempoOrdenada);
        eventoDeletar(linhaDoTempoOrdenada);
    }

    function eventoDeletar(linhaDoTempoOrdenada) {
        let botaoExcluir = document.querySelectorAll(".btn--excluir");
        for(let i = 0; i < botaoExcluir.length; i++) {
            botaoExcluir[i].addEventListener("click", (e) => deletarEvento(e, linhaDoTempoOrdenada))
        }  
    }

}); // Fim do DOMContentLoaded;