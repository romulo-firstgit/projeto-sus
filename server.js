const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 6200;

// Função auxiliar para renderizar HTML estático simulando injeção de dados simples
const renderView = (res, viewName, data = null) => {
    let filePath = path.join(__dirname, 'views', `${viewName}.html`);
    fs.readFile(filePath, 'utf8', (err, html) => {
        if (err) return res.status(500).send('Erro no servidor');

        if (data) {
            // Transforma o JSON em elementos HTML simples para exibição
            const listaHtml = data.map(item => `
                <div style="border: 1px solid #ccc; padding: 10px; margin: 10px; border-radius: 5px;">
                    ${item.nome ? `<h3>${item.nome}</h3><p>Vagas: ${item.vagas}</p><p>${item.detalhes}</p>` : ''}
                    ${item.item ? `<h3>${item.item}</h3><p>${item.desc}</p><img src="${item.foto}" alt="${item.item}">` : ''}
                    ${item.unidade ? `<h3>${item.unidade}</h3><p><strong>Pontos Fortes:</strong> ${item.positivo}</p><p><strong>Gargalos:</strong> ${item.negativo}</p>` : ''}
                </div>
            `).join('');
            html = html.replace('{{conteudo}}', listaHtml);
        }
        res.send(html);
    });
};

// ROTAS CORRIGIDAS (Adicionado 'req' antes de 'res')
app.get('/', (req, res) => renderView(res, 'index'));

app.get('/quemsou', (req, res) => renderView(res, 'quemsou'));

app.get('/ofertas', (req, res) => {
    const ofertas = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'ofertas.json')));
    renderView(res, 'ofertas', ofertas);
});

app.get('/novos', (req, res) => {
    const novos = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'novos.json')));
    renderView(res, 'novos', novos);
});

app.get('/seminovos', (req, res) => {
    const seminovos = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'seminovos.json')));
    renderView(res, 'seminovos', seminovos);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando com sucesso na porta ${PORT}`);
});