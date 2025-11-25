const fs = require("fs");

// impressora ligada 🔊
function gerarRelatorio(dados) {
  const texto = `Relatório da integração

Processados: ${dados.total}
Adicionados: ${dados.adicionados}
Atualizados: ${dados.atualizados}
Ignorados: ${dados.ignorados}
`;
  fs.writeFileSync("relatorio.txt", texto);
  console.log(texto);
  console.log("Relatório gerado: relatorio.txt ✨");
}

module.exports = { gerarRelatorio };