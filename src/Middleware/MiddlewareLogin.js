function requireLogin(req, res, next) {
  if (req.session && req.session.usuario) {
    next(); // Usuário autenticado, pode acessar
  } else {
    res.redirect('/login'); // Não autenticado, vai para login
  }
}

module.exports = requireLogin;