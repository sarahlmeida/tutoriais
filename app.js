const TUTORIALS_WIFI = {
  samsung: {
    label: 'Versão Samsung',
    aspectRatio: '162 / 350',
    previewImage: 'assets/print-01-home.webp?v=2',
    previewAlt: 'Tela inicial do celular Samsung',
    steps: [
      {
        title: 'Primeiro passo',
        image: 'assets/print-01-home.webp?v=2',
        alt: 'Tela inicial do celular Samsung mostrando aplicativos principais',
        instructionHtml:
          'Na tela inicial de seu celular deslize seu dedo de baixo para cima para abrir a <strong>aba de aplicativos</strong>',
        finger: {
          mode: 'swipe',
          startX: '78.0%',
          startY: '60.0%',
          endX: '76.0%',
          endY: '32.0%',
        },
        highlight: null,
        tap: null,
        hotspot: { left: '0%', top: '0%', width: '100%', height: '100%' },
      },
      {
        title: 'Segundo passo',
        image: 'assets/print-02-apps.webp?v=2',
        alt: 'Aba de aplicativos com o ícone Config. destacado',
        instructionHtml:
          'Nesta aba selecione o aplicativo <strong>Config.</strong>',
        finger: {
          mode: 'tap',
          startX: '116.0%',
          startY: '50.6%',
          endX: '83.0%',
          endY: '50.2%',
        },
        highlight: {
          type: 'ellipse',
          left: '45.0%',
          top: '42.0%',
          width: '32.7%',
          height: '16.0%',
        },
        tap: { x: '56.0%', y: '50.2%' },
        hotspot: { left: '44%', top: '41%', width: '35%', height: '18%' },
      },
      {
        title: 'Terceiro passo',
        image: 'assets/print-03-config.webp?v=2',
        alt: 'Menu de Configurações com a opção Conexões destacada',
        instructionHtml:
          'Nesta aba selecione a opção <strong>Conexões</strong>',
        finger: {
          mode: 'tap',
          startX: '104.0%',
          startY: '18.1%',
          endX: '62.0%',
          endY: '17.7%',
        },
        highlight: {
          type: 'rect',
          left: '0%',
          top: '12.7%',
          width: '100%',
          height: '8.5%',
        },
        tap: { x: '35.0%', y: '17.7%' },
        hotspot: { left: '0%', top: '12%', width: '100%', height: '10%' },
      },
      {
        title: 'Quarto passo',
        image: 'assets/print-04-conexoes.webp?v=2',
        alt: 'Menu Conexões com a opção Wi-Fi destacada',
        instructionHtml:
          'Nesta aba selecione a opção <strong>Wi-Fi</strong>',
        finger: {
          mode: 'tap',
          startX: '98.0%',
          startY: '16.2%',
          endX: '54.0%',
          endY: '15.8%',
        },
        highlight: {
          type: 'rect',
          left: '0%',
          top: '11.8%',
          width: '100%',
          height: '8.5%',
        },
        tap: { x: '26.5%', y: '15.8%' },
        hotspot: { left: '0%', top: '11%', width: '100%', height: '10%' },
      },
      {
        title: 'Quinto passo',
        image: 'assets/print-05-wifi-off.webp?v=2',
        alt: 'Tela Wi-Fi desativado com botão de ativar destacado',
        instructionHtml:
          'Nesta aba selecione o símbolo acima para <strong>Ativar</strong> sua rede Wi-Fi',
        finger: {
          mode: 'tap',
          startX: '126.0%',
          startY: '16.8%',
          endX: '111.0%',
          endY: '16.5%',
        },
        highlight: {
          type: 'rect',
          left: '75.4%',
          top: '12.2%',
          width: '24.6%',
          height: '8.5%',
        },
        tap: { x: '86.0%', y: '16.5%' },
        hotspot: { left: '68%', top: '11%', width: '32%', height: '11%' },
      },
      {
        title: 'Sexto passo',
        image: 'assets/print-06-wifi-on.webp?v=2',
        alt: 'Lista de redes Wi-Fi disponíveis',
        instructionHtml:
          'Nesta aba procure o nome de sua rede Wi-Fi e selecione a mesma.<br>Caso ela não esteja disponível certifique-se de que você está próximo do seu roteador ou se ele está ligado corretamente.',
        finger: {
          mode: 'tap',
          startX: '104.0%',
          startY: '32.1%',
          endX: '60.0%',
          endY: '31.8%',
        },
        highlight: null,
        tap: { x: '32.5%', y: '31.8%' },
        hotspot: { left: '0%', top: '25%', width: '100%', height: '15%' },
      },
      {
        title: 'Sétimo passo',
        image: 'assets/print-07-senha.webp?v=2',
        alt: 'Tela para inserir a senha do Wi-Fi e tocar em Conectar',
        instructionHtml:
          'Após encontrar o nome de sua rede, escreva sua senha no campo “<strong>Insira a senha</strong>” e selecione o botão azul “<strong>Conectar</strong>”',
        finger: {
          mode: 'tap',
          startX: '112.0%',
          startY: '42.1%',
          endX: '70.0%',
          endY: '41.7%',
        },
        highlight: null,
        tap: { x: '45.0%', y: '41.7%' },
        hotspot: { left: '14%', top: '35%', width: '72%', height: '13%' },
      },
      {
        title: 'Oitavo passo',
        image: 'assets/print-08-conectado.webp?v=2',
        alt: 'Tela mostrando a rede Wi-Fi conectada',
        instructionHtml:
          'Agora seu aparelho está conectado e pronto para utilizar a internet!',
        finger: null,
        highlight: null,
        tap: null,
        hotspot: { left: '0%', top: '0%', width: '100%', height: '100%' },
      },
    ],
  },

  ios: {
    label: 'Versão iOS (iPhone)',
    aspectRatio: '161 / 350',
    previewImage: 'assets/ios-01-home.png?v=4',
    previewAlt: 'Tela inicial do iPhone',
    steps: [
      {
        title: 'Primeiro passo',
        image: 'assets/ios-01-home.png?v=4',
        alt: 'Tela inicial do iPhone com o ícone Ajustes destacado',
        instructionHtml:
          'Na tela inicial de seu celular selecione o aplicativo “<strong>Ajustes</strong>”',
        finger: {
          mode: 'tap',
          startX: '122.0%',
          startY: '73.4%',
          endX: '94.5%',
          endY: '70.0%',
        },
        highlight: {
          type: 'ellipse',
          left: '49.3%',
          top: '63.5%',
          width: '25.5%',
          height: '11.7%',
        },
        tap: { x: '62.0%', y: '69.3%' },
        hotspot: { left: '48%', top: '62%', width: '28%', height: '14%' },
      },
      {
        title: 'Segundo passo',
        image: 'assets/ios-02-ajustes.png?v=4',
        alt: 'Menu Ajustes do iPhone com a opção Wi-Fi destacada',
        instructionHtml:
          'Nesta aba selecione a opção <strong>Wi-Fi</strong>',
        finger: {
          mode: 'tap',
          startX: '116.0%',
          startY: '39.5%',
          endX: '70.0%',
          endY: '39.0%',
        },
        highlight: {
          type: 'rect',
          left: '0%',
          top: '34.3%',
          width: '100%',
          height: '8.5%',
        },
        tap: { x: '35.0%', y: '38.5%' },
        hotspot: { left: '0%', top: '33%', width: '100%', height: '10%' },
      },
      {
        title: 'Terceiro passo',
        image: 'assets/ios-03-wifi-off.png?v=4',
        alt: 'Tela Wi-Fi desativado no iPhone com o interruptor destacado',
        instructionHtml:
          'Nesta aba selecione o símbolo acima para <strong>Ativar</strong> sua rede Wi-Fi',
        finger: {
          mode: 'tap',
          startX: '125.0%',
          startY: '42.0%',
          endX: '109.0%',
          endY: '41.2%',
        },
        highlight: {
          type: 'ellipse',
          left: '72.7%',
          top: '36.6%',
          width: '18.8%',
          height: '9.1%',
        },
        tap: { x: '82.1%', y: '41.2%' },
        hotspot: { left: '70%', top: '35%', width: '26%', height: '12%' },
      },
      {
        title: 'Quarto passo',
        image: 'assets/ios-04-wifi-on.png?v=4',
        alt: 'Lista de redes Wi-Fi disponíveis no iPhone',
        instructionHtml:
          'Nesta aba procure o nome de sua rede Wi-Fi e selecione a mesma.<br>Caso ela não esteja disponível certifique-se de que você está próximo do seu roteador ou se ele está ligado corretamente.',
        finger: {
          mode: 'tap',
          startX: '116.0%',
          startY: '53.5%',
          endX: '70.5%',
          endY: '53.0%',
        },
        highlight: null,
        tap: { x: '35.0%', y: '53.0%' },
        hotspot: { left: '0%', top: '48%', width: '100%', height: '12%' },
      },
      {
        title: 'Quinto passo',
        image: 'assets/ios-05-senha.png?v=4',
        alt: 'Tela de senha da rede Wi-Fi no iPhone com o botão de feito destacado',
        instructionHtml:
          'Se esta tela aparecer, digite a senha e clique no símbolo de feito.<br>Se esta tela não aparecer, pule para a próxima etapa.',
        finger: {
          mode: 'tap',
          startX: '128.0%',
          startY: '11.5%',
          endX: '114.0%',
          endY: '10.8%',
        },
        highlight: {
          type: 'ellipse',
          left: '78.0%',
          top: '5.5%',
          width: '21.0%',
          height: '10.5%',
        },
        tap: { x: '89.5%', y: '10.8%' },
        hotspot: { left: '76%', top: '4%', width: '24%', height: '14%' },
      },
      {
        title: 'Sexto passo',
        image: 'assets/ios-06-conectado.png?v=4',
        alt: 'Tela do iPhone mostrando a rede Wi-Fi conectada',
        instructionHtml:
          'Agora seu aparelho está conectado e pronto para utilizar a internet!',
        finger: null,
        highlight: null,
        tap: null,
        hotspot: { left: '0%', top: '0%', width: '100%', height: '100%' },
      },
    ],
  },

  motorola: {
    label: 'Versão Motorola',
    aspectRatio: '157 / 350',
    previewImage: 'assets/moto-01-home.png?v=5',
    previewAlt: 'Tela inicial do celular Motorola',
    steps: [
      {
        title: 'Primeiro passo',
        image: 'assets/moto-01-home.png?v=5',
        alt: 'Tela inicial do Motorola mostrando aplicativos principais',
        instructionHtml:
          'Na tela inicial de seu celular deslize seu dedo de baixo para cima para abrir a <strong>aba de aplicativos</strong>',
        finger: {
          mode: 'swipe',
          startX: '78.0%',
          startY: '66.0%',
          endX: '78.0%',
          endY: '36.0%',
        },
        highlight: null,
        tap: null,
        hotspot: { left: '0%', top: '0%', width: '100%', height: '100%' },
      },
      {
        title: 'Segundo passo',
        image: 'assets/moto-02-apps.png?v=5',
        alt: 'Aba de aplicativos do Motorola com o ícone Configurar destacado',
        instructionHtml:
          'Nesta aba selecione o aplicativo <strong>Configurar.</strong>',
        finger: {
          mode: 'tap',
          startX: '122.0%',
          startY: '51.0%',
          endX: '83.5%',
          endY: '50.2%',
        },
        highlight: {
          type: 'ellipse',
          left: '46.2%',
          top: '43.4%',
          width: '29.4%',
          height: '12.8%',
        },
        tap: { x: '60.9%', y: '49.8%' },
        hotspot: { left: '45%', top: '42%', width: '32%', height: '15%' },
      },
      {
        title: 'Terceiro passo',
        image: 'assets/moto-03-configurar.png?v=5',
        alt: 'Menu Configurar do Motorola com a opção Rede e internet destacada',
        instructionHtml:
          'Nesta aba selecione a opção <strong>Rede e Internet.</strong>',
        finger: {
          mode: 'tap',
          startX: '116.0%',
          startY: '37.0%',
          endX: '73.0%',
          endY: '36.5%',
        },
        highlight: {
          type: 'rect',
          left: '0%',
          top: '32.0%',
          width: '100%',
          height: '8.5%',
        },
        tap: { x: '40.0%', y: '36.3%' },
        hotspot: { left: '0%', top: '31%', width: '100%', height: '10%' },
      },
      {
        title: 'Quarto passo',
        image: 'assets/moto-04-rede-internet.png?v=5',
        alt: 'Menu Rede e internet do Motorola com a opção Wi-Fi destacada',
        instructionHtml:
          'Nesta aba selecione a opção <strong>Wi-Fi</strong>',
        finger: {
          mode: 'tap',
          startX: '114.0%',
          startY: '34.5%',
          endX: '68.0%',
          endY: '34.2%',
        },
        highlight: {
          type: 'rect',
          left: '0%',
          top: '29.7%',
          width: '100%',
          height: '8.5%',
        },
        tap: { x: '35.0%', y: '34.0%' },
        hotspot: { left: '0%', top: '28%', width: '100%', height: '11%' },
      },
      {
        title: 'Quinto passo',
        image: 'assets/moto-05-wifi-off.png?v=5',
        alt: 'Tela Wi-Fi desativado no Motorola com o botão de ativar destacado',
        instructionHtml:
          'Nesta aba selecione o símbolo acima para <strong>Ativar</strong> sua rede Wi-Fi',
        finger: {
          mode: 'tap',
          startX: '126.0%',
          startY: '27.0%',
          endX: '112.0%',
          endY: '27.0%',
        },
        highlight: {
          type: 'rect',
          left: '77.7%',
          top: '22.8%',
          width: '19.9%',
          height: '8.5%',
        },
        tap: { x: '87.6%', y: '27.0%' },
        hotspot: { left: '72%', top: '21%', width: '27%', height: '12%' },
      },
      {
        title: 'Sexto passo',
        image: 'assets/moto-06-wifi-on.png?v=5',
        alt: 'Lista de redes Wi-Fi disponíveis no Motorola',
        instructionHtml:
          'Nesta aba procure o nome de sua rede Wi-Fi e selecione a mesma.<br>Caso ela não esteja disponível certifique-se de que você está próximo do seu roteador ou se ele está ligado corretamente.',
        finger: {
          mode: 'tap',
          startX: '100.0%',
          startY: '34.3%',
          endX: '58.5%',
          endY: '34.3%',
        },
        highlight: null,
        tap: { x: '31.8%', y: '34.3%' },
        hotspot: { left: '0%', top: '29%', width: '100%', height: '12%' },
      },
      {
        title: 'Sétimo passo',
        image: 'assets/moto-07-senha.png?v=5',
        alt: 'Tela para inserir a senha do Wi-Fi no Motorola e tocar em Conectar',
        instructionHtml:
          'Após encontrar o nome de sua rede, escreva sua senha no campo “<strong>Senha*</strong>” e selecione o botão azul “<strong>Conectar</strong>”',
        finger: {
          mode: 'tap',
          startX: '128.0%',
          startY: '44.6%',
          endX: '112.0%',
          endY: '44.6%',
        },
        highlight: null,
        tap: { x: '87.5%', y: '44.6%' },
        hotspot: { left: '70%', top: '39%', width: '30%', height: '12%' },
      },
      {
        title: 'Oitavo passo',
        image: 'assets/moto-08-conectado.png?v=5',
        alt: 'Tela do Motorola mostrando a rede Wi-Fi conectada',
        instructionHtml:
          'Agora seu aparelho está conectado e pronto para utilizar a internet!',
        finger: null,
        highlight: null,
        tap: null,
        hotspot: { left: '0%', top: '0%', width: '100%', height: '100%' },
      },
    ],
  },

  xiaomi: {
    label: 'Versão Xiaomi',
    aspectRatio: '158 / 350',
    previewImage: 'assets/xiaomi-01-home.png?v=5',
    previewAlt: 'Tela inicial do celular Xiaomi',
    steps: [
      {
        title: 'Primeiro passo',
        image: 'assets/xiaomi-01-home.png?v=5',
        alt: 'Tela inicial do Xiaomi com o ícone de configurações destacado',
        instructionHtml:
          'Na tela inicial de seu celular selecione o aplicativo “<strong>Ajustes</strong>”',
        finger: {
          mode: 'tap',
          startX: '112.0%',
          startY: '63.1%',
          endX: '86.0%',
          endY: '63.1%',
        },
        highlight: {
          type: 'ellipse',
          left: '49.7%',
          top: '56.8%',
          width: '26.0%',
          height: '11.7%',
        },
        tap: { x: '62.7%', y: '62.7%' },
        hotspot: { left: '48%', top: '55%', width: '28%', height: '14%' },
      },
      {
        title: 'Segundo passo',
        image: 'assets/xiaomi-02-config.png?v=5',
        alt: 'Menu Configurações do Xiaomi com a opção Wi-Fi destacada',
        instructionHtml:
          'Nesta aba selecione a opção <strong>Wi-Fi</strong>',
        finger: {
          mode: 'tap',
          startX: '118.0%',
          startY: '51.5%',
          endX: '74.5%',
          endY: '51.2%',
        },
        highlight: {
          type: 'rect',
          left: '0%',
          top: '46.2%',
          width: '100%',
          height: '8.4%',
        },
        tap: { x: '40.0%', y: '50.4%' },
        hotspot: { left: '0%', top: '45%', width: '100%', height: '11%' },
      },
      {
        title: 'Terceiro passo',
        image: 'assets/xiaomi-03-wifi-off.png?v=5',
        alt: 'Tela Wi-Fi desativado no Xiaomi com o interruptor destacado',
        instructionHtml:
          'Nesta aba selecione o símbolo acima para <strong>Ativar</strong> sua rede Wi-Fi',
        finger: {
          mode: 'tap',
          startX: '126.0%',
          startY: '21.4%',
          endX: '112.0%',
          endY: '21.4%',
        },
        highlight: {
          type: 'rect',
          left: '73.0%',
          top: '16.8%',
          width: '26.2%',
          height: '8.5%',
        },
        tap: { x: '86.1%', y: '21.1%' },
        hotspot: { left: '70%', top: '15%', width: '29%', height: '12%' },
      },
      {
        title: 'Quarto passo',
        image: 'assets/xiaomi-04-wifi-on.png?v=5',
        alt: 'Lista de redes Wi-Fi disponíveis no Xiaomi',
        instructionHtml:
          'Nesta aba procure o nome de sua rede Wi-Fi e selecione a mesma.<br>Caso ela não esteja disponível certifique-se de que você está próximo do seu roteador ou se ele está ligado corretamente.',
        finger: {
          mode: 'tap',
          startX: '100.0%',
          startY: '40.3%',
          endX: '58.5%',
          endY: '40.3%',
        },
        highlight: null,
        tap: { x: '31.8%', y: '40.3%' },
        hotspot: { left: '0%', top: '35%', width: '100%', height: '12%' },
      },
      {
        title: 'Quinto passo',
        image: 'assets/xiaomi-05-senha.png?v=5',
        alt: 'Tela para inserir a senha do Wi-Fi no Xiaomi e tocar em Conectar',
        instructionHtml:
          'Após encontrar o nome de sua rede, escreva sua senha no campo “<strong>Senha</strong>” e selecione o botão azul “<strong>Conectar</strong>”',
        finger: {
          mode: 'tap',
          startX: '126.0%',
          startY: '48.2%',
          endX: '102.0%',
          endY: '48.5%',
        },
        highlight: null,
        tap: { x: '50.0%', y: '49.0%' },
        hotspot: { left: '8%', top: '44%', width: '84%', height: '11%' },
      },
      {
        title: 'Sexto passo',
        image: 'assets/xiaomi-06-conectado.png?v=5',
        alt: 'Tela do Xiaomi mostrando a rede Wi-Fi conectada',
        instructionHtml:
          'Agora seu aparelho está conectado e pronto para utilizar a internet!',
        finger: null,
        highlight: null,
        tap: null,
        hotspot: { left: '0%', top: '0%', width: '100%', height: '100%' },
      },
    ],
  },
};

const screenHome = document.getElementById('screenHome');
const screenIntro = document.getElementById('screenIntro');
const screenStep = document.getElementById('screenStep');
const screens = [screenHome, screenIntro, screenStep];

const introPreviewImg = document.getElementById('introPreviewImg');
const introPhoneMockup = introPreviewImg.closest('.phone-mockup');
const phoneMockup = document.getElementById('phoneMockup');
const versionTabs = document.querySelectorAll('.version-tab');

const stepCounter = document.getElementById('stepCounter');
const progressDots = document.getElementById('progressDots');
const stepTitle = document.getElementById('stepTitle');
const stepScreenshot = document.getElementById('stepScreenshot');
const highlightBox = document.getElementById('highlightBox');
const swipeTrail = document.getElementById('swipeTrail');
const tapRipple = document.getElementById('tapRipple');
const phoneHotspot = document.getElementById('phoneHotspot');
const fingerPointer = document.getElementById('fingerPointer');
const stepInstruction = document.getElementById('stepInstruction');
const btnNextLabel = document.getElementById('btnNextLabel');

const btnSpeakIntro = document.getElementById('btnSpeakIntro');
const btnSpeakStep = document.getElementById('btnSpeakStep');
const audioButtons = [btnSpeakIntro, btnSpeakStep];

const modalBackdrop = document.getElementById('modalBackdrop');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const btnCloseModal = document.getElementById('btnCloseModal');

let currentPlatform = 'samsung';
let currentScreen = screenHome;
let currentStepIndex = 0;
let fingerAnim = null;
let activeSpeechButton = null;
let speechSessionId = 0;
let speechPauseTimer = null;
let cachedVoices = [];

function isSpeechSupported() {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance === 'function'
  );
}

function refreshVoices() {
  if (!isSpeechSupported()) return [];
  cachedVoices = window.speechSynthesis.getVoices() || [];
  return cachedVoices;
}

function setAudioButtonState(btn, speaking) {
  if (!btn) return;
  btn.classList.toggle('audio-btn--speaking', speaking);
  const label = btn.querySelector('.audio-btn__label');
  if (label) {
    label.textContent = speaking ? 'Parar áudio' : 'Ouvir explicação';
  }
}

function stopSpeech() {
  speechSessionId += 1;
  if (speechPauseTimer) {
    clearTimeout(speechPauseTimer);
    speechPauseTimer = null;
  }
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
  audioButtons.forEach((btn) => setAudioButtonState(btn, false));
  activeSpeechButton = null;
}

function scoreVoice(voice) {
  const lang = (voice.lang || '').toLowerCase();
  const name = (voice.name || '').toLowerCase();
  if (!lang.startsWith('pt')) return -1;

  let score = lang === 'pt-br' ? 100 : 50;
  if (name.includes('natural') || name.includes('neural')) score += 80;
  if (name.includes('online')) score += 40;
  if (name.includes('francisca') || name.includes('thalita') || name.includes('antonio')) score += 30;
  if (name.includes('google')) score += 60;
  if (name.includes('enhanced') || name.includes('premium') || name.includes('luciana')) score += 35;
  if (voice.localService === false) score += 20;
  if (name.includes('maria') || name.includes('daniel')) score -= 10;
  return score;
}

function getPreferredPtBrVoice() {
  if (!isSpeechSupported()) return null;
  const voices = cachedVoices.length ? cachedVoices : refreshVoices();
  let bestVoice = null;
  let bestScore = -1;
  voices.forEach((voice) => {
    const s = scoreVoice(voice);
    if (s > bestScore) {
      bestScore = s;
      bestVoice = voice;
    }
  });
  return bestVoice;
}

function formatTextForSpeech(html) {
  const temp = document.createElement('div');
  temp.innerHTML = html.replace(/<br\s*\/?>/gi, '. ');
  return (temp.textContent || temp.innerText || '')
    .replace(/\bConfig\./gi, 'Configurações')
    .replace(/\bETECC\b/gi, 'Etéc')
    .replace(/\biOS\b/g, 'i ó ésse')
    .replace(/\*/g, '')
    .replace(/[“”"]/g, '')
    .replace(/\s*[–—]\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitIntoNaturalSentences(text) {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function toggleSpeech(btn, textOrParts) {
  if (!isSpeechSupported()) {
    openModal({
      badge: 'ÁUDIO',
      title: 'Recurso indisponível',
      text: 'Seu navegador não possui suporte para síntese de voz nativa.',
      buttonText: 'Entendi',
    });
    return;
  }

  const wasSpeakingSame =
    activeSpeechButton === btn &&
    (window.speechSynthesis.speaking || speechPauseTimer !== null);

  stopSpeech();
  if (wasSpeakingSame) return;

  const parts = Array.isArray(textOrParts)
    ? textOrParts.flatMap((item) => splitIntoNaturalSentences(item))
    : splitIntoNaturalSentences(textOrParts);

  if (!parts.length) return;

  const sessionId = speechSessionId;
  const ptVoice = getPreferredPtBrVoice();
  const voiceName = ptVoice ? ptVoice.name.toLowerCase() : '';
  const isFluidVoice =
    voiceName.includes('natural') ||
    voiceName.includes('neural') ||
    voiceName.includes('google');

  activeSpeechButton = btn;
  setAudioButtonState(btn, true);

  let partIndex = 0;

  const speakNextPart = () => {
    if (sessionId !== speechSessionId) return;
    if (partIndex >= parts.length) {
      setAudioButtonState(btn, false);
      activeSpeechButton = null;
      return;
    }

    const utterance = new window.SpeechSynthesisUtterance(parts[partIndex]);
    utterance.lang = 'pt-BR';
    utterance.rate = isFluidVoice ? 1.02 : 0.96;
    utterance.pitch = isFluidVoice ? 1.0 : 1.04;
    if (ptVoice) {
      utterance.voice = ptVoice;
    }

    utterance.onend = () => {
      if (sessionId !== speechSessionId) return;
      partIndex += 1;
      if (partIndex < parts.length) {
        speechPauseTimer = setTimeout(() => {
          speechPauseTimer = null;
          speakNextPart();
        }, 160);
      } else {
        setAudioButtonState(btn, false);
        activeSpeechButton = null;
      }
    };

    utterance.onerror = () => {
      if (sessionId !== speechSessionId) return;
      setAudioButtonState(btn, false);
      activeSpeechButton = null;
    };

    window.speechSynthesis.speak(utterance);
  };

  speakNextPart();
}

function getCurrentTutorial() {
  return TUTORIALS_WIFI[currentPlatform];
}

function getCurrentSteps() {
  return getCurrentTutorial().steps;
}

function showScreen(targetScreen) {
  if (currentScreen === targetScreen) return;
  stopSpeech();

  screens.forEach((screen) => {
    screen.classList.remove('screen--active', 'screen--exit-left');
    screen.setAttribute('aria-hidden', 'true');
  });

  currentScreen.classList.add('screen--exit-left');
  targetScreen.classList.add('screen--active');
  targetScreen.setAttribute('aria-hidden', 'false');
  targetScreen.scrollTop = 0;
  currentScreen = targetScreen;
}

function setPlatform(platform) {
  if (!TUTORIALS_WIFI[platform]) return;
  stopSpeech();
  currentPlatform = platform;

  versionTabs.forEach((tab) => {
    const isActive = tab.getAttribute('data-platform') === platform;
    tab.classList.toggle('version-tab--active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  const tutorial = getCurrentTutorial();
  introPreviewImg.src = tutorial.previewImage;
  introPreviewImg.alt = tutorial.previewAlt;
  introPhoneMockup.style.setProperty('--phone-ar', tutorial.aspectRatio);
  phoneMockup.style.setProperty('--phone-ar', tutorial.aspectRatio);

  buildProgressDots();
  if (currentScreen === screenStep) {
    renderStep(0);
  }
}

function buildProgressDots() {
  const steps = getCurrentSteps();
  progressDots.innerHTML = '';
  steps.forEach((step, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'progress-dot';
    dot.setAttribute('aria-label', `Ir para ${step.title}`);
    dot.addEventListener('click', () => renderStep(idx));
    progressDots.appendChild(dot);
  });
}

function restartAnimation(el, className) {
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
}

function renderStep(index) {
  stopSpeech();
  const steps = getCurrentSteps();
  currentStepIndex = Math.max(0, Math.min(steps.length - 1, index));
  const step = steps[currentStepIndex];

  stepCounter.textContent = `Passo ${currentStepIndex + 1} de ${steps.length}`;
  stepTitle.textContent = step.title;
  stepScreenshot.src = step.image;
  stepScreenshot.alt = step.alt;
  stepInstruction.innerHTML = step.instructionHtml;

  // Atualiza dots
  const dots = progressDots.querySelectorAll('.progress-dot');
  dots.forEach((dot, idx) => {
    dot.classList.toggle('progress-dot--active', idx === currentStepIndex);
    dot.classList.toggle('progress-dot--done', idx < currentStepIndex);
  });

  // Destaque vermelho (elipse / retângulo)
  highlightBox.className = 'highlight-box';
  if (step.highlight) {
    highlightBox.style.left = step.highlight.left;
    highlightBox.style.top = step.highlight.top;
    highlightBox.style.width = step.highlight.width;
    highlightBox.style.height = step.highlight.height;
    highlightBox.classList.add(
      'highlight-box--visible',
      step.highlight.type === 'ellipse' ? 'highlight-box--ellipse' : 'highlight-box--rect'
    );
  }

  // Seta de deslize no Passo 1 (Samsung e Motorola)
  swipeTrail.classList.remove('swipe-trail--visible');
  if (step.finger && step.finger.mode === 'swipe') {
    restartAnimation(swipeTrail, 'swipe-trail--visible');
  }

  // Ondulação no ponto de toque
  tapRipple.classList.remove('tap-ripple--visible');
  if (step.tap) {
    tapRipple.style.setProperty('--tap-x', step.tap.x);
    tapRipple.style.setProperty('--tap-y', step.tap.y);
    restartAnimation(tapRipple, 'tap-ripple--visible');
  }

  // Hotspot clicável
  phoneHotspot.style.setProperty('--hot-x', step.hotspot.left);
  phoneHotspot.style.setProperty('--hot-y', step.hotspot.top);
  phoneHotspot.style.setProperty('--hot-w', step.hotspot.width);
  phoneHotspot.style.setProperty('--hot-h', step.hotspot.height);
  phoneHotspot.setAttribute(
    'aria-label',
    currentStepIndex === steps.length - 1
      ? 'Concluir tutorial'
      : 'Avançar para o próximo passo'
  );

  // Dedinho animado (dedo_1.png) via Web Animations API + fallback CSS
  if (fingerAnim) {
    fingerAnim.cancel();
    fingerAnim = null;
  }
  fingerPointer.className = 'finger-pointer';
  if (step.finger) {
    fingerPointer.style.left = step.finger.startX;
    fingerPointer.style.top = step.finger.startY;
    fingerPointer.style.setProperty('--start-x', step.finger.startX);
    fingerPointer.style.setProperty('--start-y', step.finger.startY);
    fingerPointer.style.setProperty('--end-x', step.finger.endX);
    fingerPointer.style.setProperty('--end-y', step.finger.endY);

    if (typeof fingerPointer.animate === 'function') {
      fingerPointer.style.display = 'block';
      const keyframes =
        step.finger.mode === 'swipe'
          ? [
              { left: step.finger.startX, top: step.finger.startY, opacity: 0, transform: 'translate(-50%, -50%) rotate(-90deg) scale(1)', offset: 0 },
              { left: step.finger.startX, top: step.finger.startY, opacity: 1, transform: 'translate(-50%, -50%) rotate(-90deg) scale(0.96)', offset: 0.1 },
              { left: step.finger.endX, top: step.finger.endY, opacity: 1, transform: 'translate(-50%, -50%) rotate(-90deg) scale(0.96)', offset: 0.68 },
              { left: step.finger.endX, top: step.finger.endY, opacity: 0, transform: 'translate(-50%, -50%) rotate(-90deg) scale(1)', offset: 0.84 },
              { left: step.finger.startX, top: step.finger.startY, opacity: 0, transform: 'translate(-50%, -50%) rotate(-90deg) scale(1)', offset: 1 },
            ]
          : [
              { left: step.finger.startX, top: step.finger.startY, opacity: 0, transform: 'translate(-50%, -50%) rotate(-90deg) scale(1.03)', offset: 0 },
              { left: step.finger.startX, top: step.finger.startY, opacity: 1, transform: 'translate(-50%, -50%) rotate(-90deg) scale(1)', offset: 0.1 },
              { left: step.finger.endX, top: step.finger.endY, opacity: 1, transform: 'translate(-50%, -50%) rotate(-90deg) scale(1)', offset: 0.65 },
              { left: step.finger.endX, top: step.finger.endY, opacity: 1, transform: 'translate(-50%, -50%) rotate(-90deg) scale(0.92)', offset: 0.73 },
              { left: step.finger.endX, top: step.finger.endY, opacity: 1, transform: 'translate(-50%, -50%) rotate(-90deg) scale(1)', offset: 0.81 },
              { left: step.finger.endX, top: step.finger.endY, opacity: 0, transform: 'translate(-50%, -50%) rotate(-90deg) scale(1)', offset: 0.92 },
              { left: step.finger.startX, top: step.finger.startY, opacity: 0, transform: 'translate(-50%, -50%) rotate(-90deg) scale(1)', offset: 1 },
            ];
      fingerAnim = fingerPointer.animate(keyframes, {
        duration: 3400,
        iterations: Infinity,
        easing: 'cubic-bezier(0.42, 0, 0.58, 1)',
      });
    } else {
      fingerPointer.style.display = '';
      const animClass =
        step.finger.mode === 'swipe' ? 'finger-pointer--swipe' : 'finger-pointer--tap';
      restartAnimation(fingerPointer, animClass);
    }
  } else {
    fingerPointer.style.display = 'none';
  }

  btnNextLabel.textContent =
    currentStepIndex === steps.length - 1 ? 'Concluir' : 'Próximo';
}

function openModal({ badge, title, text, buttonText = 'Entendi', onConfirm = null }) {
  modalBadge.textContent = badge;
  modalTitle.textContent = title;
  modalText.textContent = text;
  btnCloseModal.textContent = buttonText;
  modalBackdrop.classList.add('modal-backdrop--open');
  modalBackdrop.setAttribute('aria-hidden', 'false');

  btnCloseModal.onclick = () => {
    closeModal();
    if (onConfirm) onConfirm();
  };
}

function closeModal() {
  modalBackdrop.classList.remove('modal-backdrop--open');
  modalBackdrop.setAttribute('aria-hidden', 'true');
}

function goToNextStep() {
  const steps = getCurrentSteps();
  if (currentStepIndex < steps.length - 1) {
    renderStep(currentStepIndex + 1);
  } else {
    openModal({
      badge: 'CONCLUÍDO',
      title: 'Wi-Fi conectado!',
      text: `Você concluiu todos os passos do tutorial "Conectar na rede Wi-Fi" (${getCurrentTutorial().label}).`,
      buttonText: 'Voltar aos Tutoriais',
      onConfirm: () => showScreen(screenHome),
    });
  }
}

function goToPrevStep() {
  if (currentStepIndex > 0) {
    renderStep(currentStepIndex - 1);
  } else {
    showScreen(screenIntro);
  }
}

// Eventos da Home
document.querySelector('[data-tutorial="wifi"]').addEventListener('click', () => {
  showScreen(screenIntro);
});

document.querySelectorAll('[data-coming-soon]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const label = btn.getAttribute('data-coming-soon');
    openModal({
      badge: 'ETECC TELECOM',
      title: label,
      text: 'Este tutorial ainda está sendo preparado. Por enquanto, experimente o guia completo "Conectar na rede Wi-Fi".',
      buttonText: 'Voltar',
    });
  });
});

// Eventos das Abas (Samsung / iOS / Motorola / Xiaomi)
versionTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    setPlatform(tab.getAttribute('data-platform'));
  });
});

// Eventos da Intro
document.getElementById('btnIntroBack').addEventListener('click', () => {
  showScreen(screenHome);
});

function startWifiTutorial() {
  buildProgressDots();
  renderStep(0);
  showScreen(screenStep);
}

document.getElementById('btnStartSteps').addEventListener('click', startWifiTutorial);
document.getElementById('introPhoneTrigger').addEventListener('click', startWifiTutorial);
document.getElementById('introPhoneTrigger').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    startWifiTutorial();
  }
});

// Eventos dos Passos
document.getElementById('btnStepBack').addEventListener('click', goToPrevStep);
document.getElementById('btnStepHome').addEventListener('click', () => showScreen(screenHome));
document.getElementById('btnPrevStep').addEventListener('click', goToPrevStep);
document.getElementById('btnNextStep').addEventListener('click', goToNextStep);
phoneHotspot.addEventListener('click', goToNextStep);

// Fechar modal clicando fora
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});

// Suporte a gesto touch (swipe esquerda/direita nos passos, e swipe para cima no Passo 1 Samsung/Motorola)
let touchStartX = 0;
let touchStartY = 0;

screenStep.addEventListener(
  'touchstart',
  (e) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  },
  { passive: true }
);

screenStep.addEventListener(
  'touchend',
  (e) => {
    if (e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;

    const currentStep = getCurrentSteps()[currentStepIndex];
    if (
      currentStep &&
      currentStep.finger &&
      currentStep.finger.mode === 'swipe' &&
      dy < -50 &&
      Math.abs(dy) > Math.abs(dx)
    ) {
      goToNextStep();
      return;
    }

    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goToNextStep();
      else goToPrevStep();
    }
  },
  { passive: true }
);

// Navegação por teclado
document.addEventListener('keydown', (e) => {
  if (modalBackdrop.classList.contains('modal-backdrop--open')) {
    if (e.key === 'Escape') closeModal();
    return;
  }
  if (currentScreen !== screenStep) return;
  if (e.key === 'ArrowRight') goToNextStep();
  else if (e.key === 'ArrowLeft') goToPrevStep();
});

// Eventos dos botões "Ouvir explicação" (SpeechSynthesis)
btnSpeakIntro.addEventListener('click', () => {
  const tutorial = getCurrentTutorial();
  const introText = document.querySelector('.intro-desc').textContent.trim();
  toggleSpeech(btnSpeakIntro, [
    `Conectar na rede Wi-Fi.`,
    `${formatTextForSpeech(tutorial.label)}.`,
    formatTextForSpeech(introText),
  ]);
});

btnSpeakStep.addEventListener('click', () => {
  const step = getCurrentSteps()[currentStepIndex];
  const spokenInstruction = formatTextForSpeech(step.instructionHtml);
  toggleSpeech(btnSpeakStep, [`${step.title}.`, spokenInstruction]);
});

if (!isSpeechSupported()) {
  audioButtons.forEach((btn) => {
    if (btn) btn.hidden = true;
  });
} else {
  refreshVoices();
  if ('onvoiceschanged' in window.speechSynthesis) {
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
  }
}

window.addEventListener('beforeunload', stopSpeech);

// Inicialização + pré-carregamento de todos os prints (Samsung, iOS, Motorola e Xiaomi)
buildProgressDots();
Object.values(TUTORIALS_WIFI).forEach((tutorial) => {
  tutorial.steps.forEach((step) => {
    const img = new Image();
    img.src = step.image;
  });
});
