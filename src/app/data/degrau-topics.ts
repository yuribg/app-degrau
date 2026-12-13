export interface DegrauBlock {
  kind: 'paragraph' | 'quote' | 'list' | 'label';
  text?: string;
  items?: string[];
}

export interface DegrauSection {
  heading?: string;
  blocks: DegrauBlock[];
}

export interface DegrauTopic {
  id: string;
  title: string;
  summary: string;
  sections: DegrauSection[];
}

export const DEGRAU_TOPICS: DegrauTopic[] = [
  {
    id: '1',
    title: 'Varrer por dentro',
    summary: 'Exame da personalidade e dos nós de experiência decisiva.',
    sections: [
      {
        blocks: [
          {
            kind: 'paragraph',
            text: 'Exame da personalidade para descobrimento dos “nós de experiência decisiva” buscando as causas que o geraram e as fórmulas para varrê-los. Tema de trabalho e meditação semanal.',
          },
          { kind: 'label', text: '(eleger 2 nós para trabalhar).' },
        ],
      },
    ],
  },
  {
    id: '2',
    title: 'As Leis da Matéria',
    summary: 'Instintos, mudanças e a consciência de unidade e perdurabilidade.',
    sections: [
      { blocks: [{ kind: 'label', text: '(tema de trabalho e meditação semanal)' }] },
      {
        heading: '2.1. Comentários sobre os exercícios para controlar o instinto de conservação da vida.',
        blocks: [],
      },
      {
        heading: '2.2. Comentários sobre os exercícios para controlar o instinto de procriação.',
        blocks: [
          {
            kind: 'quote',
            text: '“Os corpos necessitam multiplicar-se, e essa necessidade é a que move os instintos sexuais. Os sentidos estão a meio caminho entre os instintos e os sentimentos e têm de responder aos segundos antes que aos primeiros. Evitar a sensualidade sem amor, que obedece ao puro instinto sem a elevação indispensável do sentimento.”',
          },
        ],
      },
      {
        heading: '2.3. Assimilação de mudanças sem perder a consciência de unidade e perdurabilidade.',
        blocks: [
          { kind: 'label', text: 'Tema de trabalho diário.' },
          {
            kind: 'list',
            items: [
              'Crescimento (maturidade, sem perder a juventude)',
              'saúde (sem preocupação hipocondríaca)',
              'ânimo (sem cair na depressão)',
              'humor (sem cair na ira)',
              'ideias (evolução, sem cair na dúvida ou variabilidade inconsciente)',
              'sentimentos (aprofundá-los, sem cair na superficialidade)',
            ],
          },
          {
            kind: 'list',
            items: [
              'Observar as reações do étero-físico diante dos diferentes ciclos: frio e calor, luz e obscuridade, chuva e sol, lua cheia e nova.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: '3',
    title: 'Trabalho ordenado e eficaz',
    summary: 'Exercícios práticos gerais, diários, semanais e constantes.',
    sections: [
      {
        blocks: [
          {
            kind: 'paragraph',
            text: 'Comentários sobre os “exercícios práticos gerais”, exercícios previstos para execução diária, semanal e constantemente.',
          },
          { kind: 'label', text: 'Exercícios práticos gerais:' },
          {
            kind: 'list',
            items: [
              'Realizar todos os dias um trabalho útil, interno ou externo',
              'Terminar todos os trabalhos que se começam',
              'Pôr e cumprir prazos fixos para os trabalhos mais longos',
              'Terminar todos os trabalhos o quanto antes e bem',
              'Fazer sempre os trabalhos o melhor possível',
              'Começar pelos trabalhos mais desagradáveis e tediosos, deixar para o final os que mais nos agradam',
              'Não depender dos demais.',
            ],
          },
          { kind: 'label', text: 'Exercícios diários:' },
          {
            kind: 'list',
            items: [
              'Comentários sobre o trabalho diário e semanal de ordem e limpeza',
              'Ordenação e limpeza de objetos de uso pessoal e acropolitano',
              'Ordenação e limpeza de gavetas e roupas',
              'Ordenação de boletins e revistas, Ordenação de livros',
              'Ordenação de discos, fitas, etc.',
              'Exame de minha casa',
              'Exame de secretarias',
              'Exame de Força Viva',
              'Exame da Escola em geral',
              'Ordenação de apontamentos e cadernos de classe',
              'Procedimentos constantes.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: '4',
    title: 'Economia de tempo e energia',
    summary: 'Práticas semanais de atenção ao tempo, à energia e aos recursos.',
    sections: [
      {
        heading: '4.1. Comentários sobre a execução das atividades previstas para o controle do tempo e da energia.',
        blocks: [
          { kind: 'label', text: 'Práticas semanais:' },
          {
            kind: 'list',
            items: [
              'Não prometer mais do que possa fazer, mas prometer mais do que consideras o limite de tuas possibilidades analisadas com teu kama-manas',
              'Medir o tempo, usá-lo conscientemente, não o desperdiçar, nem se apressar',
              'Reservar tempo para todas as coisas (comer, banho, descanso, estudo, etc.)',
              'Viver observando e aprendendo o que passa ao seu redor',
              'Viver observando-te (corrija-te frequentemente, sem cair na vaidade ou na infravalorização).',
            ],
          },
          { kind: 'label', text: 'Economia (linhas gerais):' },
          {
            kind: 'list',
            items: [
              'Não comprar mais que necessita',
              'Não tirar o que serve, mas não acumular desperdícios',
              'Não esbanjar materiais de uso e de trabalho',
              'Não esbanjar dinheiro',
              'Economizar todas as semanas uma quantidade pequena de dinheiro',
              'Presentear a Escola todos os meses.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: '5',
    title: 'Os Vícios',
    summary: 'Exercícios diários para observar e superar hábitos.',
    sections: [
      {
        heading: '5.1. Comentários sobre os exercícios diários para superar a preguiça:',
        blocks: [
          {
            kind: 'list',
            items: [
              'Levantar-se da cama imediatamente ao despertar',
              'Calcular as horas de descanso sem adulterá-las ou prolongá-las desnecessariamente.',
            ],
          },
        ],
      },
      {
        heading: '5.2. Comentários sobre os exercícios diários para superar a gula:',
        blocks: [
          {
            kind: 'list',
            items: [
              'Não comer até sentir-se cheio demais',
              'Não comer o que faz mal',
              'Comer ou beber segundo meu próprio critério',
              'Evitar comidas muito condimentadas e carnes em excesso',
              'Controlar a ânsia de comer fora de hora',
              'Ser moderado e cuidadoso ao comer.',
            ],
          },
        ],
      },
      {
        heading: '5.3. Comentários sobre os exercícios diários para superar a luxúria:',
        blocks: [
          {
            kind: 'list',
            items: [
              'Evitar a ânsia psicológica de sexo e sensualidade sem amor',
              'Praticar uma semana de castidade absoluta todo mês',
              'Controlar com a mente os impulsos instintivos. Aprender a olhar seres humanos e não corpos',
              'Controlar a mente com a vontade e, se possível, controlar até os sonhos, despertando cada vez que eles contradisserem a nossa vontade.',
            ],
          },
        ],
      },
      {
        heading: '5.4. Comentários sobre os exercícios para controlar o fumo e o álcool:',
        blocks: [
          { kind: 'label', text: 'Álcool:' },
          {
            kind: 'list',
            items: [
              'Não beber mais que dois copos de vinho nas refeições',
              'Não beber fora das refeições',
              'Não beber por compromisso social, para esquecer, para dormir ou por costume',
              'Ficar um dia sem beber a bebida ao qual está mais acostumado.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: '6',
    title: 'As virtudes (perseverança e constância)',
    summary: 'Cultivo da perseverança, da constância e da frequência no diário.',
    sections: [
      {
        blocks: [
          {
            kind: 'paragraph',
            text: 'Comentários sobre os exercícios para conquistar a perseverança e a constância.',
          },
          { kind: 'label', text: 'Lema: A paciência é uma forma de fé.' },
          {
            kind: 'list',
            items: [
              'Perseverança: capacidade de repetir as coisas sem rotina, mas com a satisfação que temos quando nos aperfeiçoamos.',
              'Constância: estado da alma que faz com que ela seja mais instável, mais permanente. É manter a consciência mais elevada.',
            ],
          },
          {
            kind: 'paragraph',
            text: 'Comentários sobre a Frequência e pontualidade no envio das cartas de degrau:',
          },
          {
            kind: 'paragraph',
            text: 'Frequência na elaboração do diário pessoal de experiências.',
          },
          {
            kind: 'list',
            items: [
              'Começar novamente um trabalho se este foi iniciado mal',
              'Repetir as coisas com o afã de perfeição e não pelo simples fato de repeti-las',
              'Fazer tarefas repetidas com sentimento de que se está subindo, a cada vez, um degrau',
              'Não esperar mais que a satisfação do dever cumprido',
              'Saber atuar e saber quando é o momento de agir',
              'Vencer as dificuldades com perseverança.',
            ],
          },
        ],
      },
    ],
  },
];
