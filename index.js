
const axios = require("axios");
const { inserirOuAtualizar } = require("./src/database");
const { gerarRelatorio } = require("./src/report");

async function puxarUsuariosDaApi() {
  try {
    const req = await axios.get("https://randomuser.me/api/?results=150");
    return req.data.results;
  } catch (e) {
    console.log("Erro ao processar: ", e);
    return [];
  }
}

function maiorDeIdade(data) {
  const d = new Date(data);
  const hoje = new Date();
  let idade = hoje.getFullYear() - d.getFullYear();
  return idade > 18 ;
}

function arrumarUsuario(u) {
  return {
    email: u.email,
    sexo: u.gender,
    nome: u.name.first,
    sobrenome: u.name.last,
    data_nascimento: u.dob.date,
    celular: u.cell,
  };
}

(async () => {
 
  let contagem = {
    total: 0,
    adicionados: 0,
    atualizados: 0,
    ignorados: 0,
  };

  const lista = await puxarUsuariosDaApi();

  for (const x of lista) {
    contagem.total++;

    if (!maiorDeIdade(x.dob.date)) {
      contagem.ignorados++;
      continue;
    }

    const pessoaPronta = arrumarUsuario(x);

    try {
      const r = await inserirOuAtualizar(pessoaPronta);
      if (r && r.action === "updated") {
        contagem.atualizados++;
      } else {
        contagem.adicionados++;
      }
    } catch (e) {
      console.log("Erro no banco:", e);
    }
  }

  gerarRelatorio(contagem);
})();