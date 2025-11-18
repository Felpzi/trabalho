<!doctyp e html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Blog — Jeff the Killer</title>
  <meta name="description" content="Blog dedicado à creepypasta Jeff the Killer: história, análises, curiosidades e fanarts." />
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <header>
      <div class="brand">
        <div class="logo">JT</div>
        <div>
          <div style="font-weight:700">Jeff the Killer — Blog</div>
          <div style="font-size:13px;color:var(--muted)">Creepypasta, análises e curiosidades</div>
        </div>
      </div>
      <nav aria-label="Navegação">
        <a href="#home">Início</a>
        <a href="#posts">Posts</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>

    <section class="hero" id="home">
      <h1>Bem-vindo as Creepypastas Assustadoras</h1>
      <p>Este blog contém diversas histórias de terror, com fanarts e curiosidades sobre as creepypastas a seguir. Leia com cuidado — o conteúdo é de ficção e contém temas sombrios.</p>
    </section>

    <main>
      <div>
        <article class="post" id="post-origem">
          <h2>A origem (resumo da história)</h2>
          <div class="meta">Publicado em <time datetime="2010-07-01">1 de julho de 2010</time> · Categoria: História</div>
          <p class="excerpt">Jeff the Killer é uma creepypasta que conta a transformação de um adolescente comum em um assassino com pele pálida, sorriso esculpido e olhos vazios. A versão mais difundida narra brigas, bullying, um incêndio e a perda da sanidade, culminando na frase icônica: "Go to sleep.".</p>
          <a class="readmore" href="#post-origem">Ler mais</a>
        </article>

        <article class="post" id="post-analise" style="margin-top:18px">
          <h2>Análise: símbolos e variantes</h2>
          <div class="meta">Publicado em <time datetime="2012-02-14">14 de fevereiro de 2012</time> · Categoria: Análise</div>
          <p class="excerpt">A história varia muito entre versões — algumas enfatizam problemas familiares, outras o sobrenatural. O rosto cortado e o sorriso forçado são metáforas poderosas para a perda de identidade. Neste post, comparamos 4 versões populares e mostramos como o mito evoluiu na internet.</p>
          <a class="readmore" href="#post-analise">Ler mais</a>
        </article>

        <article class="post" id="post-curiosidades" style="margin-top:18px">
          <h2>Curiosidades e impacto cultural</h2>
          <div class="meta">Publicado em <time datetime="2015-10-31">31 de outubro de 2015</time> · Categoria: Curiosidades</div>
          <p class="excerpt">Jeff se tornou um dos ícones da cultura creepypasta: inspirou fanarts, vídeos, mods de jogos e até teorias de fãs que tentam conectar personagens de diferentes histórias. Aqui listamos memes, adaptações e como a história influenciou outras narrativas de horror online.</p>
          <a class="readmore" href="#post-curiosidades">Ler mais</a>
        </article>

        <article class="post" id="post-fanart" style="margin-top:18px">
          <h2>Galeria de fanarts (contribuições)</h2>
          <div class="meta">Publicado em <time datetime="2024-08-20">20 de agosto de 2024</time> · Categoria: Fanart</div>
          <p class="excerpt">Abaixo haveria uma galeria com desenhos e recriações. Se desejar, posso fornecer um template em HTML/CSS pronto para hospedar suas imagens e créditos aos artistas.</p>
          <a class="readmore" href="#post-fanart">Ler mais</a>
        </article>
      </div>

      <aside class="panel">
        <div class="card">
          <h3>Sobre este blog</h3>
          <p style="margin:6px 0;color:var(--muted)">Conteúdo em português, voltado a leitores interessados em creepypasta. Este site apresenta apenas material de ficção; não apoia violência real.</p>
        </div>

        <div class="card">
          <h4>Tags</h4>
          <div class="tags">
            <span class="tag">Jeff the Killer</span>
            <span class="tag">Creepypasta</span>
            <span class="tag">Horror</span>
            <span class="tag">Teorias</span>
            <span class="tag">Fanart</span>
          </div>
        </div>

        <div class="card">
          <h4>Assine</h4>
          <p style="margin:6px 0;color:var(--muted)">Receba atualizações por e-mail (formulário fictício):</p>
          <form aria-label="Inscrição por e-mail">
            <input type="email" placeholder="seu@email.com" style="width:100%;padding:10px;border-radius:8px;border:1px solid rgba(255,255,255,0.03);background:transparent;color:#fff">
            <button type="button" style="width:100%;margin-top:8px;padding:10px;border-radius:10px;border:none;background:var(--accent);color:#fff;font-weight:600">Inscrever</button>
          </form>
        </div>

        <div class="card">
          <h4>Contato</h4>
          <p style="margin:6px 0;color:var(--muted)">Dúvidas, sugestões ou envio de fanarts? Use o e-mail fictício: contato@exemplo.com</p>
        </div>
      </aside>
    </main>

    <footer>
      <p>© <span id="ano">2025</span> — Blog Jeff the Killer. Conteúdo de ficção. Todos os direitos reservados.</p>
    </footer>
  </div>

  <script>
    // Atualiza o ano automaticamente
    document.getElementById('ano').textContent = new Date().getFullYear();
  </script>
  <script>
    // JavaScript simples para o blog
    // Atualiza o ano no rodapé automaticamente
    document.getElementById('ano').textContent = new Date().getFullYear();

    // Exemplo: aviso ao clicar em "Ler mais"
    document.querySelectorAll('.readmore').forEach(btn => {
      btn.addEventListener('click', () => {
        alert('Esta é apenas uma prévia. O conteúdo completo seria carregado aqui.');
      });
    });
  </script>
</body>
</html>
