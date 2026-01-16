import { createExpressApp } from './infrastructure/http/ExpressApp.js';

console.log('[BOOT] Starting application');

const app = createExpressApp();

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`[BOOT] Server running on http://localhost:${PORT}`);
});
