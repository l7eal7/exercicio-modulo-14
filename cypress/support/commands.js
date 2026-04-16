Cypress.Commands.add('token', (email, senha) => {
  return cy.request({
    method: 'POST',
    url: 'login',
    body: {
      email: email,
      password: senha,
    }
  }).then((response) => {
    expect(response.status).to.equal(200);
  });
});

Cypress.Commands.add('cadastrarProduto', (token, produto, preco, descricao, quantidade) => {
  cy.request({
    method: 'POST',
    url: 'produtos',
    headers: { Authorization: token },
    body: {
      "nome": produto,
      "preco": preco,
      "descricao": descricao,
      "quantidade": quantidade
    },
    failOnStatusCode: false
  })
})

Cypress.Commands.add('cadastrarUsuario', (token, nome, email, password, administrador) => {
  cy.request({
    method: 'POST',
    url: 'usuarios',
    headers: { Authorization: token },
    body: {
      "nome": nome,
      "email": email,
      "password": password,
      "administrador": administrador
    },
  })
});


Cypress.Commands.add('editarUsuario', (token, id, nome, email, password, administrador) => {
  return cy.request({
    method: 'PUT',
    url: `/usuarios/${id}`,
    headers: { Authorization: token },
    body: {
      "nome": nome,
      "email": email,
      "password": password,
      "administrador": administrador
    }
  });
});

Cypress.Commands.add('excluirUsuario', (token, id) => {
  cy.request({
    method: 'DELETE',
    url: `/usuarios/${id}`,
    headers: { Authorization: token },
  });
});

