// script.js

async function enviarMensagem() {
    const historia = document.getElementById("mensagem").value.trim();

    if (!historia) {
        alert("Por favor, digite sua história.");
        return;
    }

    // Limpa a saída anterior
    const vereditoDiv = document.getElementById("veredito");
    vereditoDiv.innerHTML = "Avaliando...";

    try {
        // Prompt para gerar apenas um julgamento
        const prompt = `
Você vai analisar a seguinte história e emitir apenas **um julgamento** ético e moral sobre quem é o "babaca" na situação descrita.:
História: "${historia}"

As respostas possíveis são:
- "VNEB" (Você não é o babaca)
- "VEOB" (Você é o babaca)
- "NEOB" (Ninguém é o babaca)
- "TMEB" (Todo mundo é o babaca)

Retorne **uma resposta única** indicando o julgamento e explique brevemente o motivo, por exemplo:
"VEOB: Você é o babaca porque ..."
"VNOB: Você não é o babaca porque ..."
"NEOB: Ninguem é o babaca porque ..."
"TMEB: Todo mundo é o babaca porque ..."

Use exatamente essas siglas e formato.

Não inclua nada além do julgamento e da explicação.
`;

        const resposta = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": "Bearer token_aqui", // Substitua pela sua chave
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "llama-3.1-8b-instant",
                messages: [{ role: "user", content: prompt }]
            })
        });

        const data = await resposta.json();

        if (!resposta.ok) {
            throw new Error(`Erro na API: ${resposta.status}\n${JSON.stringify(data)}`);
        }

        // Pega a resposta do modelo e exibe
        const julgamento = data.choices[0].message.content.trim();
        vereditoDiv.innerHTML = `<h3>Julgamento:</h3><p>${julgamento}</p>`;

    } catch (erro) {
        console.error("Erro ao enviar mensagem:", erro);
        vereditoDiv.innerText = "Erro ao enviar mensagem:\n" + erro;
    }
}

// Eventos para botão e Enter
document.getElementById("sendBtn").addEventListener("click", enviarMensagem);
document.getElementById("mensagem").addEventListener("keypress", function(e) {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault(); // evita pular linha
        enviarMensagem();
    }
});