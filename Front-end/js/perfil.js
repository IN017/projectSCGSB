document.addEventListener("DOMContentLoaded", () => {
    const API_URL = "http://localhost:3000/api/private/cliente";
    const token = localStorage.getItem("token");
    const cliente = JSON.parse(localStorage.getItem("cliente"));
    const clienteId = cliente.id;

    // Campos da página
    const campoNome = document.getElementById("campoNome");
    const campoSobrenome = document.getElementById("campoSobrenome");
    const campoEmail = document.getElementById("campoEmail");
    const campoTelefone = document.getElementById("campoTelefone");
    const fotoPerfil = document.getElementById("fotoPerfil");

    
    const foto = localStorage.getItem(`fotoPerfil_cliente_${clienteId}`);
    if (foto) {
        fotoPerfil.src = foto;
    }

    const btnAtualizar = document.getElementById("btnAtualizar");
    const inputFoto = document.getElementById("inputFoto");
    const toast = document.getElementById("toast");

    let clienteAtual = null;

    // Toast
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

    async function carregarPerfil() {
        if (!token || !clienteId) {
            window.location.href = "login.html";
            return;
        }

        try {
            const res = await fetch(`${API_URL}/${clienteId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.status === 204) {
                showToast("Nenhum dado do cliente encontrado.", "error");
                return;
            }

            if (!res.ok) throw new Error("Erro ao carregar perfil");

            clienteAtual = await res.json();

            campoNome.textContent = clienteAtual.nome ?? "";
            campoNome.className = "text-red-600";

            campoSobrenome.textContent = clienteAtual.sobrenome ?? "";
            campoSobrenome.className = "text-red-600";

            campoEmail.textContent = clienteAtual.email ?? "";
            campoEmail.className = "text-red-600";

            campoTelefone.textContent =
                clienteAtual.telefone ??
                clienteAtual.telefones?.[0]?.numero ??
                "";
            campoTelefone.className = "text-red-600";

            if (clienteAtual.fotoUrl) {
                fotoPerfil.src = clienteAtual.fotoUrl;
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
                `fotoPerfil_cliente_${clienteId}`,
                event.target.result
            );
            showToast("Foto adicionada com sucesso.", "success");
        };
        reader.readAsDataURL(file);
    });

    btnAtualizar.addEventListener("click", async () => {
        if (!clienteAtual)
            return showToast("Nenhum cliente carregado.", "error");

        const payload = {
            nome: campoNome.textContent.trim(),
            sobrenome: campoSobrenome.textContent.trim(),
            email: campoEmail.textContent.trim(),
            telefone: campoTelefone.textContent.trim()
        };

        try {
            const res = await fetch(`${API_URL}/${clienteId}`, {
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