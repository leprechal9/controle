let dados = [];

function atualizarTabela() {
  const tbody = document.querySelector("#tabela tbody");
  tbody.innerHTML = "";

  dados.forEach(item => {
    const tr = document.createElement("tr");

    Object.values(item).forEach(valor => {
      const td = document.createElement("td");
      td.textContent = valor;
      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });
}

function limparCampos() {
  document.getElementById("quantidade").value = "";
  document.getElementById("material").value = "";
  document.getElementById("data").value = "";
  document.getElementById("responsavel").value = "";
  document.getElementById("compartimento").value = "";
}

document.getElementById("adicionar").addEventListener("click", () => {
  const quantidade = document.getElementById("quantidade").value.trim();
  const material = document.getElementById("material").value.trim();
  const data = document.getElementById("data").value;
  const responsavel = document.getElementById("responsavel").value.trim();
  const compartimento = document.getElementById("compartimento").value.trim();

  if (!quantidade || !material || !data || !responsavel || !compartimento) {
    alert("Preencha todos os campos!");
    return;
  }

  dados.push({
    Quantidade: quantidade,
    Material: material,
    Data: data,
    Responsavel: responsavel,
    Compartimento: compartimento
  });

  atualizarTabela();
  limparCampos();
});

document.getElementById("salvarExcel").addEventListener("click", () => {
  if (dados.length === 0) {
    alert("Nenhum dado para salvar!");
    return;
  }

  // Necessário incluir a lib xlsx no HTML para esta função funcionar
  const worksheet = XLSX.utils.json_to_sheet(dados);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Materiais");
  XLSX.writeFile(workbook, "controle_almoxarifado.xlsx");
});

document.getElementById("limparLista").addEventListener("click", () => {
  if (confirm("Tem certeza que deseja limpar toda a lista?")) {
    dados = [];
    atualizarTabela();
  }
});
