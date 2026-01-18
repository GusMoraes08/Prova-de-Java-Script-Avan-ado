document.addEventListener('DOMContentLoaded', function() {
    // === RELÓGIO ===
    function relogio() {
        const horaDiv = document.getElementById("hora");
        const minutoDiv = document.getElementById("minuto");
        const segundoDiv = document.getElementById("segundo");

        function relogioMeiaNoite() {
            const agora = new Date();
            const meiaNoite = new Date();
            meiaNoite.setDate(meiaNoite.getDate() + 1);
            meiaNoite.setHours(0, 0, 0, 0); 

            const diferenca = meiaNoite - agora;
            
            if (diferenca <= 0) {
                if (horaDiv) horaDiv.innerHTML = "00";
                if (minutoDiv) minutoDiv.innerHTML = "00";
                if (segundoDiv) segundoDiv.innerHTML = "00";
                const alerta = document.querySelector('.alerta');
                if (alerta) {
                    alerta.style.display = 'block';
                }
                return;
            }

            const horas = Math.floor(diferenca / (1000 * 60 * 60));
            const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
            const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

            if (horaDiv) horaDiv.innerHTML = String(horas).padStart(2, "0");
            if (minutoDiv) minutoDiv.innerHTML = String(minutos).padStart(2, "0");
            if (segundoDiv) segundoDiv.innerHTML = String(segundos).padStart(2, "0");
        }
        relogioMeiaNoite();
        setInterval(relogioMeiaNoite, 1000);
    }
    relogio();

    // === FORMULÁRIO ===
    const formPromo = document.getElementById('form-promo');
    if (formPromo) {
        formPromo.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value.trim();
            const termos = document.getElementById('termos').checked;
            const btnEnviar = document.querySelector('.btn-enviar');
            const sucessoDiv = document.getElementById('sucesso');            
            
            // Reset erros
            document.getElementById('email').classList.remove('erro');
            document.querySelector('.erro-email').style.display = 'none';
            document.querySelector('.erro-termos').style.display = 'none';
            document.querySelector('.checkbox-group').style.backgroundColor = '';
            
            let valido = true;
            
            // 1. Email vazio → prompt
            if (!email) {
                const novoEmail = prompt('Por favor, digite seu e-mail:');
                if (novoEmail && novoEmail.trim()) {
                    document.getElementById('email').value = novoEmail.trim();
                } else {
                    alert('E-mail é obrigatório!');
                    valido = false;
                }
            }
            
            // 2. Validação de e-mail
            const emailAtual = document.getElementById('email').value.trim();
            if (emailAtual) {
                if (emailAtual.length < 10) {
                    document.getElementById('email').classList.add('erro');
                    document.querySelector('.erro-email').textContent = 'E-mail deve ter pelo menos 10 caracteres!';
                    document.querySelector('.erro-email').style.display = 'block';
                    valido = false;
                } else {
                    const partes = emailAtual.split('@');
                    if (partes.length !== 2) {
                        document.getElementById('email').classList.add('erro');
                        document.querySelector('.erro-email').textContent = 'E-mail deve conter exatamente uma @!';
                        document.querySelector('.erro-email').style.display = 'block';
                        valido = false;
                    } else if (!partes[1].includes('.')) {
                        document.getElementById('email').classList.add('erro');
                        document.querySelector('.erro-email').textContent = 'Após @ deve haver um ponto . !';
                        document.querySelector('.erro-email').style.display = 'block';
                        valido = false;
                    }
                }
            }
            
            // 3. Checkbox termos
            if (!termos) {
                document.querySelector('.checkbox-group').style.backgroundColor = '#ffe6e6';
                document.querySelector('.erro-termos').style.display = 'block';
                valido = false;
            }
            
            // 4. Sucesso
            if (valido) {
                sucessoDiv.textContent = `E-mail "${emailAtual}" cadastrado com sucesso!`;
                sucessoDiv.style.display = 'block';
                formPromo.reset();
                
                setTimeout(() => {
                    sucessoDiv.style.display = 'none';
                }, 3000);
            }
        });
    }
});
