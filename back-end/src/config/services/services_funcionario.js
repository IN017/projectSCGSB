const Funcionario = require("../models/models_funcionario");
const { hashSenha, compararSenha } = require("../helpers_bcrypt/encrypt");
const Categoria = require("../models/models_categoria")
const jwt = require("jsonwebtoken");

// Carrega a chave secreta do arquivo .env
const SECRET = process.env.JWT_SECRET || "chave_secreta_segura"; // use variável de ambiente

class FuncionarioService {
  // Criar Funcionário
  static async criarFuncionario(dados) {
    try {
      const { nome, sobrenome, cargo, email, senha, salario, categoriaId} = dados;

      if (!nome || !sobrenome || !cargo || !email || !senha || !salario || !categoriaId) {
        throw new Error("Todos os campos obrigatórios devem ser preenchidos!");
      }

      const categoria = await Categoria.findByPk(categoriaId);
      if(!categoria) throw new Error("Categoria não encontrada.");

      const existente = await Funcionario.findOne({ where: { email } });
      if (existente) throw new Error("Já existe um funcionário com este e-mail.");

      // Criptografa a senha antes de salvar
      dados.senha = await hashSenha(senha);

      const novoFuncionario = await Funcionario.create(dados);

      return {
        mensagem: "Funcionário criado com sucesso!",
        funcionario: {
          id: novoFuncionario.id,
          nome: novoFuncionario.nome,
          sobrenome: novoFuncionario.sobrenome,
          cargo: novoFuncionario.cargo,
          email: novoFuncionario.email,
          salario: novoFuncionario.salario,
          CategoriaId: novoFuncionario.categoriaId,
        },
      };
    } catch (error) {
      throw new Error(`Erro ao criar funcionário: ${error.message}`);
    }
  }

  // Login com geração de JWT
  static async login(email, senhaDigitada) {
    try {
      const funcionario = await Funcionario.findOne({ where: { email } });
      if (!funcionario) throw new Error("Funcionário não encontrado");

      const senhaValida = await compararSenha(senhaDigitada, funcionario.senha);
      if (!senhaValida) throw new Error("Senha incorreta");

      // Gera o token JWT
      const token = jwt.sign(
        {
          id: funcionario.id,
          nome: funcionario.nome,
          email: funcionario.email,
          cargo: funcionario.cargo,
        },
        SECRET,
        { expiresIn: "8h" } // tempo de expiração
      );

      return {
        mensagem: "Login realizado com sucesso!",
        token,
        funcionario: {
          id: funcionario.id,
          nome: funcionario.nome,
          cargo: funcionario.cargo,
          email: funcionario.email,
        },
      };
    } catch (error) {
      throw new Error(`Erro no login: ${error.message}`);
    }
  }

  // Listar todos
  static async listarFuncionarios() {
    try {
      return await Funcionario.findAll({
        attributes: ["id", "nome", "sobrenome", "cargo", "email", "salario", "categoriaId"],
        include: {
          model: Categoria,
          as: "categoria",
          attributes: ["id", "nome"],
        },
      });
    } catch (error) {
      throw new Error(`Erro ao listar funcionários: ${error.message}`);
    }
  }



  

  static async listarPorCategoria(categoriaId) {
    return await Funcionario.findAll({
      where: { categoriaId },
      attributes: [
        "id",
        "nome",
        "sobrenome",
        "email",
        "cargo"
      ],
      include: [
        {
          model: Categoria,
          as: "categoria",
          attributes: []
        }
      ]
    });
  }





  // Buscar por ID
  static async buscarPorId(id) {
    try {
      const funcionario = await Funcionario.findByPk(id, {
        include:{
          model: Categoria, as:"categoria",
        attributes: ["id", "nome"]},
      });

      
      if (!funcionario) throw new Error("Funcionário não encontrado!");
      return funcionario;
    } catch (error) {
      throw new Error(`Erro ao buscar funcionário: ${error.message}`);
    }
  }

  // Atualizar
  static async atualizarFuncionario(id, dados) {
    try {
      const funcionario = await Funcionario.findByPk(id);
      if (!funcionario) throw new Error("Funcionário não encontrado!");

      if (dados.senha) {
        dados.senha = await hashSenha(dados.senha);
      }

      await funcionario.update(dados);
      return { mensagem: "Funcionário atualizado com sucesso!" ,
          funcionario: await Funcionario.findByPk(id,{
            include:{model: Categoria, as:"categoria", attributes:["id", "nome"]}
          })
    };
    } catch (error) {
      throw new Error(`Erro ao atualizar funcionário: ${error.message}`);
    }
  }

  // Deletar
  static async deletarFuncionario(id) {
    try {
      const funcionario = await Funcionario.findByPk(id);
      if (!funcionario) throw new Error("Funcionário não encontrado!");

      await funcionario.destroy();
      return { mensagem: "Funcionário deletado com sucesso!" };
    } catch (error) {
      throw new Error(`Erro ao deletar funcionário: ${error.message}`);
    }
  }

  
    // Retorna a quantidade total de Funcionarios
   
  static async contarFuncionarios() {
    try {
      const total = await Funcionario.count();
      return total;
    } catch (error) {
      console.error("Erro ao contar Funcionario:", error.message);
      throw new Error("Erro ao contar Funcionario.");
    }
  }
}

module.exports = FuncionarioService;