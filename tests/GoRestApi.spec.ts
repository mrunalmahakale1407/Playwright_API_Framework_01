import { test, expect } from '@playwright/test';

let Auth_Token = {Authorization : 'Bearer gorest_7fcWVwE1tHpJelLZQb3NYHW1SkZE4edCb2m5udvlL3L2H7cwE'};

test('test user req', async({request}) => {
   let response = await request.get('https://gorest.co.in/public/v2/users', {headers : Auth_Token});

   //console.log("The response of request is : ", response);
    
   let jsonBody = await response.json();
   console.log(jsonBody);

   let jsonStatus = await response.status();
   console.log("API status of request: ", jsonStatus);

});

test('Post user req', async({request}) => {
   
    // JS Object
   let userData = {
        "name": "Mrunal QA Engineer",
        "email": "mrunal_QaAEngineer@mueller.example",
        "gender": "male",
        "status": "active"
   }

   let userData1 = {
        "name": "Mrunal QA Engineer",
        "email": `mrunal_Automation${Date.now()}@mueller.example`,
        "gender": "male",
        "status": "active"
   }
   
   // Object Serialization
    let response = await request.post('https://gorest.co.in/public/v2/users', 
                   {headers : Auth_Token, data : userData1});

   //console.log("The response of request is : ", response);
    
   let jsonBody = await response.json();
   console.log(jsonBody);

   let jsonStatus = response.status();  
   console.log("API status of request: ", jsonStatus);
   console.log('API status in Text: ', response.statusText());
   console.log(jsonBody.id);

});

test('Delete the request', async({request}) => 
{
     let response = await request.delete('https://gorest.co.in/public/v2/users/8647323', {headers: Auth_Token});
     let jsonStatus=response.status();
     console.log(jsonStatus);

});


test('Get', async ({request})=> {
     let API_Auth = { Authorization :'Bearer gorest_OARuFuji4n90N0YIRqv3ePlyvlZT0lQOatBQ5Z06k933Y4LEX'};

     let response= await request.get('https://gorest.co.in/public/v2/users', {headers: API_Auth });

     console.log(await response.json());
     console.log(response.status());
     expect(response.status()).toBe(200);

})

test('post', async({request})=> {
     let API_Auth = { Authorization :'Bearer gorest_OARuFuji4n90N0YIRqv3ePlyvlZT0lQOatBQ5Z06k933Y4LEX'};
     
     let userData = {
        "name": "Mrunal QA Engineer",
        "email": "mrunallll_QaAEngineer@mueller.example",
        "gender": "male",
        "status": "active"
     }
      
     let response = await request.post('https://gorest.co.in/public/v2/users', {headers: API_Auth, data: userData});
     let values=await response.json();
     console.log(values);

     let status = response.status();
     expect(status).toBe(201);

     let id =values.id;

     let getResponse=await request.get(`https://gorest.co.in/public/v2/users/${id}`, {headers: API_Auth});
     console.log(await getResponse.json());

     

     
})




