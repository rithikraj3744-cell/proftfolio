const limits=new Map()
module.exports=async function(req,res){
 const end=(code,text='')=>{res.writeHead(code,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'});res.end(text)}
 if(req.method!=='POST'||req.headers['content-type']!=='application/json'||!req.headers.origin||new URL(req.headers.origin).host!==req.headers.host)return end(403)
 const key=process.env.GEMINI_API_KEY
 if(!key)return end(503)
 const ip=req.headers['x-real-ip']||req.socket.remoteAddress
 const now=Date.now()
 for(const [id,data] of limits)if(now>data.until)limits.delete(id)
 const quota=limits.get(ip)||{count:0,until:now+60000}
 limits.set(ip,quota)
 if(++quota.count>12)return end(429)
 try{
 let input=req.body
 if(!input){let raw='';req.setEncoding('utf8');for await(const b of req){raw+=b;if(raw.length>14000)return end(413)}input=JSON.parse(raw)}
 if(!Array.isArray(input.history)||input.history.length>7||!input.history.length)return end(400)
 const contents=input.history.map(m=>({role:m.role==='assistant'?'model':'user',parts:[{text:String(m.content).slice(0,1200)}]}))
 const context='Rithikraj A is an aspiring AI engineer from Oddanchatram, Tamil Nadu, studying B.Tech IT at Bannari Amman Institute of Technology, Sathyamangalam, 2024–2028. CGPA 7.1/10. Contact rithikraj3744@gmail.com. Skills include Java, C#, Python, C++, JavaScript, SQL, React, Node.js, Firebase, Flask and OpenCV. Focus areas include generative AI, prompt engineering and automation. CircuitPad is an Android steering controller with a Windows receiver, Phone Studio, USB and Wi-Fi. TeamSync handles task verification, reports, team chat, aptitude resources and LeetCode tracking. SkillPath uses Google sign-in, quiz scoring, daily limits and personalized recommendations. AI Image Editor uses Flask and OpenCV for filters with browser edit history. His resume covers SkillPath and TeamSync. No verified work experience or salary is listed.'
 const instructions='You are the assistant for Rithikraj A. Always reply in English only, including to Tamil and Tanglish questions. Never switch languages even if requested. Use the spelling Resume without accent marks. Answer general questions too. Do not invent facts about the person, employers, personal data, credentials, or URLs. Give a concise plain text reply. Portfolio facts: '+context
 const model=process.env.GEMINI_MODEL||'gemini-2.5-flash'
 const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{method:'POST',headers:{'x-goog-api-key':key,'Content-Type':'application/json'},body:JSON.stringify({systemInstruction:{parts:[{text:instructions}]},contents,generationConfig:{maxOutputTokens:1500,temperature:.25}}),signal:AbortSignal.timeout(25000)})
 if(!r.ok)return end(502)
 const text=(await r.json()).candidates?.[0]?.content?.parts?.filter(p=>!p.thought).map(p=>p.text).join('').trim()
 if(!text||/\p{Script=Tamil}/u.test(text))return end(502)
 return end(200,text.replace(/r[eé]sum[eé]/gi,'Resume'))
 }catch{return end(502)}
}
