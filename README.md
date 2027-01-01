# YouTube Clone - Do Zero à Experiência Real

Um projeto de estudo focado em reconstruir a interface do YouTube utilizando apenas **HTML5, CSS3 e JavaScript puro**. O objetivo foi dominar a manipulação do DOM, a organização de código e o design responsivo *mobile-first* sem depender de frameworks.

🔗 **[Acessar Demo ao Vivo](https://youtube-responsive-clone-sigma.vercel.app/)**

---

## 💻 A Jornada e Os Desafios

Construir uma aplicação que parece simples traz aprendizados profundos. Durante o desenvolvimento, enfrentei e superei desafios reais de front-end:

* **Responsividade Fluida (*Mobile-First*):** Adaptar o layout entre telas de celulares, tablets e monitores grandes usando Flexbox, CSS Grid e media queries — com o grid evoluindo de 1 para 2 e 3 colunas automaticamente.
* **Navegação Lateral Interativa:** Criar uma sidebar que abre e fecha dinamicamente no mobile, com travamento de rolagem do fundo (`body.menu-aberto`) para manter a experiência fluida.
* **Menus e Atalhos de Usabilidade:** Implementar o dropdown do botão **Criar**, a seção expansível **Show more / Show less** em *Explore*, o fechamento automático ao clicar fora dos menus e o suporte à tecla **`Esc`**.
* **Organização e Manutenção:** Refatorar o código para eliminar duplicações no CSS, padronizar a estrutura semântica do HTML e adicionar comentários didáticos em cada bloco principal.

---

## 🛠️ Aprendizados Principais

* **Domínio do DOM:** Manipular elementos, classes, eventos e acessibilidade básica com verificações seguras no JavaScript.
* **Arquitetura CSS:** Uso de seletores limpos, seções bem definidas e reaproveitamento de componentes (como avatares de canal).
* **Foco na Experiência:** Priorizar a usabilidade *mobile-first* e detalhes de UX que fazem diferença no uso real.

---

## 🚀 Próximos Passos

Com a interface responsiva e a base sólida, os próximos passos naturais são:

* Conectar a lógica de busca e filtro por categorias usando JavaScript.
* Popular a grade de vídeos dinamicamente a partir de um objeto/JSON.
* Continuar testando e refinando detalhes de acessibilidade e desempenho.