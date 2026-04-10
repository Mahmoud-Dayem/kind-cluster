import express from 'express'

import os from 'os'

const app = express();
const PORT = 3000
app.get('/',(req,res)=>{

    const message = `Hello World Iam pod ${os.hostname()} :v 1.2.0`
    res.send(message)
})

app.listen(PORT,()=>{
    console.log(`web server running on port ${PORT}` );
    console.log(os.hostname());
})

