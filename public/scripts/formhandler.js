// public/scripts/formhandler.js
const axios = window.axios;

window.initForms = function() {
  const forms = document.querySelectorAll("[data-form]");

  forms.forEach((form) => {
    const input = form.querySelector('input[type="number"]');
    const checkbox = form.querySelector('input[type="checkbox"]');
    const button = form.querySelector('button[type="submit"]');
    const message = form.querySelector(".msg");
    const loader = form.querySelector(".loader");

    let numberValue = "";

    if (!input || !checkbox || !button) return;

    const params = new URLSearchParams(window.location.search);
    const TSource = params.get("T-source");

    const validate = () => {
      const validNumber = numberValue.length === 9;
      const validCheckbox = checkbox.checked;

      button.disabled = !(validNumber && validCheckbox);
      button.style.opacity = validNumber && validCheckbox ? "1" : "0.5";
    };

    input.addEventListener("input", (e) => {
      const filtered = e.target.value.replace(/\D/g, "").substring(0, 9);
      input.value = filtered;
      numberValue = filtered;
      validate();
    });

    input.addEventListener("paste", (e) => {
      e.preventDefault();
      const paste = e.clipboardData?.getData("text") || "";
      const filtered = paste.replace(/\D/g, "").substring(0, 9);
      input.value = filtered;
      numberValue = filtered;
      validate();
    });

    checkbox.addEventListener("change", validate);

    const showMessage = (msg) => {
      if (!message) return;
      message.innerText = msg;
      setTimeout(() => (message.innerText = ""), 3000);
    };

    const getPublicIP = async () => {
      try {
        const res = await fetch("https://api.ipify.org?format=json");
        const data = await res.json();
        return data.ip;
      } catch {
        return "127.0.0.1";
      }
    };

    const callMeNumber = async (number, ip) => {
      const productId = localStorage.getItem("productId");
      const subProductId = localStorage.getItem("subProductId");

      return axios.post(
       // "http://localhost:4003/call-me",
         "https://crm.develz.com:4004/call-me",
        {
          number,
          productId,
          subProductId,
          ipPublic: ip,
        },
        {
          headers: {
            "X-URL-Complete": window.location.href,
          },
        }
      );
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      if (numberValue.length !== 9) {
        showMessage("Número inválido.");
        return;
      }

      loader?.style && (loader.style.display = "inline-block");
      button.disabled = true;

      try {
        const ip = await getPublicIP();
        await callMeNumber(numberValue, ip);

        input.value = "";
        numberValue = "";
        validate();

        document.getElementById("successPopup")?.classList.remove("hidden");

        if (TSource === "15claroperu") {
          window.location.replace("/gracias" + window.location.search);
        }
      } catch {
        showMessage("Error al enviar el número. Intenta de nuevo.");
      }

      loader?.style && (loader.style.display = "none");
    });

    validate();
  });
};