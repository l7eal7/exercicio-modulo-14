/// <reference types="cypress" />

describe('Teste de Funcionalidade Usuários', () => {
  let token
  before(() => {
    cy.token('fulano@qa.com', 'teste').then(tkn => { token = tkn })
  });

  it('Deve validar contrato de usuários', () => {
    cy.request({
      method: 'GET',
      url: '/usuarios'
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('usuarios');
      expect(response.body.usuarios).to.be.an('array');
    });
  });

  it('Deve listar usuários cadastrados', () => {
    cy.request({
      method: 'GET',
      url: '/usuarios',
      headers: { Authorization: token }
    }).then((response) => {
      expect(response.status).to.eq(200);
    });
  });

  it('Deve cadastrar um usuário com sucesso', () => {
    cy.cadastrarUsuario(token,
      `Teste ${Date.now()}`,
      `teste_${Date.now()}@qa.com`,
      'teste123',
      'true')
      .then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body).to.have.property('_id');
      });

  });

  it('Deve validar email inválido', () => {
    cy.request({
      method: 'POST',
      url: '/usuarios',
      headers: { Authorization: token },
      failOnStatusCode: false,
      body: {
        name: 'Teste',
        email: 'email-invalido'
      }
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('Deve editar um usuário previamente cadastrado', () => {

    return cy.cadastrarUsuario(token,
      `Teste ${Date.now()}`,
      `teste_${Date.now()}@qa.com`,
      'teste123',
      'true')
      .then((res) => {
        expect(res.status).to.eq(201);
        expect(res.body).to.have.property('_id');

        const id = res.body._id;

  cy.editarUsuario(token, id,
          `Teste Editado ${Date.now()}`,
          `teste_editado_${Date.now()}@qa.com`,
          'teste123',
          'true')


  });

  it('Deve deletar um usuário previamente cadastrado', () => {

    cy.cadastrarUsuario(token,
      `Teste ${Date.now()}`,
      `teste_${Date.now()}@qa.com`,
      'teste123',
      'true')
      .then((res) => {
        expect(res.status).to.eq(201);
        expect(res.body).to.have.property('_id');

        const id = res.body._id;

        return cy.excluirUsuario(token, id);
      }).then((response) => {

        expect(response.status).to.be.oneOf([200]);
        expect(response.body.message).to.eq('Registro excluído com sucesso');
      });

  });
});
});
