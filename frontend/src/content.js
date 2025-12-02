chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "fillForm") {
    chrome.storage.sync.get("formData", (data) => {
      if (data.formData) {
        fillForm(data.formData);
      }
    });
  }
});

function fillForm(formData) {
  const inputs = document.querySelectorAll("input, textarea");
  const nameParts = formData.name.split(" ");
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ");

  inputs.forEach((input) => {
    const name = input.name.toLowerCase();
    const autocomplete = input.autocomplete.toLowerCase();
    const placeholder = (input.placeholder || "").toLowerCase();
    const id = (input.id || "").toLowerCase();

    if (name.includes("full_name") || autocomplete.includes("name") || placeholder.includes("full name") || id.includes("full_name")) {
      input.value = formData.name;
    } else if (name.includes("first_name") || autocomplete.includes("given-name") || placeholder.includes("first name") || id.includes("first_name")) {
      input.value = firstName;
    } else if (name.includes("last_name") || autocomplete.includes("family-name") || placeholder.includes("last name") || id.includes("last_name")) {
      input.value = lastName;
    } else if (name.includes("email") || autocomplete.includes("email")) {
      input.value = formData.email;
    } else if (name.includes("phone") || autocomplete.includes("tel")) {
      input.value = formData.phone;
    } else if (name.includes("address") || autocomplete.includes("address")) {
      input.value = formData.address;
    }
  });
}

document.addEventListener("focusin", (e) => {
  const target = e.target;
  const name = (target.name || "").toLowerCase();
  const autocomplete = (target.autocomplete || "").toLowerCase();
  const placeholder = (target.placeholder || "").toLowerCase();
  const id = (target.id || "").toLowerCase();

  if (name.includes("name") || autocomplete.includes("name") || placeholder.includes("name") || id.includes("name") ||
      name.includes("email") || autocomplete.includes("email") || placeholder.includes("email") || id.includes("email") ||
      name.includes("phone") || autocomplete.includes("tel") || placeholder.includes("phone") || id.includes("phone")) {
    return;
  }

  if (target.tagName === "TEXTAREA" || (target.isContentEditable) || (target.tagName === "INPUT" && !['button', 'checkbox', 'color', 'file', 'hidden', 'image', 'radio', 'range', 'reset', 'search', 'submit', 'week'].includes(target.type))) {
    const existingButton = document.getElementById("fill-with-ai-button");
    if (existingButton) {
      existingButton.remove();
    }

    const button = document.createElement("div");
    button.id = "fill-with-ai-button";
    button.textContent = "Fill with AI";
    document.body.appendChild(button);

    const rect = target.getBoundingClientRect();
    button.style.position = "absolute";
    button.style.left = `${rect.left + window.scrollX}px`;
    button.style.top = `${rect.bottom + window.scrollY + 5}px`;

    button.onclick = () => {
      showPrompt(target);
      button.remove();
    };
  }
});

function showPrompt(target) {
  const container = document.createElement("div");
  container.id = "ai-prompt-container";

  const closeButton = document.createElement("button");
  closeButton.textContent = "X";
  closeButton.style.position = "absolute";
  closeButton.style.top = "5px";
  closeButton.style.right = "5px";
  closeButton.onclick = () => container.remove();
  container.appendChild(closeButton);

  const promptInput = document.createElement("textarea");
  promptInput.placeholder = "Enter your prompt...";
  container.appendChild(promptInput);

  const buttonContainer = document.createElement("div");
  container.appendChild(buttonContainer);

  const generateButton = document.createElement("button");
  generateButton.textContent = "Generate";
  buttonContainer.appendChild(generateButton);

  const acceptButton = document.createElement("button");
  acceptButton.textContent = "Accept";
  acceptButton.style.display = "none";
  buttonContainer.appendChild(acceptButton);

  const regenerateButton = document.createElement("button");
  regenerateButton.textContent = "Regenerate";
  regenerateButton.style.display = "none";
  buttonContainer.appendChild(regenerateButton);

  const rejectButton = document.createElement("button");
  rejectButton.textContent = "Reject";
  rejectButton.style.display = "none";
  buttonContainer.appendChild(rejectButton);

  document.body.appendChild(container);

  const generate = async () => {
    const prompt = promptInput.value;
    if (prompt) {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      promptInput.value = data.generatedText;
      generateButton.style.display = "none";
      acceptButton.style.display = "inline-block";
      regenerateButton.style.display = "inline-block";
      rejectButton.style.display = "inline-block";
    }
  };

  generateButton.onclick = generate;
  regenerateButton.onclick = generate;

  acceptButton.onclick = () => {
    if (target.isContentEditable) {
      target.textContent = promptInput.value;
    } else {
      target.value = promptInput.value;
    }
    container.remove();
  };

  rejectButton.onclick = () => {
    container.remove();
  };
}
