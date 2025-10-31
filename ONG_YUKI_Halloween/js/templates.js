// templates.js - returns HTML strings for each SPA "page"
about: () => `
  <section class="card">
    <h2>O Terceiro Setor no Brasil</h2>
    ...
  </section>
  <section class="card">
    <h2>Objetivo Geral do Projeto</h2>
    ...
  </section>

  projects: () => 
  <section class="card">
    <h2>Projetos da ONG YUKI</h2>
    <p>
      Nossos projetos unem solidariedade, cultura e tecnologia para promover experiências que transformam vidas. 
      Cada iniciativa busca aproximar voluntários e comunidades, despertando o espírito de colaboração e empatia 
      por meio de ações criativas e sustentáveis.
    </p>
  </section>

  <section class="grid">
    <div class="project-item">
      <h3>🎃 Halloween Solidário</h3>
      <p class="small">
        Evento anual que arrecada alimentos, brinquedos e roupas através de festas temáticas de Halloween. 
        As doações são destinadas a famílias em situação de vulnerabilidade social.
      </p>
    </div>

    <div class="project-item">
      <h3>📚 Oficinas de Aprendizagem</h3>
      <p class="small">
        Realizamos oficinas de leitura, pintura e teatro para crianças, incentivando a criatividade e o desenvolvimento social. 
        Os encontros acontecem com o apoio de voluntários e artistas locais.
      </p>
    </div>

    <div class="project-item">
      <h3>💻 Conectando o Futuro</h3>
      <p class="small">
        Iniciativa voltada à inclusão digital de jovens e adultos, oferecendo cursos básicos de informática, cidadania digital 
        e introdução ao desenvolvimento web.
      </p>
    </div>

    <div class="project-item">
      <h3>🌱 Comunidade Sustentável</h3>
      <p class="small">
        Projeto de conscientização ambiental que promove ações de reciclagem, hortas comunitárias e educação ecológica 
        em escolas e bairros parceiros.
      </p>
    </div>
  </section>


  about: () => 
    <section class="card">
      <h2>Sobre</h2>
      <p class="small">Somos um grupo de voluntários que acredita no poder da cultura para transformar.</p>
    </section>
  
  contact () => 
    <section class="card">
      <h2>Contato</h2>
      <form id="contact-form" class="form" novalidate>
        <div class="form-group">
          <label for="name">Nome</label>
          <input id="name" name="name" type="text" placeholder="Seu nome" required />
          <div class="error" data-error-for="name"></div>
        </div>
        <div class="form-group">
          <label for="email">E-mail</label>
          <input id="email" name="email" type="email" placeholder="seu@exemplo.com" required />
          <div class="error" data-error-for="email"></div>
        </div>
        <div class="form-group">
          <label for="message">Mensagem</label>
          <textarea id="message" name="message" placeholder="Escreva sua mensagem" required></textarea>
          <div class="error" data-error-for="message"></div>
        </div>
        <button class="btn" type="submit">Enviar</button>
      </form>

      <section class="card" style="margin-top:1rem;">
        <h3>Mensagens salvas (localStorage)</h3>
        <ul id="messages" class="list-messages"></ul>
        <p class="note">As mensagens ficam salvas apenas no seu navegador (localStorage).</p>
      </section>
    </section>
  
  notFound: () => 
    <section class="card">
      <h2>Página não encontrada</h2>
      <p class="small">A rota solicitada não existe.</p>
    </sectionprojects: () => 
  <section class="card">
    <h2>Projetos da ONG YUKI</h2>
    <p>
      Nossos projetos unem solidariedade, cultura e tecnologia para promover experiências que transformam vidas. 
      Cada iniciativa busca aproximar voluntários e comunidades, despertando o espírito de colaboração e empatia 
      por meio de ações criativas e sustentáveis.
    </p>
  </section>

  <section class="grid">
    <div class="project-item">
      <h3>🎃 Halloween Solidário</h3>
      <p class="small">
        Evento anual que arrecada alimentos, brinquedos e roupas através de festas temáticas de Halloween. 
        As doações são destinadas a famílias em situação de vulnerabilidade social.
      </p>
    </div>

    <div class="project-item">
      <h3>📚 Oficinas de Aprendizagem</h3>
      <p class="small">
        Realizamos oficinas de leitura, pintura e teatro para crianças, incentivando a criatividade e o desenvolvimento social. 
        Os encontros acontecem com o apoio de voluntários e artistas locais.
      </p>
    </div>

    <div class="project-item">
      <h3>💻 Conectando o Futuro</h3>
      <p class="small">
        Iniciativa voltada à inclusão digital de jovens e adultos, oferecendo cursos básicos de informática, cidadania digital 
        e introdução ao desenvolvimento web.
      </p>
    </div>

    <div class="project-item">
      <h3>🌱 Comunidade Sustentável</h3>
      <p class="small">
        Projeto de conscientização ambiental que promove ações de reciclagem, hortas comunitárias e educação ecológica 
        em escolas e bairros parceiros.
      </p>
    </div>