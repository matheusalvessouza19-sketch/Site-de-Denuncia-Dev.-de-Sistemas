const emergenciaBtn = document.getElementById('emergenciaBtn');
const denunciaBtn = document.getElementById('denunciaBtn');
const sendBtn = document.getElementById('sendBtn');
const msgInput = document.getElementById('msgInput');
const chatBox = document.getElementById('chat');
const cadastroForm = document.getElementById('cadastroForm');
const locBtn = document.getElementById('locBtn');
const localizacaoTexto = document.getElementById('localizacaoTexto');
const alerta = document.getElementById('alerta');
const saida = document.getElementById('saida');

const exibirAlerta = (texto)=>{
  alerta.textContent=texto;
  alerta.hidden=false;
  setTimeout(()=>alerta.hidden=true, 4200);
};

emergenciaBtn.addEventListener('click', ()=>{
  exibirAlerta('Alerta de emergência acionado! Contato de socorro enviado.');
  saida.textContent = 'Aos serviços de emergência: Situação de risco detectada. Coordenadas solicitadas.';
});

denunciaBtn.addEventListener('click', ()=>{
  exibirAlerta('Denúncia anônima registrada com sucesso. Obrigado por ajudar.');
  saida.textContent = 'Denúncia anônima enviada. Se desejar, acompanhe pelo histórico.';
});

sendBtn.addEventListener('click', ()=>{
  const texto = msgInput.value.trim();
  if(!texto){ return; }
  const linha = document.createElement('div');
  linha.textContent = `Você: ${texto}`;
  chatBox.appendChild(linha);
  msgInput.value = '';
  chatBox.scrollTop = chatBox.scrollHeight;
  setTimeout(()=>{
    const resposta = document.createElement('div');
    resposta.textContent = 'Suporte: Recebemos sua mensagem, aguarde resposta de um atendente.';
    chatBox.appendChild(resposta);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 600);
});

cadastroForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  exibirAlerta(`Usuário ${nome} (${email}) cadastrado com sucesso.`);
  cadastroForm.reset();
});

locBtn.addEventListener('click', ()=>{
  if(!navigator.geolocation){
    localizacaoTexto.textContent = 'Geolocalização não suportada no seu navegador.';
    return;
  }
  localizacaoTexto.textContent = 'Obtendo localização...';
  navigator.geolocation.getCurrentPosition((pos)=>{
    const {latitude, longitude} = pos.coords;
    localizacaoTexto.textContent = `Latitude: ${latitude.toFixed(6)}, Longitude: ${longitude.toFixed(6)}.`;
  }, (error)=>{
    localizacaoTexto.textContent = 'Erro ao obter localização: ' + error.message;
  });
});
