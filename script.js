// Ano automático no rodapé
const ano = document.getElementById("ano");
if (ano) ano.textContent = new Date().getFullYear();

// Menu mobile
const toggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");
if (toggle && menu) {
  const fecharMenu = () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
  };
  toggle.addEventListener("click", () => {
    const aberto = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(aberto));
    toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", fecharMenu));
}

// Formulário de contato: sem servidor, monta a mensagem e abre o WhatsApp do visitante.
const WHATSAPP = "5511995101704";
const form = document.getElementById("contact-form");
if (form) {
  const status = form.querySelector(".form-status");

  const validar = () => {
    let valido = true;
    form.querySelectorAll("[required]").forEach((campo) => {
      const vazio = !campo.value.trim();
      const emailInvalido = campo.type === "email" && campo.value && !/^\S+@\S+\.\S+$/.test(campo.value);
      campo.classList.toggle("invalid", vazio || emailInvalido);
      if (vazio || emailInvalido) valido = false;
    });
    return valido;
  };

  const montarMensagem = () => {
    const d = new FormData(form);
    return [
      "Olá! Vim pelo site da Savioli.",
      "",
      `Nome: ${d.get("nome") || "-"}`,
      `Empresa: ${d.get("empresa") || "-"}`,
      `E-mail: ${d.get("email") || "-"}`,
      `Telefone: ${d.get("telefone") || "-"}`,
      `Serviço de interesse: ${d.get("servico") || "-"}`,
      "",
      "Mensagem:",
      d.get("mensagem") || "-",
    ].join("\n");
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validar()) {
      status.className = "form-status err";
      status.textContent = "Preencha os campos obrigatórios com dados válidos.";
      return;
    }
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(montarMensagem())}`, "_blank", "noopener");
    status.className = "form-status ok";
    status.textContent = "Abrimos o WhatsApp com a sua mensagem pronta. É só enviar.";
  });
}
