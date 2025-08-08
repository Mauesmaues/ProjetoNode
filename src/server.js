require('dotenv').config();
const express = require('express');
const cors = require('cors');
const session = require('express-session');
const routes = require('./routes/UsuarioRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configurar sessões
app.use(session({
    secret: process.env.SESSION_SECRET || 'evolution-secret-key-2025',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // true para HTTPS
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000 // 24 horas
    }
}));

// Servir arquivos estáticos da pasta src/css
app.use('/css', express.static(__dirname + '/css'));
app.use('/js', express.static(__dirname + '/js'));
app.use('/assets', express.static(__dirname + '/assets'));
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

app.use('/', routes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
