// Configuração de marca e conteúdo do assistente — segura para o cliente.
// (O prompt de sistema fica no servidor, em api/_lib/prompt.js.)

export const BRAND = {
  title: 'Assistente da Ordem DeMolay',
  subtitle: 'Dúvidas de pais, responsáveis e interessados',
  officialUrl: 'https://www.demolay.org.br/',
};

export const WELCOME_MESSAGE =
  'Olá! 👋 Sou o assistente da Ordem DeMolay e estou aqui para esclarecer as dúvidas de pais, responsáveis e interessados.\n\nPode perguntar à vontade — ou toque em uma das perguntas abaixo para começar.';

export const QUICK_QUESTIONS = [
  'O que é a Ordem DeMolay?',
  'Que idade meu filho precisa ter?',
  'É uma religião ou seita?',
  'Tem ligação com a Maçonaria?',
  'Quais valores são ensinados?',
  'É um ambiente seguro para meu filho?',
  'Quanto custa para participar?',
  'Como meu filho pode ingressar?',
];

export const ERROR_MESSAGE =
  'Não consegui buscar a resposta agora. Verifique a conexão e tente novamente.';