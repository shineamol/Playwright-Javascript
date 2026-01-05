const {test, expect } = require('../fixtures/ApiFixture');
const { APIRequestContext } = require('@playwright/test');
const apiPayload = require('../testData/ApiTestsTestData.json');

let objectId;
test.beforeAll('Create/add object via API', async ({ request, apiBaseUrl } ) => {
    const response = await request.post(`${apiBaseUrl}/objects`, {
        data: apiPayload.createData
    }, {
        headers: apiPayload.headers
    });
    expect(response.status()).toBe(apiPayload.statusCodes.create);
    const responseData = await response.json();
    expect(responseData.name).toBe(apiPayload.createData.name);
    expect(responseData.data.price).toBe(apiPayload.createData.data.price);
    objectId = responseData.id;
});

test('Get the single object via API', async ({ request, apiBaseUrl }) => {
    const response = await request.get(`${apiBaseUrl}/objects/${objectId}`);
    expect(response.status()).toBe(apiPayload.statusCodes.get);
    const resdata = await response.json();
    expect(resdata.id).toBe(objectId);
    expect(resdata.data.year).toBe(apiPayload.createData.data.year);

});

test('Update the object via API', async ({ request, apiBaseUrl }) => {
    const response = await request.put(`${apiBaseUrl}/objects/${objectId}`, {
        data: apiPayload.updateData
    },
        {
            headers: apiPayload.headers
        });
    expect(response.status()).toBe(apiPayload.statusCodes.update);
    const resdata = await response.json();
    expect(resdata.data.price).toBe(apiPayload.updateData.data.price);
    expect(resdata.data.color).toBe(apiPayload.updateData.data.color);
});

test('Partial update the object via API', async ({ request, apiBaseUrl }) => {
    const response = await request.patch(`${apiBaseUrl}/objects/${objectId}`, {
        data: apiPayload.partialUpdateData
    },
        {
            headers: apiPayload.headers
        });
    expect(response.status()).toBe(apiPayload.statusCodes.partialUpdate);
    const resdata = await response.json();
    expect(resdata.name).toBe(apiPayload.partialUpdateData.name);

});

test('Delete the object via API', async ({ request, apiBaseUrl }) => {
    const response = await request.delete(`${apiBaseUrl}/objects/${objectId}`);
    expect(response.status()).toBe(apiPayload.statusCodes.delete);

});