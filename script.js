const pageTitle = document.querySelector('title');
    const btn = document.getElementById('languageToggle');

    const textsPT = {
      pageTitle: 'Diario Escolar - PT-BR',
      btnText: 'Traduzir para: Español',
      headerTitle: 'Murilo Henrique Bonifácio da Silva',
      videoTitle: '🎤 Vídeo Cantando em Espanhol',
      bioTitle: '🧑‍💼 Biografia',
      bioP1: 'Meu nome é <strong>Murilo Henrique Bonifácio da Silva</strong>, tenho 19 anos e faço aniversário no dia 1º de julho. Cresci em Capela de Santana, mas atualmente moro em Portão. Trabalho como suporte técnico na provedora de internet <strong>Portão Net</strong>, onde ajudo os clientes a resolverem problemas de conexão. Embora ainda não seja especialista em nenhuma área, sou apaixonado por programação e estou sempre buscando aprender mais.',
      bioP2: 'Atualmente, estou cursando o <strong>Ensino Médio Técnico em Informática na ETEP</strong>, onde também já fui estagiário. Algo que me fascina é desenvolver e criar coisas novas, mesmo que hoje eu ainda não programe tanto quanto gostaria. Tenho como objetivo realizar um intercâmbio no Canadá para me aprimorar na área de tecnologia, aprender mais e crescer profissionalmente.',
      bioP3: 'Fora do trabalho, sou fã de jogos e adoro passar o tempo criando joguinhos simples por diversão. Sigo buscando oportunidades para unir o que gosto de fazer com o que quero construir para o meu futuro.',
      gincanaTitle: '🎉 Gincana Escolar',
      gincanaP1: 'A gincana foi um evento bem agitado e divertido, com diversas atividades ocorrendo simultaneamente ao longo do dia. Entre os desafios, tivemos provas inusitadas como o <strong>arremesso de ovo</strong> sem deixar cair, <strong>partidas de sinuca</strong> com ordem obrigatória, <strong>pintura corporal</strong>, <strong>testes de inteligência</strong> e até um animado <strong>show de talentos</strong>.',
      atividadeDestaqueTitle: '🌟 Atividade Destaque',
      atividadeDestaqueP: 'O show de talentos se destacou como o mais interessante. Foi incrível ver quantas pessoas talentosas temos ao nosso redor, cada uma demonstrando sua criatividade e habilidade. Um dos momentos mais marcantes foi a apresentação do nosso colega <strong>Leonardo Land</strong>, que emocionou a todos ao tocar piano com uma precisão e sensibilidade impressionantes.',
      participacaoTitle: '🙋‍♂️ Minha Participação',
      participacaoP: 'Apesar de não ter me inscrito diretamente nas atividades, acompanhei tudo de perto. Assisti aos desafios, <strong>documentei os momentos mais marcantes e gravei vídeos</strong> dos acontecimentos, ajudando a registrar tudo o que aconteceu ao longo do dia.',
      sugestaoTitle: '💡 Sugestão para Melhorias',
      sugestaoP: 'Para as próximas edições, sugiro que as atividades sejam realizadas em um período com clima mais agradável, pois o frio intenso atrapalhou um pouco a disposição geral. Além disso, incluir <strong>atividades digitais</strong>, como um <strong>campeonato de CS (Counter-Strike)</strong> e <strong>Brawlhalla</strong>, pode atrair mais pessoas.',
      festaTitle: '🎊 Festa junina',
      festaP: 'Um dia bonito e bem decorado, a <strong>festa junina que ocorreu no dia 12 de julho</strong> foi muito animada e cheia de alegria. As barracas coloridas, as bandeirinhas no alto e o cheiro das comidas típicas criaram um clima especial. Teve quadrilha, música boa, risadas e muita interação entre todos. Um verdadeiro arraiá de sucesso!',
      naturezaTitle: '🍃 Atividade na Natureza',
      naturezaP: 'Durante a atividade na natureza, observamos com atenção o movimento das <strong>formiguinhas pequenas</strong>, que seguiam seu caminho lentamente pela <strong>grama úmida</strong>. Elas trabalhavam com dedicação, em silêncio, carregando folhas e preparando-se para tempos futuros. A cena despertou um olhar mais sensível sobre o ritmo da vida e a importância da cooperação no mundo natural. <a href="https://flic.kr/p/2rkYwei" target="_blank">Link do Flickr.</a>',
      rpgTitle: '🎮 RPG',
      rpgP: 'Durante as aulas de Espanhol, criamos um <strong>RPG interativo</strong>. Foi desafiador pensar nos diferentes caminhos da história e escrever tudo no idioma, mas ao mesmo tempo foi divertido ver as ideias ganhando forma. Cada decisão do jogador podia mudar o rumo da trama, o que deixou a experiência ainda mais interessante. No fim, percebemos que, além de praticar espanhol, <strong>aprendemos a criar juntos</strong> e a dar vida a uma narrativa cheia de possibilidades. <a href="https://forms.gle/sXnFp8oEVZJSGU1k8" target="_blank">Link do RPG.</a>',
      aulaTitle: '💻 Aula interessante',
      aulaP: 'Entre todas as matérias, a que mais me encanta é a <strong>aula de programação</strong>. Tivemos a experiência de desenvolver uma <strong>agenda em C++</strong>, utilizando o <strong>QtCreator</strong>. O desafio de organizar funções, estruturar o código e ver o programa ganhar vida foi divertido. A foto mostra o <strong>monitor do professor Vagner</strong>, onde acompanhávamos cada explicação e exemplo de código.'
    };



    const textsES = {
      pageTitle: 'Diario Escolar - ES',
      btnText: 'Traducir al: Português',
      headerTitle: 'Murilo Henrique Bonifácio da Silva',
      videoTitle: '🎤 Video Cantando en Español',
      bioTitle: '🧑‍💼 Biografía',
      bioP1: 'Mi nombre es <strong>Murilo Henrique Bonifácio da Silva</strong>, tengo 19 años y mi cumpleaños es el 1 de julio. Crecí en Capela de Santana, pero actualmente vivo en Portão. Trabajo como soporte técnico en el proveedor de internet <strong>Portão Net</strong>, donde ayudo a los clientes a resolver problemas de conexión. Aunque aún no soy especialista en ninguna área, me apasiona la programación y siempre estoy buscando aprender más.',
      bioP2: 'Actualmente estoy cursando la <strong>Educación Media Técnica en Informática en la ETEP</strong>, donde también fui pasante. Algo que me fascina es desarrollar y crear cosas nuevas, aunque hoy no programo tanto como me gustaría. Mi objetivo es hacer un intercambio en Canadá para mejorar en el área de tecnología, aprender más y crecer profesionalmente.',
      bioP3: 'Fuera del trabajo, soy fanático de los juegos y me encanta pasar el tiempo creando juegos simples por diversión. Sigo buscando oportunidades para unir lo que me gusta hacer con lo que quiero construir para mi futuro.',
      gincanaTitle: '🎉 Gimnasia Escolar',
      gincanaP1: 'La gimnasiada fue un evento muy animado y divertido, con diversas actividades ocurriendo simultáneamente durante el día. Entre los desafíos, tuvimos pruebas inusuales como el <strong>lanzamiento de huevo</strong> sin dejarlo caer, <strong>partidas de billar</strong> con orden obligatoria, <strong>pintura corporal</strong>, <strong>pruebas de inteligencia</strong> e incluso un animado <strong>show de talentos</strong>.',
      atividadeDestaqueTitle: '🌟 Actividad Destacada',
      atividadeDestaqueP: 'El show de talentos se destacó como el más interesante. Fue increíble ver cuántas personas talentosas tenemos a nuestro alrededor, cada una demostrando su creatividad y habilidad. Uno de los momentos más destacados fue la presentación de nuestro colega <strong>Leonardo Land</strong>, que emocionó a todos al tocar el piano con una precisión y sensibilidad impresionantes.',
      participacaoTitle: '🙋‍♂️ Mi Participación',
      participacaoP: 'Aunque no me inscribí directamente en las actividades, seguí todo de cerca. Vi los desafíos, <strong>documenté los momentos más destacados y grabé videos</strong> de los acontecimientos, ayudando a registrar todo lo que sucedió durante el día.',
      sugestaoTitle: '💡 Sugerencia para Mejoras',
      sugestaoP: 'Para las próximas ediciones, sugiero que las actividades se realicen en un período con clima más agradable, ya que el frío intenso afectó un poco el ánimo general. Además, incluir <strong>actividades digitales</strong>, como un <strong>campeonato de CS (Counter-Strike)</strong> y <strong>Brawlhalla</strong>, puede atraer a más personas.',
      festaTitle: '🎊 Fiesta Junina',
      festaP: 'Un día bonito y bien decorado, la <strong>fiesta junina que ocurrió el 12 de julio</strong> fue muy animada y llena de alegría. Los puestos coloridos, las banderitas en alto y el aroma de las comidas típicas crearon un ambiente especial. Hubo cuadrilla, buena música, risas y mucha interacción entre todos. ¡Un verdadero arraiá de éxito!',
      naturezaTitle: '🍃 Actividad en la Naturaleza',
      naturezaP: 'Durante la actividad en la naturaleza, observamos con atención el movimiento de las <strong>hormiguitas pequeñas</strong>, que seguían su camino lentamente por la <strong>hierba húmeda</strong>. Trabajaban con dedicación, en silencio, cargando hojas y preparándose para tiempos futuros. La escena despertó una mirada más sensible sobre el ritmo de la vida y la importancia de la cooperación en el mundo natural. <a href="https://flic.kr/p/2rkYwei" target="_blank">Link de Flickr.</a>',
      rpgTitle: '🎮 RPG',
      rpgP: 'Durante las clases de español, creamos un <strong>RPG interactivo</strong>. Fue desafiante pensar en los diferentes caminos de la historia y escribir todo en el idioma, pero al mismo tiempo fue divertido ver cómo las ideas tomaban forma. Cada decisión del jugador podía cambiar el rumbo de la trama, lo que hizo la experiencia aún más interesante. Al final, nos dimos cuenta de que, además de practicar español, <strong>aprendimos a crear juntos</strong> y a dar vida a una narrativa llena de posibilidades. <a href="https://forms.gle/sXnFp8oEVZJSGU1k8" target="_blank">Link del RPG.</a>',
      aulaTitle: '💻 Programación',
      aulaP: 'De todas las materias, la que más me encanta es la <strong>clase de programación</strong>. Tuvimos la experiencia de desarrollar una <strong>agenda en C++</strong>, utilizando el <strong>QtCreator</strong>. El desafío de organizar funciones, estructurar el código y ver el programa cobrar vida fue muy divertido. La foto muestra el <strong>monitor del profesor Vagner</strong>, donde seguíamos cada explicación y ejemplo de código.'
 
    };

    let currentLang = 'es';

    btn.addEventListener('click', () => {
      if (currentLang === 'pt') {
        currentLang = 'es';
        pageTitle.textContent = textsES.pageTitle;
        btn.textContent = textsES.btnText;

        document.getElementById('header-title').textContent = textsES.headerTitle;
        document.getElementById('video-title').textContent = textsES.videoTitle;
        document.getElementById('bio-title').textContent = textsES.bioTitle;
        document.getElementById('bio-p1').innerHTML = textsES.bioP1;
        document.getElementById('bio-p2').innerHTML = textsES.bioP2;
        document.getElementById('bio-p3').innerHTML = textsES.bioP3;
        document.getElementById('gincana-title').textContent = textsES.gincanaTitle;
        document.getElementById('gincana-p1').innerHTML = textsES.gincanaP1;
        document.getElementById('atividade-destaque-title').textContent = textsES.atividadeDestaqueTitle;
        document.getElementById('atividade-destaque-p').innerHTML = textsES.atividadeDestaqueP;
        document.getElementById('participacao-title').textContent = textsES.participacaoTitle;
        document.getElementById('participacao-p').innerHTML = textsES.participacaoP;
        document.getElementById('sugestao-title').textContent = textsES.sugestaoTitle;
        document.getElementById('sugestao-p').innerHTML = textsES.sugestaoP;
        document.getElementById('festa-title').textContent = textsES.festaTitle;
        document.getElementById('festa-p').innerHTML = textsES.festaP;
        document.getElementById('natureza-title').textContent = textsES.naturezaTitle;
        document.getElementById('natureza-p').innerHTML = textsES.naturezaP;
        document.getElementById('rpg-title').textContent = textsES.rpgTitle;
        document.getElementById('rpg-p').innerHTML = textsES.rpgP;
        document.getElementById('aula-title').textContent = textsES.aulaTitle;
        document.getElementById('aula-p').innerHTML = textsES.aulaP;
      } else {
        currentLang = 'pt';
        btn.textContent = textsPT.btnText;
        pageTitle.textContent = textsPT.pageTitle;
        document.getElementById('header-title').textContent = textsPT.headerTitle;
        document.getElementById('video-title').textContent = textsPT.videoTitle;
        document.getElementById('bio-title').textContent = textsPT.bioTitle;
        document.getElementById('bio-p1').innerHTML = textsPT.bioP1;
        document.getElementById('bio-p2').innerHTML = textsPT.bioP2;
        document.getElementById('bio-p3').innerHTML = textsPT.bioP3;
        document.getElementById('gincana-title').textContent = textsPT.gincanaTitle;
        document.getElementById('gincana-p1').innerHTML = textsPT.gincanaP1;
        document.getElementById('atividade-destaque-title').textContent = textsPT.atividadeDestaqueTitle;
        document.getElementById('atividade-destaque-p').innerHTML = textsPT.atividadeDestaqueP;
        document.getElementById('participacao-title').textContent = textsPT.participacaoTitle;
        document.getElementById('participacao-p').innerHTML = textsPT.participacaoP;
        document.getElementById('sugestao-title').textContent = textsPT.sugestaoTitle;
        document.getElementById('sugestao-p').innerHTML = textsPT.sugestaoP;
        document.getElementById('festa-title').textContent = textsPT.festaTitle;
        document.getElementById('festa-p').innerHTML = textsPT.festaP;
        document.getElementById('natureza-title').textContent = textsPT.naturezaTitle;
        document.getElementById('natureza-p').innerHTML = textsPT.naturezaP;
        document.getElementById('rpg-title').textContent = textsPT.rpgTitle;
        document.getElementById('rpg-p').innerHTML = textsPT.rpgP;
        document.getElementById('aula-title').textContent = textsPT.aulaTitle;
        document.getElementById('aula-p').innerHTML = textsPT.aulaP;
      }
    });