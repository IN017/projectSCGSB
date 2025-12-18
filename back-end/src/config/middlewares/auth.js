const { verificarToken } = require("../helpers_bcrypt/jwt");

function autenticar(role = null) {
  return (req, res, next) => {
    const authHeader = req.headers["authorization"];
    
    if (!authHeader || !authHeader.startsWith("Bearer "))
      return res.status(401).json({ erro: "Token não fornecido ou inválido" });

    const token = authHeader.split(" ")[1];

    try {
      const payload = verificarToken(token);
      req.usuario = payload;
      // console.log(req.usuario)

      // Verifica role se fornecido
      if (role && payload.role !== role) {
        return res.status(403).json({ erro: "Acesso negado" });
      }

      next();
    } catch (err) {
      res.status(401).json({ erro: err.message });
    }
  };
}

module.exports = autenticar;