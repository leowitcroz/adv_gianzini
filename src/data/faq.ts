// Dúvidas Frequentes: abas e perguntas.
// Conteúdo extraído do site original (gianezini.adv.br).
// As respostas aceitam <p>, <b> e <br> (conteúdo fixo, renderizado com v-html).

export interface FaqItem {
  question: string
  answer: string
}

export interface FaqTab {
  id: string
  label: string
  items: FaqItem[]
}

export const faqTabs: FaqTab[] = [
  {
    id: 'pcd',
    label: "DIREITO DOS AUTISTAS E DAS PESSOAS COM DEFICIÊNCIA",
    items: [
      {
        question: "“Doutor, é verdade que quem é deficiente tem uma lei?”",
        answer:
          "<p>Sim. No Brasil, a definição de PCD é dada pela Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), também conhecida como Estatuto da Pessoa com Deficiência.</p><p>Essa lei estabelece uma especial proteção e prevê direitos especiais às pessoas com deficiência</p>",
      },
      {
        question: "“Doutor, meu filho tem Epilepsia. Ele pode ter acesso ao BENEFÍCIO BPC/LOAS?”",
        answer:
          "<p>Pode ter direito sim. Não só pessoas com Epilepsia, mas aquelas com Autismo ou que tenha alguma deficiência de natureza <b>física</b> (como amputações, paralisias, sequelas de poliomielite); <b>intelectual</b> (como a síndrome de Down); <b>visual</b> (como cegueira ou baixa visão), <b>auditiva</b> (como surdez total ou parcial), <b>ou múltipla</b> (combinação de duas ou mais deficiências) de caráter permanente.<br />No entanto, para requerer esse direito é necessário apresentar alguns documentos como laudos médicos e comprovar gastos.</p>",
      },
      {
        question: "“Doutor, meu filho tem Autismo, ele tem direito ao BPC/LOAS?”",
        answer:
          "<p>Pode ter direito sim. Isso se dá pelo fato de a lei Berenice Piana (Lei nº 12.764, de 2012) que institui a Política Nacional de Proteção dos Direitos da Pessoa com Transtorno do Espectro Autista, <b>é considerada pessoa com deficiência, para todos os efeitos legais.</b></p>",
      },
      {
        question: "“Doutor, posso pedir a aposentadoria do meu filho porque ele é deficiente?”",
        answer:
          "<p>A pessoa com deficiência pode ter direito à aposentadoria. No entanto, o caso deve ser analisado com cuidado, pois o processo de requerimento de aposentadoria especial requer a apresentação de uma série de documentos de comprovação.</p>",
      },
      {
        question: "“Doutor, tive o pedido de BPC/LOAS negado, o que eu faço?”",
        answer:
          "<p>O seu caso ainda não está perdido! Se você teve o pedido do benefício BPC negado, procure um advogado especialista para verificar a possibilidade de apresentar recurso junto ao INSS ou ao Judiciário.</p>",
      },
      {
        question: "“Doutor, quais os direitos que um Autista tem?”",
        answer:
          "<p>Além de todos os direitos e garantias fundamentais garantidos na Constituição Federal, podemos destacar: Aposentadoria da PcD, Auxílio-doença, auxílio-acidente e pensão por morte, Benefício de Prestação Continuada (BPC/LOAS), Medicamentos, terapias e tratamentos negados, Ações contra planos de saúde e SUS, Acessibilidade em transporte, prédios e condomínios, Direito às cotas no ensino superior e SISU, Atendimento educacional especializado, Defesa em negativa de matrícula e inclusão escolar, Interdição e curatela, Nomeação e substituição de curador, Tomada de decisão apoiada, Compra de carro PcD com isenção de impostos (IPI, IOF, ICMS, IPVA), CNH especial e venda de veículo PcD, Isenção de Imposto de Renda por doença grave.</p>",
      },
    ],
  },
  {
    id: 'contratos',
    label: "CONTRATOS",
    items: [
      {
        question: "“Doutor, tenho um documento assinado pelo meu cliente, podemos cobrar ele judicialmente?”",
        answer:
          "<p>Depende! Para que um contrato seja considerado um título de cobrança, ou seja, um título executivo extrajudicial ou judicial, este documento deve, obrigatoriamente, possuir requisitos materiais e requisitos de forma determinados em lei.</p>",
      },
      {
        question: "“Doutor, posso emprestar dinheiro para um amigo e cobrar juros?”",
        answer:
          "<p>Pode. o Empréstimo deve ser formalizado e documentado, sobretudo de forma clara.</p><p>No entanto, deve-se atentar à Lei 1.521/51 (Lei da usura) que proíbe a cobrança de juros acima do previsto em lei, sob pena de se enquadrar em “agiotagem”.</p><p>De acordo com o Art. 4º a Lei da Usura agiotagem é considerado crime com Pena – detenção, de 6 (seis) meses a 2 (dois) anos mais multa.</p>",
      },
      {
        question: "“Doutor, eu fiz uma locação “de boca” com minha amiga, isso é válido, como posso regularizar?”",
        answer:
          "<p>Sim e DEVE regularizar o quanto antes para que, futuramente, como no caso acima, você tenha possibilidade de cobrar os débitos e eventuais avarias judicialmente. Lembre-se que o contrato deve estar delineado ao seu caso! Evite surpresas desagradáveis e invista, preventivamente, em um bom contrato.</p>",
      },
    ],
  },
  {
    id: 'imobiliario',
    label: "DIREITO IMOBILIÁRIO",
    items: [
      {
        question: "“Doutor, minha inquilina não paga o aluguel e está atrasando o condomínio, posso entrar e colocar ela pra fora?”",
        answer:
          "<p>Não! Despejar um inquilino pela falta de pagamento não é tão simples quanto parece.</p><p>Por mais que você esteja tendo problemas, você não pode, simplesmente, retirar a inquilina. Isso se dá, porque, mesmo nessa situação a inquilina possui direitos, que se violados, possivelmente ensejará em uma demanda de reparação de danos morais.</p><p>O importante em uma relação locatícia é ter um contrato bem delineado à situação que seja equilibrado para as partes.Por esse motivo a atuação consultiva e preventiva oferece uma redução de riscos.</p><p>Já recebemos clientes aqui no escritório que, por não terem um contrato delineado, não conseguiram cobrar judicialmente o inquilino.</p>",
      },
      {
        question: "“Doutor, eu fiz uma locação “de boca” com minha amiga, isso é válido, como posso regularizar?”",
        answer:
          "<p>Sim e DEVE regularizar o quanto antes para que, futuramente, como no caso acima, você tenha possibilidade de cobrar os débitos e eventuais avarias judicialmente. Lembre-se que o contrato deve estar delineado ao seu caso! Evite surpresas desagradáveis e invista, preventivamente, em um bom contrato.</p>",
      },
      {
        question: "“Doutor, o imóvel que eu aluguei está com vários problemas, posso reclamar com a imobiliária e sair do imóvel para depois discutir o contrato?”",
        answer:
          "<p>Esse não é o melhor caminho! O ideal é procurar assessoria jurídica imobiliária para que você possa discutir esse contrato você estando ainda dentro do imóvel.</p><p>Importante verificar as cláusulas penais do contrato de locação, pois o contrato está para ambas as partes. Jamais descumpra o contrato.</p>",
      },
      {
        question: "“Doutor, o que é usucapião?”",
        answer:
          "<p>A usucapião é um meio pelo qual a propriedade pode ser adquirida através do uso contínuo (posse) ao longo do tempo. A pessoa que irá requerer a propriedade por usucapião terá de, obrigatoriamente, atender e comprovar minimamente o seguinte:</p><p>1 – tempo de posse de, no mínimo, 3 anos;</p><p>2 – ter a intenção e agir como se fosse o dono do imóvel, o que chamamos no direito de “animus domini”; e</p><p>3 – ter a posse mansa, pacífica e ininterrupta, ou seja, não ter a sua posse contestada ou interrompida por algum ato ou fato</p>",
      },
      {
        question: "“Doutor, tô no imóvel há mais de 5 anos. Posso entrar com Usucapião?”",
        answer:
          "<p>Pode! Mas será necessário um grande conjunto de provas, testemunhas, documentos, atas notariais para comprovar a posse. É um processo delicado que pode correr no Cartório de Registro de Imóveis ou no Judiciário. Há substanciais diferenças quanto a valores e ao tempo das tramitações a depender de onde o processo está correndo.</p>",
      },
      {
        question: "“Doutor, o que é melhor: Usucapião Judicial ou Extrajudicial?”",
        answer:
          "<p>Essa foi uma ótima pergunta realizada pelo nosso cliente, mas não é apenas uma escolha!</p><p>A análise aprofundada realizada por profissional que conhece a fundo os detalhes do direito imobiliário e trâmites de cartório fará a diferença no tempo de tramitação do processo e, consequentemente, no bolso do cliente.</p><p>Já atendemos casos que ao analisar o procedimento de usucapião realizado, foi constatado que poderia ter havido uma economia de, no mínimo, 2% do valor do imóvel.</p>",
      },
    ],
  },
  {
    id: 'inventario',
    label: "DIREITO SUCESSÓRIO – INVENTÁRIO",
    items: [
      {
        question: "“Doutor, podemos fazer inventário no Cartório mesmo que um irmão meu não queira assinar?”",
        answer:
          "<p>Não. O processo de inventário em Cartório só pode ser feito se os herdeiros estiverem de acordo, ou seja que todos os herdeiros assinem o inventário.</p><p>Caso um dos herdeiros não aceite, por algum motivo, o inventário terá de ser aberto no Judiciário.</p><p>Antes da abertura do inventário, é indispensável a reunião com todos os herdeiros para explicações minuciosas sobre os procedimentos, documentos e prazos. A transparência é a pedra angular do processo de inventário.</p>",
      },
      {
        question: "“Doutor, meus pais faleceram recentemente. Tenho outros dois irmãos que moram fora. Tem como fazer inventário dos bens deixados pelos meus pais, mesmo os meus irmãos morando fora?”",
        answer:
          "<p>Sim. O inventário pode ser aberto, independentemente do país de residência dos herdeiros. Hoje, com a tecnologia, temos várias possibilidades de assinatura e de representação das pessoas que não podem estar fisicamente presentes no cartório.</p>",
      },
      {
        question: "“Doutor, após finalizar o inventário, descobrimos que meu pai deixou uma casa no litoral. E agora, o que posso fazer?”",
        answer:
          "<p>Nesse caso, como já foi aberto o inventário, será necessário realizar a sobrepartilha. É como se fosse a continuação do inventário e deve atender a requisitos legais e à forma de Escritura Pública lavrada em Cartório. Após isso, ha outros procedimentos de registro de propriedade. Lembre-se: “quem não registra, não é dono”.</p>",
      },
      {
        question: "“Doutor, meus pais faleceram há anos e não fizemos o inventário. Éramos em 3 herdeiros, mas meus 2 irmãos faleceram há algum tempo. Nesse caso, eu fico com a parte deles?”",
        answer:
          "<p>Não necessariamente. A herança obedece uma ordem sucessória de herdeiros estabelecida em lei. Nesse caso tem de ser analisado o contexto familiar para verificar quais as classes de herdeiros que existem e identificar qual é a classe mais próxima e, depois, identificar o quinhão, ou seja, a porcentagem que cada herdeiro irá receber.</p>",
      },
    ],
  },
]
