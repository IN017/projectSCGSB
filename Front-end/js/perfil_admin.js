  
  document.addEventListener("DOMContentLoaded", () => {
    const API_URL = "http://localhost:3000/api/private/admin";
    const admin = JSON.parse(localStorage.getItem("admin"));
    const adminId = admin.id;
    console.log(adminId);

    // Campos da página
    const campoNome = document.getElementById("campoNome");
    const campoSobrenome = document.getElementById("campoSobrenome");
    const campoEmail = document.getElementById("campoEmail");
    const fotoPerfil = document.getElementById("fotoPerfil");

    
    const foto = localStorage.getItem(`fotoPerfil_admin_${adminId}`);
    if (foto) {
        fotoPerfil.src = foto;
    }

    const btnAtualizar = document.getElementById("btnAtualizar");
    const inputFoto = document.getElementById("inputFoto");
    const toast = document.getElementById("toast");

    // Função para mostrar mensagens (toast)
    function showToast(message, type = "success") {
        toast.textContent = message;
        toast.className = `fixed bottom-4 right-4 px-4 py-2 rounded shadow-lg transition text-white ${
            type === "success" ? "bg-green-600" : "bg-red-600"
        }`;
        toast.classList.remove("hidden");

        setTimeout(() => {
            toast.classList.add("hidden");
        }, 4000);
    }

    // Logout
    const logoutSidebar = document.getElementById("logoutSidebar");
    logoutSidebar.addEventListener("click", () => {
        localStorage.clear();
        showToast("Sessão encerrada com sucesso.", "success");
        setTimeout(() => (window.location.href = "login.html"), 1500);
    });

    // Autenticação
    const token = localStorage.getItem("token");
    const adminData = JSON.parse(localStorage.getItem("admin"));

    if (!token || !adminData) {
        window.location.href = "login.html";
        return;
    }

    const userMenuBtn = document.getElementById("userMenuBtn");
    const userDropdown = document.getElementById("userDropdown");

    userMenuBtn.addEventListener("click", (e) => {
        userDropdown.classList.toggle("hidden");
        e.stopPropagation();
    });

    window.addEventListener("click", (e) => {
        if (!userMenuBtn.contains(e.target) && !userDropdown.contains(e.target)) {
            userDropdown.classList.add("hidden");
        }
    });

    let adminAtual = null;

    async function carregarPerfil() {
        if (!token || !adminId) {
            window.location.href = "login.html";
            return;
        }

        try {
            const res = await fetch(`${API_URL}/${adminId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.status === 204) {
                showToast("Nenhum dado do admin encontrado.", "error");
                return;
            }

            if (!res.ok) throw new Error("Erro ao carregar perfil");

            adminAtual = await res.json();
            console.log(adminAtual);

            document.getElementById("adminName").textContent =
                `${adminAtual.nome} ${adminAtual.sobrenome}`;

            campoNome.textContent = adminAtual.nome ?? "";
            campoNome.className = "text-red-600 ";

            campoSobrenome.textContent = adminAtual.sobrenome ?? "";
            campoSobrenome.className = "text-red-600";

            campoEmail.textContent = adminAtual.email ?? "";
            campoEmail.className = "text-red-600";

            if (adminAtual.fotoUrl) {
                fotoPerfil.src = adminAtual.fotoUrl;
            }
        } catch (err) {
            console.error(err);
            showToast("Erro ao carregar perfil.", "error");
        }
    }

    carregarPerfil();

    
    inputFoto.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            fotoPerfil.src = event.target.result;
            localStorage.setItem(
                `fotoPerfil_admin_${adminId}`,
                event.target.result
            );
            showToast("Foto adicionada com sucesso.", "success");
        };
        reader.readAsDataURL(file);
    });

    btnAtualizar.addEventListener("click", async () => {
        if (!adminAtual)
            return showToast("Nenhum admin carregado.", "error");

        const payload = {
            nome: campoNome.textContent.trim(),
            sobrenome: campoSobrenome.textContent.trim(),
            email: campoEmail.textContent.trim()
        };

        try {
            const res = await fetch(`${API_URL}/${adminId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            if (!res.ok) throw new Error("Erro ao atualizar");

            showToast("Perfil atualizado com sucesso!");
            carregarPerfil();
        } catch (err) {
            console.error(err);
            showToast("Erro ao atualizar o perfil.", "error");
        }
    });
});