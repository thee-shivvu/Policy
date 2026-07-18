require('dotenv').config()
const app = require('./src/app')
const cors = require('cors')
const connectionDB = require('./src/config/db')


const PORT = process.env.PORT || 5001

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

connectionDB()

app.listen(PORT,()=>{
    console.log(`Server is connected on http://localhost:${PORT}`)
})