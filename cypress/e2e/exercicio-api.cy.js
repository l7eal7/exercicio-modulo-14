/// <reference types="cypress" />

describe('Teste de Funcionalidade Usuários', () => {
  let token
  before(() => {
    cy.token('fulano@qa.com', 'teste').then(tkn => { token = tkn })
  });

  it('Deve validar contrato de usuários', () => {
    cy.request('usuarios').then(async (response) => {
      expect(response.status).to.eq(200);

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

    cy.request({
      method: 'POST',
      url: '/usuarios',
      body: {
        nome: 'Ulisses Araujo',
        email: `teste_${Date.now()}@qa.com`,
        password: 'teste123',
        administrador: 'true'
      }
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('_id');
      expect(response.body.message).to.eq('Cadastro realizado com sucesso');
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

    return cy.request({
      method: 'POST',
      url: '/usuarios',
      headers: { Authorization: token },
      body: {
        nome: 'Ulisses Araujo',
        email: `teste_${Date.now()}@qa.com`,
        password: 'teste123',
        administrador: 'true'
      }
    }).then((res) => {

      expect(res.status).to.eq(201);
      expect(res.body).to.have.property('_id')

      const id = res.body._id; // corrigido

      return cy.request({
        method: 'PUT',
        url: `/usuarios/${id}`,
        headers: { Authorization: token },
        body: {
          nome: 'Nome Atualizado',
          email: `edit_${Date.now()}@qa.com`,
          password: 'teste123',
          administrador: 'true'
        }
      });

    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.message).to.eq('Registro alterado com sucesso');
    });

  });

  it('Deve deletar um usuário previamente cadastrado', () => {

    return cy.request({
      method: 'POST',
      url: '/usuarios',
      headers: { Authorization: token },
      body: {
        nome: 'Ulisses Araujo',
        email: `teste_${Date.now()}@qa.com`,
        password: 'teste123',
        administrador: 'true'
      }
    }).then((res) => {

      expect(res.status).to.eq(201);

      const id = res.body._id; // corrigido

      return cy.request({
        method: 'DELETE',
        url: `/usuarios/${id}`,
        headers: { Authorization: token }
      });

    }).then((response) => {

      expect(response.status).to.be.oneOf([200]);
      expect(response.body.message).to.eq('Registro excluído com sucesso');   
    });

  });
});

