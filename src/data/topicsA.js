// Mecânica: matérias, fórmulas, pegadinhas e questões no estilo ENEM (todas autorais).
const T = String.raw

export const topicsA = [
  {
    id: 'cinematica',
    num: '01',
    titulo: 'Cinemática',
    apelido: 'Quem corre, quanto e quando',
    cor: '#d94f30',
    freq: 'média',
    porque:
      'Cinemática é a física de “onde está e com que velocidade vai”. Aparece no radar da avenida, no tempo de viagem do app, na distância que o carro precisa pra parar e na cobrança de falta do domingo.',
    cotidiano: ['Radar de velocidade e tempo de viagem', 'Frenagem e distância de segurança', 'Chute, saque de vôlei, arremesso de basquete'],
    formulas: [
      { nome: 'Velocidade média', tex: T`v_m=\dfrac{\Delta s}{\Delta t}`, nota: 'km/h → m/s: divida por 3,6.' },
      { nome: 'MU (velocidade constante)', tex: T`s=s_0+v\,t`, nota: 'Gráfico s×t é uma reta.' },
      { nome: 'MUV: velocidade', tex: T`v=v_0+a\,t`, nota: 'Gráfico v×t: inclinação = aceleração.' },
      { nome: 'MUV: posição', tex: T`s=s_0+v_0t+\dfrac{a\,t^2}{2}`, nota: 'Área sob v×t = deslocamento.' },
      { nome: 'Torricelli', tex: T`v^2=v_0^2+2\,a\,\Delta s`, nota: 'Use quando a questão NÃO fala de tempo.' },
      { nome: 'Queda livre', tex: T`h=\dfrac{g\,t^2}{2},\quad v=g\,t`, nota: 'No ENEM, g = 10 m/s².' },
      { nome: 'Lançamento oblíquo', tex: T`v_x=v_0\cos\theta,\quad v_y=v_0\sin\theta-g\,t`, nota: 'Alcance: A = v₀²·sen2θ / g.' },
      { nome: 'Movimento circular', tex: T`v=\omega R,\quad \omega=\dfrac{2\pi}{T}=2\pi f,\quad a_c=\dfrac{v^2}{R}`, nota: 'A aceleração centrípeta aponta pro centro.' },
    ],
    pegadinhas: [
      'Velocidade média NÃO é a média das velocidades. Ida a 60 km/h e volta a 40 km/h dá 48 km/h, não 50.',
      'Converta km/h para m/s ANTES de usar g = 10 m/s² ou aceleração em m/s².',
      'No ponto mais alto de um lançamento oblíquo, vy = 0, mas vx continua igual.',
      'Distância de frenagem cresce com o QUADRADO da velocidade: dobrou v, quadruplicou d.',
    ],
    questao: {
      enunciado:
        'Um motorista dirige a 108 km/h quando vê um obstáculo na pista. Ele leva 1,0 s para reagir e, depois, o carro freia com desaceleração constante de 6 m/s². A distância total percorrida desde o instante em que ele viu o obstáculo até parar é de:',
      opcoes: ['75 m', '90 m', '105 m', '135 m', '180 m'],
      correta: 2,
      passos: [
        'Converta: 108 km/h ÷ 3,6 = 30 m/s.',
        'Na reação o carro segue em MU: d₁ = v·t = 30 · 1 = 30 m.',
        'Na frenagem (Torricelli): 0 = 30² − 2·6·d₂, então d₂ = 900 ÷ 12 = 75 m.',
        'Total: 30 + 75 = 105 m. A pegadinha é esquecer a distância de reação (daria 75 m).',
      ],
    },
  },
  {
    id: 'dinamica',
    num: '02',
    titulo: 'Leis de Newton e Atrito',
    apelido: 'Por que as coisas se mexem (ou não)',
    cor: '#2a7f9e',
    freq: 'alta',
    porque:
      'Dinâmica explica o tranco do ônibus, o cinto de segurança, o elevador que “afunda” a barriga, a caixa que escorrega na rampa e o motivo de o pneu careca ser perigoso na chuva.',
    cotidiano: ['Ônibus freando e você indo pra frente', 'Elevador, balança e peso aparente', 'Ladeiras do Rio e atrito dos pneus'],
    formulas: [
      { nome: '1ª Lei (inércia)', tex: T`F_R=0 \Rightarrow v=\text{constante}`, nota: 'Sem força resultante, mantém o movimento.' },
      { nome: '2ª Lei', tex: T`F_R=m\,a`, nota: 'Força resultante = massa × aceleração.' },
      { nome: '3ª Lei (ação e reação)', tex: T`F_{A\to B}=-F_{B\to A}`, nota: 'Agem em corpos DIFERENTES: nunca se anulam.' },
      { nome: 'Peso', tex: T`P=m\,g`, nota: 'Massa (kg) ≠ peso (N).' },
      { nome: 'Atrito', tex: T`F_{at}=\mu\,N`, nota: 'Estático máximo: μₑ·N; cinético: μ_c·N.' },
      { nome: 'Plano inclinado', tex: T`P_x=m g\sin\theta,\quad P_y=m g\cos\theta`, nota: 'Seno desliza, cosseno aperta.' },
      { nome: 'Peso aparente (elevador)', tex: T`N=m(g\pm a)`, nota: '+ se acelera pra cima, − pra baixo.' },
      { nome: 'Força centrípeta', tex: T`F_c=\dfrac{m v^2}{R}`, nota: 'Na curva, é o atrito (ou a normal) que faz esse papel.' },
      { nome: 'Lei de Hooke', tex: T`F=k\,x`, nota: 'Força elástica da mola.' },
    ],
    pegadinhas: [
      'Ação e reação NÃO se anulam porque estão em corpos diferentes.',
      'Sem atrito, a aceleração na rampa é g·senθ e NÃO depende da massa.',
      'Elevador subindo com velocidade constante: N = P. Só muda se houver aceleração.',
      'Na curva não existe “força centrífuga” real; existe a força centrípeta (atrito, tensão, normal).',
    ],
    questao: {
      enunciado:
        'Um bloco de 10 kg está sobre uma rampa sem atrito inclinada de 30° em relação à horizontal. Considerando g = 10 m/s², sen 30° = 0,5 e cos 30° ≈ 0,87, a força resultante que faz o bloco descer a rampa vale:',
      opcoes: ['25 N', '50 N', '87 N', '100 N', '150 N'],
      correta: 1,
      passos: [
        'Sem atrito, a única força ao longo da rampa é a componente do peso: Pₓ = m·g·senθ.',
        'P = 10 · 10 = 100 N. Então Pₓ = 100 · 0,5 = 50 N.',
        'Os 87 N (100·cos30°) são a componente que aperta o bloco contra a rampa. É a pegadinha.',
      ],
    },
  },
  {
    id: 'energia',
    num: '03',
    titulo: 'Energia, Trabalho e Potência',
    apelido: 'A moeda do universo',
    cor: '#e8a000',
    freq: 'alta',
    porque:
      'Toda matriz energética (hidrelétrica, eólica, solar, termelétrica) é uma questão de energia mudando de forma. É o tema mais “ENEM” da mecânica: converter, calcular rendimento e discutir impacto ambiental.',
    cotidiano: ['Usinas hidrelétricas e eólicas', 'Montanha-russa e skate', 'Potência do carro e dos eletrodomésticos'],
    formulas: [
      { nome: 'Trabalho', tex: T`\tau=F\,d\cos\theta`, nota: 'Só a componente da força ao longo do deslocamento realiza trabalho.' },
      { nome: 'Energia cinética', tex: T`E_c=\dfrac{m v^2}{2}`, nota: 'Dobrar v quadruplica Ec.' },
      { nome: 'Energia potencial gravitacional', tex: T`E_p=m\,g\,h`, nota: 'Depende da altura em relação a uma referência.' },
      { nome: 'Energia potencial elástica', tex: T`E_{el}=\dfrac{k\,x^2}{2}`, nota: 'Arco e flecha, mola, estilingue.' },
      { nome: 'Conservação (sem atrito)', tex: T`E_m=E_c+E_p=\text{constante}`, nota: 'Com atrito, parte vira calor.' },
      { nome: 'Potência', tex: T`P=\dfrac{\tau}{\Delta t}=F\,v`, nota: '1 cv ≈ 735 W.' },
      { nome: 'Rendimento', tex: T`\eta=\dfrac{P_{\text{útil}}}{P_{\text{total}}}`, nota: 'Sempre menor que 100%.' },
    ],
    pegadinhas: [
      'kWh é unidade de ENERGIA (potência × tempo), não de potência.',
      'A energia nunca “some”: com atrito ela vira energia térmica (calor).',
      'Rendimento maior que 100% não existe. Se deu, a conta está errada.',
      'Hidrelétrica: Ep da água → Ec → rotação da turbina → energia elétrica.',
    ],
    questao: {
      enunciado:
        'Um carrinho de montanha-russa parte do repouso de um ponto a 20 m de altura. Desprezando o atrito e adotando g = 10 m/s², a velocidade do carrinho ao passar por um ponto a 5 m de altura é, aproximadamente:',
      opcoes: ['10 m/s', '14 m/s', '17 m/s', '20 m/s', '30 m/s'],
      correta: 2,
      passos: [
        'Sem atrito, Em se conserva: m·g·h₁ = m·g·h₂ + m·v²/2.',
        'A massa corta: v² = 2·g·(h₁ − h₂) = 2 · 10 · 15 = 300.',
        'v = √300 ≈ 17,3 m/s. Só importa a diferença de altura, não o formato da pista.',
      ],
    },
  },
  {
    id: 'impulso',
    num: '04',
    titulo: 'Impulso e Quantidade de Movimento',
    apelido: 'Batidas, airbags e chutes',
    cor: '#2f7d5b',
    freq: 'média',
    porque:
      'É a física das colisões: por que o airbag salva vidas, por que o foguete sobe no vácuo e por que o goleiro recua a mão ao agarrar a bola. A ideia é uma só: variar a quantidade de movimento exige impulso.',
    cotidiano: ['Airbag, cinto de segurança e capacete', 'Colisões de carros e bolas de sinuca', 'Foguetes e recuo de arma'],
    formulas: [
      { nome: 'Quantidade de movimento', tex: T`Q=m\,v`, nota: 'É um vetor: tem direção e sentido.' },
      { nome: 'Impulso', tex: T`I=F\,\Delta t`, nota: 'Área sob o gráfico F×t.' },
      { nome: 'Teorema do impulso', tex: T`I=\Delta Q=m\,v-m\,v_0`, nota: 'Mesmo ΔQ: se Δt cresce, F cai.' },
      { nome: 'Conservação', tex: T`Q_{antes}=Q_{depois}`, nota: 'Vale em sistema isolado.' },
      { nome: 'Colisão perfeitamente inelástica', tex: T`m_1v_1+m_2v_2=(m_1+m_2)\,V`, nota: 'Os corpos saem juntos.' },
    ],
    pegadinhas: [
      'Em colisão isolada, Q sempre se conserva. A energia cinética só se conserva na elástica.',
      'Airbag, colchão e flexão do joelho aumentam Δt para diminuir a força média.',
      'Q é vetor: velocidades em sentidos opostos têm sinais opostos.',
    ],
    questao: {
      enunciado:
        'Em um teste de colisão, o airbag aumenta o tempo de parada de um ocupante de 0,1 s para 0,4 s, para a mesma velocidade inicial. Em relação à situação sem airbag, a força média sobre o ocupante:',
      opcoes: ['permanece a mesma', 'é reduzida à metade', 'é reduzida a um quarto', 'dobra', 'quadruplica'],
      correta: 2,
      passos: [
        'O ocupante perde toda a Q: o impulso I = ΔQ é o mesmo nos dois casos.',
        'F·Δt = constante, logo F é inversamente proporcional a Δt.',
        'Δt ficou 4 vezes maior, então F ficou 4 vezes menor (um quarto).',
      ],
    },
  },
  {
    id: 'gravitacao',
    num: '05',
    titulo: 'Gravitação Universal',
    apelido: 'Do Pão de Açúcar à Lua',
    cor: '#3a4a63',
    freq: 'média',
    porque:
      'A mesma força que derruba a bola de futebol mantém a Lua em órbita e os satélites de GPS funcionando. O ENEM gosta de perguntar por que astronautas flutuam e como o período de um planeta depende da distância ao Sol.',
    cotidiano: ['Marés (atração da Lua e do Sol)', 'Satélites de GPS e de TV', 'Estações espaciais e “falta de peso”'],
    formulas: [
      { nome: 'Lei da gravitação', tex: T`F=\dfrac{G\,M\,m}{d^2}`, nota: 'Dobrou a distância: força cai a 1/4.' },
      { nome: 'Gravidade na superfície', tex: T`g=\dfrac{G\,M}{R^2}`, nota: 'Na Terra, g ≈ 10 m/s²; na Lua, ≈ 1,6.' },
      { nome: 'Velocidade orbital', tex: T`v=\sqrt{\dfrac{G\,M}{r}}`, nota: 'Não depende da massa do satélite.' },
      { nome: '3ª Lei de Kepler', tex: T`\dfrac{T^2}{R^3}=\text{constante}`, nota: 'Planeta mais distante tem “ano” mais longo.' },
    ],
    pegadinhas: [
      'Astronauta na estação NÃO está sem gravidade (lá é ~90% da gravidade da superfície). Ele flutua porque está em queda livre contínua.',
      '2ª Lei de Kepler: perto do Sol o planeta é mais rápido (áreas iguais em tempos iguais).',
      'A órbita dos planetas é uma elipse com o Sol em um dos focos, não no centro.',
      'Massa é a mesma em qualquer lugar; peso muda com a gravidade local.',
    ],
    questao: {
      enunciado:
        'Um satélite em órbita sofre uma força gravitacional de módulo F exercida pela Terra. Se ele for levado para uma órbita com o dobro da distância ao centro da Terra, o módulo da força gravitacional passará a ser:',
      opcoes: ['F/4', 'F/2', 'F', '2F', '4F'],
      correta: 0,
      passos: [
        'A força gravitacional é inversamente proporcional ao quadrado da distância: F = G·M·m/d².',
        'Com d′ = 2d: F′ = G·M·m/(2d)² = G·M·m/(4d²) = F/4.',
        'Regra de bolso: “distância ao quadrado” no denominador, então dobrar vira dividir por 4.',
      ],
    },
  },
  {
    id: 'estatica',
    num: '06',
    titulo: 'Estática e Alavancas',
    apelido: 'Gangorras, chaves e tesouras',
    cor: '#8a5aa8',
    freq: 'média',
    porque:
      'Quando o assunto é abrir uma porca emperrada, levantar peso com carrinho de mão ou equilibrar uma gangorra, quem manda é o torque. Quanto maior o braço, menos força você precisa.',
    cotidiano: ['Chave de roda, alicate e abridor de garrafa', 'Carrinho de mão e gangorra', 'Equilíbrio de prédios, pontes e prateleiras'],
    formulas: [
      { nome: 'Torque (momento)', tex: T`M=F\cdot d`, nota: 'd é a distância PERPENDICULAR à força.' },
      { nome: 'Equilíbrio de translação', tex: T`\sum \vec F=0`, nota: 'As forças se cancelam.' },
      { nome: 'Equilíbrio de rotação', tex: T`\sum M_{horário}=\sum M_{anti-horário}`, nota: 'Os torques se cancelam.' },
      { nome: 'Alavanca', tex: T`F_p\,d_p=F_r\,d_r`, nota: 'Potente × braço = resistente × braço.' },
      { nome: 'Pressão', tex: T`p=\dfrac{F}{A}`, nota: 'Faca afiada: A pequena, p enorme.' },
    ],
    pegadinhas: [
      'Alavanca não “cria” energia: ganha-se força perdendo deslocamento.',
      'Braço é a distância ao eixo, medida perpendicular à força. Se a força passa pelo eixo, torque zero.',
      'Interfixa (tesoura), inter-resistente (carrinho de mão), interpotente (pinça): o que muda é onde está o apoio.',
    ],
    questao: {
      enunciado:
        'Para soltar uma porca de uma roda, é necessário aplicar um torque de 120 N·m. Usando uma chave de roda de 0,4 m de comprimento, com a força aplicada perpendicularmente na extremidade, a força mínima necessária é de:',
      opcoes: ['48 N', '120 N', '300 N', '480 N', '3000 N'],
      correta: 2,
      passos: [
        'Torque M = F · d, então F = M / d.',
        'F = 120 ÷ 0,4 = 300 N.',
        'Chave maior (d maior) pede força menor. É por isso que o pé de cabra e o “tubão” ajudam tanto.',
      ],
    },
  },
]
