const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./anime.db', (err) => {
    if (err) {
        console.error('Erro ao conectar ao banco:', err.message);
    } else {
        console.log('Conectado ao SQLite com sucesso!');
    }
});

// Criar tabela se não existir
db.run(`
    CREATE TABLE IF NOT EXISTS animes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        genero TEXT,
        ano INTEGER,
        nota REAL
    )
`);

module.exports = db;
