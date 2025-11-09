/*
  DOCUMENTAÇÃO:
  Este é o "cérebro" da sua página. Ele pode manipular elementos do HTML,
  responder a ações do usuário (como cliques) e muito mais.
*/

// 1. Espera que todo o conteúdo da página HTML (DOM) esteja carregado.
// Isso evita que o script tente encontrar elementos que ainda não existem.
document.addEventListener('DOMContentLoaded', () => {
    
    // 2. Encontra o elemento com a classe "warning-box" e o armazena
    // em uma variável chamada 'caixaDeAviso'.
    const caixaDeAviso = document.querySelector('.warning-box');

    // 3. Adiciona um "ouvinte de evento" de clique.
    // Isso diz ao navegador: "Ei, quando este elemento for clicado, 
    // execute a função que está aqui dentro."
    if (caixaDeAviso) { // Verifica se o elemento foi encontrado
        
        caixaDeAviso.addEventListener('click', () => {
            
            // 4. A ação que acontece ao clicar:
            // Mostra um pop-up (alerta) simples para o usuário.
            alert('Não se preocupe, seus dados estão 100% seguros. Isto é apenas uma simulação para o projeto da UNIC! :)');
            
            // Também podemos registrar uma mensagem no console do navegador
            // (Pressione F12 para ver)
            console.log('O usuário clicou na caixa de aviso. Simulação confirmada como segura.');
        });
    }

    // Apenas uma mensagem no console para confirmar que o script carregou
    console.log('Script.js carregado com sucesso!');
});