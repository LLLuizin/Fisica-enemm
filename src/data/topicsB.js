// Fluidos, calor, ondas, luz, eletricidade e física moderna.
const T = String.raw

export const topicsB = [
  {
    id: 'hidro',
    num: '07',
    titulo: 'Hidrostática',
    apelido: 'Por que o navio de aço boia',
    cor: '#2a7f9e',
    freq: 'média',
    porque:
      'Explica por que o iceberg boia, o mergulhador sente pressão no ouvido, o submarino afunda e sobe, e como o macaco hidráulico levanta um carro com a força de um braço.',
    cotidiano: ['Navios, boias e submarinos', 'Mergulho e caixa d’água', 'Freio hidráulico e elevador de oficina'],
    formulas: [
      { nome: 'Densidade', tex: T`\rho=\dfrac{m}{V}`, nota: '1 g/cm³ = 1000 kg/m³; 1 L = 10⁻³ m³.' },
      { nome: 'Pressão', tex: T`p=\dfrac{F}{A}`, nota: '1 atm ≈ 10⁵ Pa.' },
      { nome: 'Teorema de Stevin', tex: T`p=p_0+\rho\,g\,h`, nota: 'A cada 10 m de água, +1 atm.' },
      { nome: 'Princípio de Pascal', tex: T`\dfrac{F_1}{A_1}=\dfrac{F_2}{A_2}`, nota: 'Prensa e freio hidráulico.' },
      { nome: 'Empuxo (Arquimedes)', tex: T`E=\rho_{líq}\,V_{sub}\,g`, nota: 'Peso do líquido deslocado.' },
      { nome: 'Flutuação', tex: T`E=P\;\Rightarrow\;\dfrac{V_{sub}}{V}=\dfrac{\rho_{obj}}{\rho_{líq}}`, nota: 'Flutua se ρ_obj < ρ_líq.' },
    ],
    pegadinhas: [
      'A pressão depende da profundidade, NÃO do formato do recipiente nem da quantidade total de água.',
      'Navio de aço flutua porque a densidade MÉDIA (com todo o ar dentro) é menor que a da água.',
      'Empuxo não depende do peso do objeto, só do volume submerso e da densidade do líquido.',
      'Água do mar é mais densa: o mesmo barco afunda menos nela.',
    ],
    questao: {
      enunciado:
        'Um bloco de madeira com densidade de 800 kg/m³ é colocado para flutuar em água pura (densidade 1000 kg/m³). A fração do volume do bloco que fica submersa é de:',
      opcoes: ['20%', '40%', '60%', '80%', '100%'],
      correta: 3,
      passos: [
        'Flutuando em equilíbrio: empuxo = peso.',
        'ρ_água · V_sub · g = ρ_bloco · V · g, então V_sub / V = ρ_bloco / ρ_água.',
        'V_sub / V = 800 / 1000 = 0,8, ou seja, 80%.',
      ],
    },
  },
  {
    id: 'termologia',
    num: '08',
    titulo: 'Termologia e Termodinâmica',
    apelido: 'Calor, temperatura e máquinas',
    cor: '#d94f30',
    freq: 'alta',
    porque:
      'Do café esfriando à garrafa térmica, do aquecimento global às usinas termelétricas: tudo é troca de calor. O ENEM adora calorimetria, dilatação, transmissão de calor e rendimento de máquinas.',
    cotidiano: ['Garrafa térmica, isopor e roupas de frio', 'Geladeira, ar-condicionado e motor do carro', 'Efeito estufa e aquecimento global'],
    formulas: [
      { nome: 'Escalas de temperatura', tex: T`T_K=T_C+273,\quad \dfrac{T_C}{5}=\dfrac{T_F-32}{9}`, nota: 'Em gases, SEMPRE em kelvin.' },
      { nome: 'Calor sensível', tex: T`Q=m\,c\,\Delta T`, nota: 'Água: c = 1 cal/g·°C.' },
      { nome: 'Calor latente', tex: T`Q=m\,L`, nota: 'Mudança de estado: temperatura não varia.' },
      { nome: 'Dilatação linear', tex: T`\Delta L=L_0\,\alpha\,\Delta T`, nota: 'Trilhos, pontes e juntas de dilatação.' },
      { nome: 'Gás ideal', tex: T`p\,V=n\,R\,T,\quad \dfrac{p_1V_1}{T_1}=\dfrac{p_2V_2}{T_2}`, nota: 'Panela de pressão: V fixo, T↑ → p↑.' },
      { nome: '1ª Lei da Termodinâmica', tex: T`\Delta U=Q-\tau`, nota: 'Energia se conserva.' },
      { nome: 'Rendimento de máquina térmica', tex: T`\eta=\dfrac{\tau}{Q_{quente}}=1-\dfrac{Q_{frio}}{Q_{quente}}`, nota: 'Carnot: η = 1 − T_f/T_q (kelvin).' },
      { nome: 'Condução (Fourier)', tex: T`\Phi=\dfrac{k\,A\,\Delta T}{L}`, nota: 'Isolante: k pequeno.' },
    ],
    pegadinhas: [
      'Temperatura mede agitação das partículas; calor é energia em trânsito por diferença de temperatura.',
      'Garrafa térmica: vácuo (barra condução e convecção) e paredes espelhadas (barram irradiação).',
      'Nenhuma máquina térmica tem rendimento 100%: sempre rejeita calor para a fonte fria.',
      'Em uma mudança de estado a temperatura fica constante enquanto o calor é fornecido.',
    ],
    questao: {
      enunciado:
        'Para aquecer 200 g de água de 20 °C até 70 °C, sem perdas, a quantidade de calor necessária é de (calor específico da água: 1 cal/g·°C):',
      opcoes: ['1 000 cal', '4 000 cal', '7 000 cal', '10 000 cal', '14 000 cal'],
      correta: 3,
      passos: [
        'Calor sensível: Q = m · c · ΔT.',
        'ΔT = 70 − 20 = 50 °C, então Q = 200 · 1 · 50.',
        'Q = 10 000 cal (10 kcal). Se pedissem em joules: 10 000 · 4,18 ≈ 41 800 J.',
      ],
    },
  },
  {
    id: 'ondas',
    num: '09',
    titulo: 'Ondulatória e Acústica',
    apelido: 'Som, ondas e o espectro',
    cor: '#2f7d5b',
    freq: 'alta',
    porque:
      'Música, celular, wi-fi, micro-ondas, ultrassom da gravidez, terremoto e sirene de ambulância são ondas. O ENEM cobra v = λf, os tipos de onda, os fenômenos (reflexão, difração, interferência, Doppler) e o espectro eletromagnético.',
    cotidiano: ['Música: altura, intensidade e timbre', 'Ambulância (Doppler) e sonar', 'Rádio, wi-fi, micro-ondas e raios X'],
    formulas: [
      { nome: 'Equação fundamental', tex: T`v=\lambda\,f,\qquad f=\dfrac{1}{T}`, nota: 'Mudou de meio: f fica, v e λ mudam.' },
      { nome: 'Velocidades de referência', tex: T`v_{som}\approx 340\ \text{m/s},\quad c=3\times10^{8}\ \text{m/s}`, nota: 'Som precisa de meio; luz não.' },
      { nome: 'Efeito Doppler', tex: T`f'=f\,\dfrac{v\pm v_o}{v\mp v_f}`, nota: 'Aproximação: som mais agudo.' },
      { nome: 'Ondas estacionárias (corda)', tex: T`f_n=n\,\dfrac{v}{2L}`, nota: 'Violão, violino, flauta.' },
      { nome: 'Energia do fóton', tex: T`E=h\,f`, nota: 'Mais frequência, mais energia.' },
    ],
    pegadinhas: [
      'Onda transporta energia, NÃO matéria.',
      'Altura do som = frequência (grave/agudo); intensidade = amplitude (fraco/forte); timbre = “cor” do instrumento.',
      'Espectro por energia crescente: rádio < micro-ondas < infravermelho < visível < ultravioleta < raios X < gama.',
      'A frequência de uma onda não muda ao passar de um meio para outro.',
    ],
    questao: {
      enunciado:
        'Uma nota musical de frequência 440 Hz se propaga no ar com velocidade de 340 m/s. O comprimento de onda dessa nota é, aproximadamente:',
      opcoes: ['0,35 m', '0,56 m', '0,77 m', '1,29 m', '1,50 m'],
      correta: 2,
      passos: [
        'Use v = λ · f, então λ = v / f.',
        'λ = 340 ÷ 440 ≈ 0,77 m.',
        'Conferência: nota mais aguda (f maior) tem λ menor. 440 Hz tem λ menor que 1 m, faz sentido.',
      ],
    },
  },
  {
    id: 'optica',
    num: '10',
    titulo: 'Óptica',
    apelido: 'Lentes, espelhos e a luz do dia',
    cor: '#e8a000',
    freq: 'média',
    porque:
      'Óculos, câmera do celular, lupa, fibra óptica da internet, arco-íris e miragem: tudo é luz mudando de direção. O ENEM cobra defeitos da visão, imagem em lentes e espelhos e refração.',
    cotidiano: ['Óculos, lupa e câmera do celular', 'Fibra óptica (internet)', 'Espelho do banheiro e retrovisor'],
    formulas: [
      { nome: 'Reflexão', tex: T`\theta_i=\theta_r`, nota: 'Espelho plano: imagem virtual e simétrica.' },
      { nome: 'Índice de refração', tex: T`n=\dfrac{c}{v}`, nota: 'n ≥ 1. Quanto maior, mais devagar a luz.' },
      { nome: 'Lei de Snell', tex: T`n_1\sin\theta_1=n_2\sin\theta_2`, nota: 'Vai pro meio com n maior: aproxima da normal.' },
      { nome: 'Ângulo limite', tex: T`\sin L=\dfrac{n_{menor}}{n_{maior}}`, nota: 'Acima dele: reflexão total.' },
      { nome: 'Equação de Gauss', tex: T`\dfrac{1}{f}=\dfrac{1}{p}+\dfrac{1}{p'}`, nota: 'p′ > 0: imagem real.' },
      { nome: 'Aumento linear', tex: T`A=\dfrac{i}{o}=-\dfrac{p'}{p}`, nota: 'A < 0: imagem invertida.' },
      { nome: 'Vergência (“grau”)', tex: T`V=\dfrac{1}{f}\ \text{(dioptrias)}`, nota: 'Lente divergente: V negativa.' },
    ],
    pegadinhas: [
      'Miopia: a imagem forma ANTES da retina; corrige com lente divergente (grau negativo). Hipermetropia: depois da retina; lente convergente.',
      'A cor que você vê é a cor que o objeto REFLETE; o resto é absorvido.',
      'Fibra óptica funciona por reflexão total: a luz fica presa dentro do núcleo.',
      'Lente convergente pode dar imagem real (projeção) ou virtual (lupa), depende de onde está o objeto.',
    ],
    questao: {
      enunciado:
        'Um objeto é colocado a 30 cm de uma lente convergente de distância focal 10 cm. A imagem formada está a que distância da lente?',
      opcoes: ['7,5 cm', '15 cm', '20 cm', '30 cm', '40 cm'],
      correta: 1,
      passos: [
        'Equação de Gauss: 1/f = 1/p + 1/p′ ⇒ 1/p′ = 1/10 − 1/30.',
        '1/p′ = 3/30 − 1/30 = 2/30 ⇒ p′ = 15 cm.',
        'p′ positivo: imagem real e invertida, menor que o objeto (A = −15/30 = −0,5). É o princípio da câmera.',
      ],
    },
  },
  {
    id: 'eletricidade',
    num: '11',
    titulo: 'Eletrodinâmica',
    apelido: 'Corrente, resistência e conta de luz',
    cor: '#d94f30',
    freq: 'alta',
    porque:
      'É a campeã do ENEM. Conta de luz, chuveiro elétrico, fusível, tomada de 127 V ou 220 V, lâmpadas em série ou paralelo. Quem domina Ohm, potência e kWh garante pontos todo ano.',
    cotidiano: ['Conta de luz e selo Procel', 'Chuveiro, ferro e micro-ondas', 'Disjuntor, fusível e instalação da casa'],
    formulas: [
      { nome: 'Corrente elétrica', tex: T`i=\dfrac{\Delta Q}{\Delta t},\quad Q=n\,e`, nota: 'e = 1,6 × 10⁻¹⁹ C.' },
      { nome: '1ª Lei de Ohm', tex: T`U=R\,i`, nota: 'Tensão = resistência × corrente.' },
      { nome: '2ª Lei de Ohm', tex: T`R=\rho\,\dfrac{L}{A}`, nota: 'Fio mais grosso: R menor.' },
      { nome: 'Potência elétrica', tex: T`P=U\,i=R\,i^2=\dfrac{U^2}{R}`, nota: 'Mesma U: R menor, P maior.' },
      { nome: 'Energia consumida', tex: T`E=P\,\Delta t`, nota: 'kWh = kW × h. 1 kWh = 3,6 × 10⁶ J.' },
      { nome: 'Resistores em série', tex: T`R_{eq}=R_1+R_2+\dots`, nota: 'Mesma corrente.' },
      { nome: 'Resistores em paralelo', tex: T`\dfrac{1}{R_{eq}}=\dfrac{1}{R_1}+\dfrac{1}{R_2}`, nota: 'Mesma tensão. Req < menor R.' },
      { nome: 'Efeito Joule', tex: T`Q=R\,i^2\,\Delta t`, nota: 'Chuveiro, ferro, ebulidor.' },
    ],
    pegadinhas: [
      'Chuveiro no “inverno” tem resistência MENOR (resistor mais curto): com a mesma tensão, P = U²/R aumenta.',
      'kWh é energia, não potência. Converta minutos em horas antes de multiplicar.',
      'Em casa os aparelhos estão em PARALELO: cada um recebe a mesma tensão e funciona sozinho.',
      'Fusível/disjuntor protegem contra corrente alta demais (curto ou sobrecarga), não contra tensão.',
    ],
    questao: {
      enunciado:
        'Um chuveiro elétrico de 5 500 W é utilizado durante 20 minutos por dia ao longo de 30 dias. O consumo de energia elétrica desse chuveiro no mês é de:',
      opcoes: ['18,3 kWh', '33 kWh', '55 kWh', '110 kWh', '165 kWh'],
      correta: 2,
      passos: [
        'Potência em kW: 5 500 W = 5,5 kW.',
        'Tempo total: 20 min × 30 dias = 600 min = 10 h.',
        'E = P · Δt = 5,5 · 10 = 55 kWh. Se a tarifa for ~R$ 0,90/kWh, isso dá em torno de R$ 50 só de banho.',
      ],
    },
  },
  {
    id: 'eletromag',
    num: '12',
    titulo: 'Eletromagnetismo',
    apelido: 'Ímãs, motores e usinas',
    cor: '#2a7f9e',
    freq: 'alta',
    porque:
      'Toda a eletricidade que chega na sua casa nasce de um ímã girando perto de uma bobina. Transformador do poste, carregador do celular, motor do ventilador e cartão magnético usam a mesma ideia.',
    cotidiano: ['Usinas geram energia girando ímãs', 'Transformador do poste e carregador', 'Motor, alto-falante e bússola'],
    formulas: [
      { nome: 'Força magnética numa carga', tex: T`F=q\,v\,B\sin\theta`, nota: 'Perpendicular a v: só desvia a trajetória.' },
      { nome: 'Força num fio com corrente', tex: T`F=B\,i\,L\sin\theta`, nota: 'Princípio do motor elétrico.' },
      { nome: 'Campo de um fio longo', tex: T`B=\dfrac{\mu_0\,i}{2\pi\,r}`, nota: 'Corrente cria campo magnético.' },
      { nome: 'Fluxo magnético', tex: T`\Phi=B\,A\cos\theta`, nota: 'Quantas linhas atravessam a espira.' },
      { nome: 'Lei de Faraday', tex: T`\varepsilon=-\dfrac{\Delta\Phi}{\Delta t}`, nota: 'Só há fem se o fluxo VARIA.' },
      { nome: 'Transformador ideal', tex: T`\dfrac{U_1}{U_2}=\dfrac{N_1}{N_2},\quad U_1 i_1=U_2 i_2`, nota: 'Só funciona com corrente alternada.' },
    ],
    pegadinhas: [
      'Ímã parado dentro da bobina não induz nada: tem que haver VARIAÇÃO de fluxo.',
      'Linhas de campo saem do polo norte e entram no sul; polos iguais se repelem.',
      'Transmissão em alta tensão reduz a corrente e, portanto, a perda por efeito Joule (R·i²).',
      'O polo norte da bússola aponta para o norte geográfico, que é um polo SUL magnético.',
    ],
    questao: {
      enunciado:
        'Um transformador ideal tem 2 000 espiras no primário, ligado a uma tomada de 220 V, e 100 espiras no secundário. A tensão no secundário, como em um carregador de celular, é de:',
      opcoes: ['5,5 V', '11 V', '22 V', '110 V', '4 400 V'],
      correta: 1,
      passos: [
        'Transformador: U₁/U₂ = N₁/N₂.',
        '220 / U₂ = 2000 / 100 = 20.',
        'U₂ = 220 ÷ 20 = 11 V. Menos espiras no secundário, então a tensão é abaixada.',
      ],
    },
  },
  {
    id: 'moderna',
    num: '13',
    titulo: 'Física Moderna e Radioatividade',
    apelido: 'Fótons, átomos e meia-vida',
    cor: '#8a5aa8',
    freq: 'média',
    porque:
      'Painel solar, sensor de portão automático, tomografia, usina nuclear e datação de fósseis dependem da física do século XX. O ENEM cobra o efeito fotoelétrico, o tipo de radiação e, principalmente, a meia-vida.',
    cotidiano: ['Placas solares e sensores de luz', 'Radioterapia, raio X e tomografia', 'Usina nuclear, Sol e datação por carbono-14'],
    formulas: [
      { nome: 'Energia do fóton', tex: T`E=h\,f,\quad h=6{,}6\times10^{-34}\ \text{J·s}`, nota: 'Luz violeta é mais energética que vermelha.' },
      { nome: 'Efeito fotoelétrico', tex: T`E_c=h\,f-\phi`, nota: 'Só ejeta elétron se h·f > φ.' },
      { nome: 'Massa-energia', tex: T`E=m\,c^2`, nota: 'Base da fissão e da fusão nuclear.' },
      { nome: 'Meia-vida', tex: T`N=\dfrac{N_0}{2^n},\quad n=\dfrac{t}{T_{1/2}}`, nota: 'Após n meias-vidas sobra 1/2ⁿ.' },
    ],
    pegadinhas: [
      'No efeito fotoelétrico manda a FREQUÊNCIA: luz vermelha forte pode não arrancar elétrons; UV fraca arranca.',
      'Fissão (quebra de núcleo pesado, usinas) × fusão (união de núcleos leves, Sol).',
      'Radiação alfa é barrada por uma folha de papel; gama atravessa quase tudo (exige chumbo ou concreto).',
      'Estar exposto à radiação não é o mesmo que estar contaminado (material radioativo em contato com você).',
    ],
    questao: {
      enunciado:
        'O césio-137 tem meia-vida de aproximadamente 30 anos. Após 90 anos, a fração da quantidade inicial de césio-137 que ainda não decaiu é de:',
      opcoes: ['1/2', '1/3', '1/4', '1/6', '1/8'],
      correta: 4,
      passos: [
        'Número de meias-vidas: n = 90 ÷ 30 = 3.',
        'Cada meia-vida divide por 2: 1 → 1/2 → 1/4 → 1/8.',
        'Fração restante = 1/2³ = 1/8. (Pegadinha: não é “1/3”, a queda é exponencial, não linear.)',
      ],
    },
  },
]
