<!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8" />
<title>Lista de Pacientes</title>
<!-- Inclua seu CSS aqui, se desejar -->
</head>
<body>

<h1>Lista de Pacientes</h1>

<table border="1" cellpadding="5" cellspacing="0">
  <thead>
    <tr>
      <th>Código</th>
      <th>Nome</th>
      <th>Convenio</th>
      <th>Telefone</th>
      <th>Sexo</th>
      <th>Ações</th>
    </tr>
  </thead>
  <tbody id="tabelaPacientes">
  </tbody>
</table>

<script>
// Seu código JavaScript aqui
const listaPacientes = [
  {
    codigo: 1,
    nome: 'Sebastião',
    convenio: 'Particular',
    telefone: '47 97777-6666',
    sexo: 'Feminino'
  },
  {
    codigo: 2,
    nome: 'Maria',
    convenio: 'Particular',
    telefone: '47 98888-7777',
    sexo: 'Feminino'
  },
  {
    codigo: 3,
    nome: 'Carlos',
    convenio: 'Convênio A',
    telefone: '47 99999-8888',
    sexo: 'Masculino'
  }
];

function gerarListaPacientes() {
  const tabelaPacientes = document.getElementById('tabelaPacientes');
  tabelaPacientes.innerHTML = '';

  for (let paciente of listaPacientes) {
    tabelaPacientes.innerHTML += `
      <tr>
        <td>${paciente.codigo}</td>
        <td>${paciente.nome}</td>
        <td>${paciente.convenio}</td>
        <td>${paciente.telefone}</td>
        <td>${paciente.sexo}</td>
        <td>
          <button class="btn btn-primary">Editar</button>
          <button class="btn btn-danger">Excluir</button>
        </td>
      </tr>
    `;
  }
}

// Chamando a função para preencher a tabela ao carregar a página
window.onload = gerarListaPacientes;
</script>

</body>
</html>
