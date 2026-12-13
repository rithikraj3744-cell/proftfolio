const fs=require('node:fs')
fs.writeFileSync('public/config.js','window.geminiEnabled='+Boolean(process.env.GEMINI_API_KEY)+';')
