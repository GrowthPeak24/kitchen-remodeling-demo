import {defineConfig} from '@playwright/test';
const port=process.env.TEST_PORT || '5173';
export default defineConfig({testDir:'./tests',fullyParallel:true,use:{baseURL:`http://127.0.0.1:${port}`,headless:true,channel:'msedge'},webServer:{command:`npm run dev -- --port ${port}`,url:`http://127.0.0.1:${port}`,reuseExistingServer:true},reporter:'list'});
