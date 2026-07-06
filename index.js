const express = require("express")
const app = express()
const port = 3000
app.use(express.json()) 
const fs = require('fs') 

const lerTimes = () => {
    const dados = fs.readFileSync('times.json', 'utf-8')
    return JSON.parse(dados)
}

const salvarTimes = (dados) => {
    fs.writeFileSync('times.json', JSON.stringify(dados, null, 2))
}

app.get("/times/regiao/:regiao", (req, res) => {
    const database = lerTimes()
    const regiaoBusca = req.params.regiao.toLowerCase()

    const timesFiltrados = database.filter(t => t.regiao.toLowerCase() === regiaoBusca)

    if (timesFiltrados.length === 0) {
        return res.status(404).json({ "mensagem": "Não existem times dessa região." })
    }

    return res.status(200).json(timesFiltrados)
})

app.post("/times", (req, res) => {
    const database = lerTimes()
    const novoTime = req.body

    database.push(novoTime)
    salvarTimes(database)

    return res.status(201).json({ "mensagem": "Time cadastrado com sucesso!" })
})

app.get("/times/:nome", (req, res) => {
    const database = lerTimes()
    const nomeBusca = req.params.nome.toLowerCase()
    
    const time = database.find(t => t.nome.toLowerCase() === nomeBusca)

    if (!time) {
        return res.status(404).json({ "mensagem": "Time não encontrado" })
    }

    return res.status(200).json(time)
})

// 1) GET /times
app.get("/times", (req, res) => {
    const database = lerTimes()
    return res.status(200).json(database)
})

app.listen(port, () => {
    console.log("API rodando na porta " + port)
})