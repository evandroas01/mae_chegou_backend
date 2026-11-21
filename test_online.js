const https = require('https');

function request(url, options = {}, body = null) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    });
    req.on('error', reject);
    req.setTimeout(25000, () => {
      req.destroy();
      reject(new Error('Timeout de 25s atingido'));
    });
    if (body) req.write(body);
    req.end();
  });
}

async function testBackend() {
  console.log('--- 1. Testando /health no Render ---');
  try {
    const h = await request('https://mae-chegou-backend.onrender.com/health', { method: 'GET' });
    console.log('HEALTH STATUS:', h.status);
    console.log('HEALTH BODY:', h.body);
  } catch (err) {
    console.log('HEALTH ERRO:', err.message);
  }

  console.log('\n--- 2. Testando Login de Teste (/api/auth/login) ---');
  try {
    const payload = JSON.stringify({ email: 'motorista@maechegou.com', password: 'motorista123' });
    const l = await request('https://mae-chegou-backend.onrender.com/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    }, payload);
    console.log('LOGIN STATUS:', l.status);
    console.log('LOGIN BODY:', l.body);
  } catch (err) {
    console.log('LOGIN ERRO:', err.message);
  }
}

testBackend();
