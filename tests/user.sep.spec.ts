import { expect, test } from '../src/api/ApiFixture';
import { ApiHelper } from '../src/api/ApiHelper';
import { userSchema } from '../src/api/ApiSchema';

const token = process.env.Auth_Token;
let userId: number;
/*
if (!token) {
    throw new Error('Auth_Token is missing. Set TEST_ENV=qa or TEST_ENV=stage.');
}
*/
const header = { Authorization: `Bearer ${token}` };

test('Get Request', async ({ apiHelper }) => {
    const response = await apiHelper.get('/public/v2/users');

    console.log(response.body);
    expect(response.status).toBe(200);

});

test('Post Request', async ({ apiHelper }) => {

    let userData = {
        "name": "Mrunal QA Engineer",
        "email": `mrunal_QAEngineer${Date.now()}@mueller.example`,
        "gender": "male",
        "status": "Active"
    }

    const SchemaResponse=await apiHelper.validateSchema(userData, userSchema);
    expect(SchemaResponse).toBeTruthy();

    const response = await apiHelper.post('/public/v2/users', userData, header);
    expect(response.status).toBe(201);
    let nameValue = await response.body.name;
    console.log(nameValue);
    expect(nameValue).toBe(userData.name);
    userId = await response.body.id;
    console.log(userId);

    const responseGetRequest = await apiHelper.get(`/public/v2/users/${userId}`, header);
    let Validatebody = responseGetRequest.body;

    let isSchemaValid =await apiHelper.validateSchema(Validatebody, userSchema);
    expect(isSchemaValid).toBeTruthy();

})


test('Put Request', async ({ apiHelper }) => {

    let userData = {
        "name": "Mrunal QA Engineer",
        "email": `mrunal_QAEngineer${Date.now()}@mueller.example`,
        "gender": "male",
        "status": "active"
    }

    const postResponse = await apiHelper.post('/public/v2/users', userData, header);
    expect(postResponse.status).toBe(201);
    userId = await postResponse.body.id;
    console.log(userId);

    let updateUserData = {
        "name": "Mrunal QA Engineer123",
        "status": "Inactive"
    }
    console.log(userId);
    const putResponse = await apiHelper.put(`/public/v2/users/${userId}`, updateUserData, header);
    expect(putResponse.status).toBe(200);
    console.log(await putResponse.body);

    const getResponse = await apiHelper.get(`/public/v2/users/`, header);
    expect(getResponse.status).toBe(200);
});

test('Delete User', async({apiHelper})=> {
    
    let userData = {
        "name": "Mrunal QA Engineer",
        "email": `mrunal_QAEngineer${Date.now()}@mueller.example`,
        "gender": "male",
        "status": "active"
    }

    const postResponse = await apiHelper.post('/public/v2/users', userData, header);
    expect(postResponse.status).toBe(201);
    const userId = postResponse.body.id;
    console.log(userId);

    const deleteResponse = await apiHelper.delete(`/public/v2/users/${userId}`, header);
    console.log(deleteResponse.status);
    expect(deleteResponse.status).toBe(204);
    
})