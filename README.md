# Linha do Tempo Interativa 📜

## 📝 Descrição
<p>Nono projeto do meu plano de estudos de JavaScript. Esta aplicação permite ao usuário construir uma linha do tempo interativa, adicionando eventos com data e descrição. O principal desafio técnico do projeto é garantir que a linha do tempo se mantenha sempre em ordem cronológica, independentemente da ordem em que os eventos são inseridos.</p>

## 🚀 Funcionalidades
-   Formulário para adicionar novos eventos com data e descrição.
-   Renderização dinâmica da lista de eventos na tela.
-   **Ordenação automática:** a linha do tempo é reordenada cronologicamente a cada novo evento adicionado.
-   Validação de entrada para não permitir eventos sem data ou descrição.

## 💻 Tecnologias Utilizadas
-   ![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
-   ![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
-   ![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)

## 🖼️ Screenshot
![Screenshot da Aplicação](https://github.com/AbismoDev/linha-do-tempo/blob/main/assets/img/screenshot.png?raw=true)

## 🔗 Links
-   **Deploy:** https://linha-do-tempo-chi.vercel.app/
-   **Repositório:** https://github.com/AbismoDev/linha-do-tempo

## 🧠 Aprendizados
<p>Este projeto foi um exercício profundo sobre a importância de gerenciar e ordenar coleções de dados. O principal aprendizado foi a implementação da função de ordenação nativa do JavaScript (<code>.sort()</code>) com uma função de comparação customizada. Entender como fornecer a lógica para comparar dois objetos complexos (neste caso, com base em suas propriedades de data) foi o grande "clique" deste projeto. Além disso, a prática de re-renderizar a interface do zero a partir de um array de dados "verdadeiro" reforçou o conceito de "state-driven UI".</p>