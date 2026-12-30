import { test as baseTest, expect } from '@playwright/test';
import { ApiHelper } from './ApiHelper';

type ApiFixtures = {
    apiHelper: ApiHelper;
};

export const test = baseTest.extend<ApiFixtures>({
    apiHelper: async ({ request }, use) => {
        const baseUrl = process.env.API_BASE_URL ?? 'https://gorest.co.in/';
        const apiHelper = new ApiHelper(request, baseUrl);

        await use(apiHelper);
    }
});

export { expect };
