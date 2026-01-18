document.addEventListener('DOMContentLoaded', () => {
    // Seleciona todos os cards do cardápio
    const cards = document.querySelectorAll('.card-menu');

    cards.forEach(card => {
        card.addEventListener('click', async (event) => {
            event.preventDefault(); 

            const id = card.getAttribute('data-id');
            if (!id) {
                alert('Este card não possui ID configurado.');
                return;
            }

            try {
                // Consulta a API para obter detalhes do produto
                const response = await fetch(`https://tech4japa.fly.dev/produtos/${id}`);

                if (!response.ok) {
                    throw new Error(`Erro ao buscar produto (status ${response.status})`);
                }

                const produto = await response.json();

                // Exibe detalhes em um alert (simples); 
                alert(
                    `Nome: ${produto.nome}\n` +
                    `Restaurante: ${produto.restaurante}\n\n` +
                    `Produto: ${produto.produto}\n` +
                    `Descrição: ${produto.descricao}`
                );

            } catch (erro) {
                console.error(erro);
                alert('Erro ao carregar detalhes do produto. Tente novamente mais tarde.');
            }
        });
    });
});
