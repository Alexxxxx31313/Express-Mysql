const express = require('express');
const cors = require('cors');
const db = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

// ROTAS ---------------------------------------------------------------------

// Listar todos os animes
app.get('/animes', (req, res) => {
    db.all('SELECT * FROM animes', [], (err, rows) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json(rows);
    });
});

// Buscar anime por ID
app.get('/animes/:id', (req, res) => {
    db.get('SELECT * FROM animes WHERE id = ?', [req.params.id], (err, row) => {
        if (err) return res.status(500).json({ erro: err.message });
        if (!row) return res.status(404).json({ mensagem: 'Anime não encontrado' });
        res.json(row);
    });
});

// Adicionar anime
app.post('/animes', (req, res) => {
    const { titulo, genero, ano, nota } = req.body;
    db.run(
        'INSERT INTO animes (titulo, genero, ano, nota) VALUES (?, ?, ?, ?)',
        [titulo, genero, ano, nota],
        function(err) {
            if (err) return res.status(500).json({ erro: err.message });
            res.json({ id: this.lastID, ...req.body });
        }
    );
});

// Atualizar anime
app.put('/animes/:id', (req, res) => {
    const { titulo, genero, ano, nota } = req.body;
    db.run(
        'UPDATE animes SET titulo=?, genero=?, ano=?, nota=? WHERE id=?',
        [titulo, genero, ano, nota, req.params.id],
        function(err) {
            if (err) return res.status(500).json({ erro: err.message });
            res.json({ mensagem: 'Anime atualizado com sucesso!' });
        }
    );
});

// Deletar anime
app.delete('/animes/:id', (req, res) => {
    db.run('DELETE FROM animes WHERE id=?', req.params.id, function(err) {
        if (err) return res.status(500).json({ erro: err.message });
        res.json({ mensagem: 'Anime removido com sucesso!' });
    });
});

// ---------------------------------------------------------------------------

app.get('/', (req, res) => {
  res.send('API de Animes funcionando! 😊');
});

    

