(async ()=>{
  try{
    // Try register then login with a valid password
    const email = `apitest+${Date.now()}@example.com`
    const password = 'password123'

    const reg = await fetch('https://hire-ai-webdev-w4.onrender.com/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name: 'APITest' })
    });
    const regText = await reg.text();
    console.log('REGISTER STATUS', reg.status);
    try{ console.log('REGISTER BODY', JSON.parse(regText)); } catch(e){ console.log('REGISTER BODY', regText); }

    const res = await fetch('https://hire-ai-webdev-w4.onrender.com/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const text = await res.text();
    console.log('STATUS', res.status);
    console.log('HEADERS', Object.fromEntries(res.headers.entries()));
    try{ console.log('BODY', JSON.parse(text)); } catch(e){ console.log('BODY', text); }
  }catch(e){ console.error('ERR', e.message); }
})();
