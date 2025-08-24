document.addEventListener("DOMContentLoaded", () => {

    const bg = document.querySelector(".bg");
    const content = document.querySelector(".content");

    // FADE-IN conjunto (fundo + conteúdo)
    setTimeout(() => {
        if(bg) bg.style.opacity = 1;
        if(content) content.style.opacity = 1;
    }, 50);

    // FADE-OUT ao clicar nos links
    const links = document.querySelectorAll("a");
    links.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const href = this.getAttribute("href");
            if(bg) bg.style.opacity = 0;
            if(content) content.style.opacity = 0;
            setTimeout(() => {
                window.location.href = href;
            }, 800);
        });
    });

    // Dólar
    if(document.getElementById("valorDolar")) {
        fetch(`https://economia.awesomeapi.com.br/json/last/USD-BRL`)
        .then(res => res.json())
        .then(economia => {
            document.getElementById("valorDolar").innerHTML = "R$ " + parseFloat(economia.USDBRL.bid).toFixed(2);
            document.getElementById("valorMaiorDolar").innerHTML = "R$ " + parseFloat(economia.USDBRL.high).toFixed(2);
            document.getElementById("valorMenorDolar").innerHTML = "R$ " + parseFloat(economia.USDBRL.low).toFixed(2);
        });
    }

    // Clima
    if(document.getElementById("city")) {
        async function getWeather() {
            let cidade = document.getElementById('city').value;
            let resposta = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&units=metric&appid=64ed82577ced7f69cb1687f0ce536131`);
            let tempCelsius = resposta.data.main.temp;
            document.getElementById('temperatura').innerHTML = `A Temperatura da cidade "${cidade}" é ${tempCelsius.toFixed(0)} °C`;
        }
        document.querySelector('button[onclick="getWeather()"]').addEventListener('click', getWeather);
    }

    // CEP
    if(document.getElementById("cep")) {
        const preencherFormulario = (endereco) => {
            document.getElementById("rua").value = endereco.logradouro;
            document.getElementById("bairro").value = endereco.bairro;
            document.getElementById("cidade").value = endereco.localidade;
            document.getElementById("estado").value = endereco.uf;
        }

        const cepvalido = (cep) => cep.length == 8;

        const PesquisaCep = async () => {
            const cep = document.getElementById("cep").value;
            const url = `https://viacep.com.br/ws/${cep}/json/`;
            if(cepvalido(cep)) {
                const dados = await fetch(url);
                const endereco = await dados.json();
                preencherFormulario(endereco);
            }
        }
        document.getElementById('cep').addEventListener('focusout', PesquisaCep);
    }

});