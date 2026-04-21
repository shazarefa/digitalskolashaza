const request = require('supertest');
const { expect } = require('chai');
const Ajv = require('ajv');
const { getSchema, postSchema } = require('../schemas/user_schema');

const ajv = new Ajv();
const baseUrl = 'https://jsonplaceholder.typicode.com';

describe('API Automation Testing - JSONPlaceholder', () => {

    it('Harus berhasil mendapatkan detail user (GET)', async () => {
        const response = await request(baseUrl).get('/users/1');
        expect(response.status).to.equal(200);
        
        const validate = ajv.compile(getSchema);
        expect(validate(response.body)).to.be.true;
    });

    it('Harus berhasil membuat post baru (POST)', async () => {
        const body = {
            title: 'foo',
            body: 'bar',
            userId: 1
        };
        const response = await request(baseUrl)
            .post('/posts')
            .send(body);
        expect(response.status).to.equal(201);
        
        const validate = ajv.compile(postSchema);
        expect(validate(response.body)).to.be.true;
    });
});