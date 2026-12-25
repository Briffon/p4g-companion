import { defineConfig } from '@playwright/test';
export default defineConfig({ testDir: './tests', use: {baseURL:'http://127.0.0.1:4174'}, webServer: {command:'npm run preview -- --host 0.0.0.0 --port 4174',port:4174,reuseExistingServer:true}, reporter:'list' });

