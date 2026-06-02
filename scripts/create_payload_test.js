(async ()=>{
  try{
    const base = 'https://hire-ai-webdev-w4.onrender.com/api'
    const email = `payloadtest_${Date.now()}@example.com`
    const password = 'password123'
    const regRes = await fetch(`${base}/auth/register`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ email, password, name: 'PayloadTest' }) })
    const reg = await regRes.json().catch(()=>null)
    const token = reg?.access_token || reg?.token
    if (!token) { console.error('No token'); return }
    const headers = { 'Content-Type':'application/json', 'Authorization': `Bearer ${token}` }
    const payload = {
      name: 'Payload Candidate',
      email: 'payload@example.com',
      skills: 'React,Node',
      experience_years: 3,
      education: 'B.Sc',
      projects: 'Test project'
    }
    console.log('PAYLOAD', payload)
    const res = await fetch(`${base}/candidates`, { method: 'POST', headers, body: JSON.stringify(payload) })
    const text = await res.text()
    console.log('STATUS', res.status)
    try{ console.log('BODY', JSON.parse(text)) } catch(e) { console.log('BODY', text) }
  }catch(e){ console.error(e) }
})();
