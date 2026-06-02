(async ()=>{
  try{
    const base = 'https://hire-ai-webdev-w4.onrender.com/api'
    const email = `inspect_${Date.now()}@example.com`
    const password = 'password123'
    const regRes = await fetch(`${base}/auth/register`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ email, password, name: 'Inspect' }) })
    const reg = await regRes.json().catch(()=>null)
    const token = reg?.access_token || reg?.token
    if (!token) { console.error('No token'); return }
    const headers = { 'Content-Type':'application/json', 'Authorization': `Bearer ${token}` }
    const res = await fetch(`${base}/candidates`, { headers })
    const data = await res.json()
    console.log('STATUS', res.status)
    console.dir(data, { depth: 6 })
  }catch(e){ console.error(e) }
})();
