const request = require('supertest');
const { expect } = require('chai');

const baseUrl = 'https://gorest.co.in/public/v2';
const token = '1915a9ad09cecdc0e38233cb4cda617c7483e670b96f81409bdfb9f50cf38c14'; 

describe('GoREST API tests', function () {

  // Отримати список користувачів
  it('GET /users - має повертати список користувачів', async function () {
    const res = await request(baseUrl)
      .get('/users')
      .expect(200);

    expect(res.body).to.be.an('array');
    console.log('Отримано користувачів:', res.body.length);
  });

  // Створити нового користувача
  it('POST /users - створює нового користувача', async function () {
    const newUser = {
      name: 'Test User',
      gender: 'male',
      email: `test${Date.now()}@mail.com`,
      status: 'active'
    };

    const res = await request(baseUrl)
      .post('/users')
      .set('Authorization', `Bearer ${token}`)
      .send(newUser)
      .expect(201);

    expect(res.body).to.include.keys('id', 'name', 'email');
    console.log('Користувача створено з ID:', res.body.id);

    this.createdUserId = res.body.id;
  });

  // Оновити дані користувача
  it('PUT /users/:id - оновлює дані користувача', async function () {

    const createRes = await request(baseUrl)
      .post('/users')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Update Me',
        gender: 'female',
        email: `update${Date.now()}@mail.com`,
        status: 'active'
      })
      .expect(201);

    const userId = createRes.body.id;


    const res = await request(baseUrl)
      .put(`/users/${userId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Updated User Name' })
      .expect(200);

    expect(res.body.name).to.equal('Updated User Name');
    console.log('Користувача оновлено:', res.body);
  });

  // Видалити користувача
  it('DELETE /users/:id - видаляє користувача', async function () {
    const createRes = await request(baseUrl)
      .post('/users')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Delete Me',
        gender: 'male',
        email: `delete${Date.now()}@mail.com`,
        status: 'active'
      })
      .expect(201);

    const userId = createRes.body.id;


    await request(baseUrl)
      .delete(`/users/${userId}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204);

    console.log(`Користувача з ID ${userId} успішно видалено`);
  });

});
