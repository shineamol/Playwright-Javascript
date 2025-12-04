const { test, request, expect } = require('@playwright/test');
const { APIRequestContext } = require('@playwright/test');

const baseUrl = 'https://api.restful-api.dev';
let objectId;
test.beforeAll('Create/add object via API', async ({ request }) => {
    const response = await request.post(`${baseUrl}/objects`, {
        data:
        {
            "name": "Apple MacBook Pro 16",
            "data": {
                "year": 2019,
                "price": 1849.99,
                "CPU model": "Intel Core i9",
                "Hard disk size": "1 TB"
            }
        }

    }, {
        Headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        }
    });
    expect(response.status()).toBe(200);
    const responseData = await response.json();
    expect(responseData.name).toBe("Apple MacBook Pro 16");
    expect(responseData.data.price).toBe(1849.99);
    objectId = responseData.id;
});

test('Get the single object via API', async ({ request }) => {
    const response = await request.get(`${baseUrl}/objects/${objectId}`);
    expect(response.status()).toBe(200);
    const resdata = await response.json();
    expect(resdata.id).toBe(objectId);
    expect(resdata.data.year).toBe(2019);

});

test('Update the object via API', async ({ request }) => {
    const response = await request.put(`${baseUrl}/objects/${objectId}`, {
        data: {
            "name": "Apple MacBook Pro 16",
            "data": {
                "year": 2019,
                "price": 2049.99,
                "CPU model": "Intel Core i9",
                "Hard disk size": "1 TB",
                "color": "silver"
            }
        },
        Headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        }

    });
    expect(response.status()).toBe(200);
    const resdata = await response.json();
    expect(resdata.data.price).toBe(2049.99);
    expect(resdata.data.color).toBe("silver");
});

test('Partial update the object via API', async ({ request }) => {
    const response = await request.patch(`${baseUrl}/objects/${objectId}`, {
        data: {
            "name": "Apple MacBook Pro 17"
        },
        Headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        }
    });
    expect(response.status()).toBe(200);
    const resdata = await response.json();
    expect(resdata.name).toBe("Apple MacBook Pro 17");

});

test('Delete the object via API', async ({ request }) => {
    const response = await request.delete(`${baseUrl}/objects/${objectId}`);
    expect(response.status()).toBe(200);

});