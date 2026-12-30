import { APIRequestContext } from "@playwright/test";
import Ajv from 'ajv';
export class ApiHelper {

  private readonly request: APIRequestContext;
  private readonly baseUrl: string;
  private ajv = new Ajv();

  constructor(request: APIRequestContext, baseUrl: string) {
    this.request = request;
    this.baseUrl = baseUrl;
  }

  //Get Method
  async get(endPoint: string, headers?: Record<string, string>) {
    let response = await this.request.get(`${this.baseUrl}${endPoint}`, { headers: headers });
    return {
      status: response.status(),
      body: await response.json()
    }
  }

  // Post Method
  async post(endPoint: string, data: object, headers?: Record<string, string>) {
    let response = await this.request.post(`${this.baseUrl}${endPoint}`, { data: data, headers: headers });

    return {
      status: response.status(),
      body: await response.json()
    }
  }

  //PUT Method
  async put(endPoint: string, data: object, headers?: Record<string, string>) {
    let response = await this.request.put(`${this.baseUrl}${endPoint}`, { headers: headers, data: data });

    return {
      status: response.status(),
      body: await response.json()
    }
  }

  //Delete Method
  async delete(endPoint: string, headers?: Record<string, string>) {
    let response = await this.request.delete(`${this.baseUrl}${endPoint}`, { headers: headers });

    return {
      status: response.status(),
      body: response.status() === 204 ? null : await response.json()
    }
  }

  //Schema validation
  async validateSchema(responseBody: object, schema: object) {

        const validate = this.ajv.compile(schema);

        const isValid = validate(responseBody);

        if (!isValid) {
            console.log('Schema Errors:', validate.errors);
        }

        return isValid;
    }

}
