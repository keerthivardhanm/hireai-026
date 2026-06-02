(async ()=>{
  try{
    const base = 'https://hire-ai-webdev-w4.onrender.com/api'
    const email = `apitest_cand_${Date.now()}@example.com`
    const password = 'password123'
    // register
    let res = await fetch(`${base}/auth/register`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ email, password, name: 'CandTest' }) })
    const reg = await res.json().catch(()=>null)
    console.log('REG', res.status, reg)
    // login (if login fails, use register token)
    res = await fetch(`${base}/auth/login`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ email, password }) })
    const login = await res.json().catch(()=>null)
    console.log('LOGIN', res.status, login)
    let token = login?.access_token || login?.token
    if (!token) {
      token = reg?.access_token || reg?.token
      console.log('Using register token as fallback')
    }
    if (!token) { console.error('No token, abort'); return }
    const headers = { 'Content-Type':'application/json', 'Authorization': `Bearer ${token}` }
    // create candidate (skills as string, include required fields)
    const candidatePayload = { name: 'Test Candidate', email: 'tc@example.com', skills: 'React,Node', experience_years: 3, education: 'B.S. CS', projects: 'Test project' }
    res = await fetch(`${base}/candidates`, { method: 'POST', headers, body: JSON.stringify(candidatePayload) })
    const created = await res.json()
    console.log('CREATE', res.status, created)
    const cand = created?.data || created
    const id = cand?.id || cand?.candidate_id || cand?._id
    if (!id) { console.error('No candidate id returned'); return }
    // fetch all
    res = await fetch(`${base}/candidates`, { headers })
    const all = await res.json()
    console.log('ALL', res.status, Array.isArray(all) ? all.length : all)
    // update
    res = await fetch(`${base}/candidates/${id}`, { method: 'PATCH', headers, body: JSON.stringify({ status: 'Shortlisted' }) })
    const upd = await res.json()
    console.log('UPDATE', res.status, upd)
    // delete
    res = await fetch(`${base}/candidates/${id}`, { method: 'DELETE', headers })
    const del = await res.json().catch(()=>null)
    console.log('DELETE', res.status, del)
  }catch(e){ console.error('ERR', e) }
})();
