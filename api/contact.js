const {randomUUID} = require('node:crypto')
module.exports = async function handler(req,res) {
  res.setHeader('Cache-Control','no-store')
  if(req.method !== 'POST') return res.status(405).end()
  if(req.headers['sec-fetch-site'] === 'cross-site') return res.status(403).end()
  const {name,email,message,website} = req.body || {}
  const valid = (value,max) => typeof value === 'string' && value.trim() && value.length <= max
  if(website || !valid(name,100) || !valid(message,3000) || !valid(email,254) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({saved:false})
  try {
    const {put} = await import('@vercel/blob')
    const time = new Date().toISOString()
    const data = {time,name:name.trim(),email:email.trim(),message:message.trim()}
    await put('messages/'+time.replace(/:/g,'-')+'-'+randomUUID()+'.json',JSON.stringify(data,null,2),
      {access:'private',contentType:'application/json'})
    return res.status(201).json({saved:true})
  } catch {
    return res.status(503).json({saved:false})
  }
}
