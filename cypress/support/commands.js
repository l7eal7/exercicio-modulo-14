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

 Cypress.Commands.add('cadastrarProduto' , (token, produto, preco, descricao, quantidade) =>{
    cy.request({
        method: 'POST', 
        url: 'produtos',
        headers: {Authorization: token}, 
        body: {
            "nome": produto,
            "preco": preco,
            "descricao": descricao,
            "quantidade": quantidade
          }, 
          failOnStatusCode: false
    })
 })

