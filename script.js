document.addEventListener('DOMContentLoaded', () => {
  initConsoleEasterEgg();
  initDate();
  setupSensorialSimulator();
  initLaudoAndHash();
  setupComments();
});

// 1. Easter Egg para quando ele abrir o DevTools (F12 / Inspecionar Elemento)
function initConsoleEasterEgg() {
  console.log(
    '%c⚠️ PARE IMEDIATAMENTE! VOCÊ CAIU NA AUDITORIA DO JURO NEWS ⚠️',
    'background: #b91c1c; color: #ffffff; font-size: 16px; font-weight: bold; padding: 10px 14px; border-radius: 4px;'
  );
  console.log(
    '%cAchou que ia desmascarar a gata apertando F12?\n' +
    'Sim, o HTML, CSS e JS foram feitos com carinho para você.\n' +
    'PORÉM, o estudo de Eriksson et al. (2012) na revista Flavour e o gene OR6A2 são 100% reais.\n' +
    'DOI oficial: https://doi.org/10.1186/2044-7248-1-22\n\n' +
    'Aceita que dói menos e nunca mais coloque coentro no prato da Juliana. 💅✨',
    'color: #121212; font-size: 13px; line-height: 1.6; font-family: monospace;'
  );
}

// 2. Data dinâmica no cabeçalho
function initDate() {
  const dateEl = document.getElementById('current-date');
  const now = new Date();
  const formatted = now.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
  dateEl.textContent = formatted.toUpperCase();
}

// 3. Simulador Sensorial OR6A2
function setupSensorialSimulator() {
  const btnNormal = document.getElementById('btn-normal');
  const btnJuliana = document.getElementById('btn-juliana');
  const simCard = document.getElementById('sim-card');
  const simBadge = document.getElementById('sim-badge');
  const simTitle = document.getElementById('sim-title');
  const simDesc = document.getElementById('sim-desc');

  const barHerb = document.getElementById('bar-herb');
  const valHerb = document.getElementById('val-herb');
  const barSoap = document.getElementById('bar-soap');
  const valSoap = document.getElementById('val-soap');
  const barBetrayal = document.getElementById('bar-betrayal');
  const valBetrayal = document.getElementById('val-betrayal');

  btnNormal.addEventListener('click', () => {
    btnNormal.classList.add('active');
    btnJuliana.classList.remove('active', 'juliana-active');
    simCard.classList.remove('danger');
    simBadge.classList.remove('alert');
    document.body.classList.remove('toxic-mode');

    simBadge.textContent = 'PALADAR COMUM';
    simTitle.textContent = 'Perfil: Erva Fresca & Cítrica';
    simDesc.textContent =
      'O cérebro ignora os aldeídos pesados e interpreta apenas os compostos aromáticos leves. Sensação descrita como “frescor” por pessoas que claramente não possuem o receptor olfativo calibrado.';

    barHerb.style.width = '92%';
    valHerb.textContent = '92%';
    barSoap.style.width = '4%';
    valSoap.textContent = '4%';
    barBetrayal.style.width = '10%';
    valBetrayal.textContent = '10%';
  });

  btnJuliana.addEventListener('click', () => {
    btnJuliana.classList.add('active', 'juliana-active');
    btnNormal.classList.remove('active');
    simCard.classList.add('danger');
    simBadge.classList.add('alert');
    document.body.classList.add('toxic-mode');

    // Efeito de vibração na tela
    document.body.classList.remove('shake-active');
    void document.body.offsetWidth;
    document.body.classList.add('shake-active');

    simBadge.textContent = 'ALERTA TÓXICO OR6A2';
    simTitle.textContent = 'Perfil: Detergente Ypê Concentrado com Raspas de Sabão em Barra';
    simDesc.textContent =
      'Os receptores OR6A2 disparam alarme máximo ao detectar (E)-2-decenal. O cérebro interpreta a folha imediatamente como sabão neutro, perfume de armário antigo e traição culinária.';

    barHerb.style.width = '0%';
    valHerb.textContent = '0%';
    barSoap.style.width = '99%';
    valSoap.textContent = '99%';
    barBetrayal.style.width = '100%';
    valBetrayal.textContent = '100%';
  });
}

// 4. Gerador de Hash SHA-256 Real + Cópia para WhatsApp
async function generateSHA256(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function updateLaudoSignature() {
  const dateEl = document.getElementById('laudo-date');
  const hashEl = document.getElementById('laudo-hash');
  const now = new Date();
  const formattedTime = now.toLocaleString('pt-BR');

  dateEl.textContent = formattedTime;
  const payload = `LAUDO-OR6A2|TITULAR:JULIANA|ESTUDO:ERIKSSON-2012|TS:${now.toISOString()}`;
  const hash = await generateSHA256(payload);
  hashEl.textContent = hash;
}

function initLaudoAndHash() {
  updateLaudoSignature();

  document.getElementById('btn-rehash').addEventListener('click', async () => {
    await updateLaudoSignature();
    showToast('Novo hash SHA-256 autenticado!');
  });

  document.getElementById('btn-whatsapp').addEventListener('click', () => {
    const hash = document.getElementById('laudo-hash').textContent;
    const text =
      `*⚖️ LAUDO GENÉTICO OFICIAL — JURO NEWS*\n` +
      `• *Titular:* Juliana (22 anos)\n` +
      `• *Diagnóstico:* Mutação no gene *OR6A2* (Cromossomo 11)\n` +
      `• *Efeito:* Percepção de aldeídos do coentro como sabão/detergente tóxico\n` +
      `• *Fonte Científica:* Eriksson et al. (2012) — Revista *Flavour* (DOI: 10.1186/2044-7248-1-22)\n` +
      `• *Hash SHA-256:* \`${hash.slice(0, 24)}...\`\n\n` +
      `_Parecer: Não é frescura, é ciência. Favor respeitar._ 💅✨`;

    navigator.clipboard.writeText(text).then(() => {
      showToast('Laudo copiado! Agora é só colar no WhatsApp dele.');
    });
  });
}

// 5. Seção de Comentários
function setupComments() {
  const commentsList = document.getElementById('comments-list');
  const form = document.getElementById('comment-form');

  const initialComments = [
    {
      author: 'Usuário Anônimo (Definitivamente não é o bofinho)',
      time: 'Há 4 minutos',
      text: '“Você criou a página e colocou esse notícia aí pra conseguir usar como argumento contra mim”',
      reply:
        'Nota da Redação JURO NEWS: Negamos veementemente a acusação. O artigo científico foi publicado em 2012 na BioMed Central (DOI: 10.1186/2044-7248-1-22) — bem antes de qualquer commit no GitHub. Recomendamos aceitar a derrota com elegância.'
    },
    {
      author: 'Usuário Anônimo (Definitivamente não é o bofinho novamente)',
      time: 'Há 2 minutos',
      text: '“isso aí foi alguém que falou pra você e você colocou na sua cabeça, placebo (risadinha) porque não tem como (fim risadinha)”',
      reply:
        'Nota da Redação JURO NEWS: Efeito placebo atua na mente, não nos receptores olfativos do cromossomo 11. O estudo mapeou o marcador genético rs72921001 diretamente no DNA de quase 30 mil pessoas — infelizmente para o comentarista, o gene OR6A2 não liga para risadinhas.'
    }
  ];

  function renderComment(item) {
    const div = document.createElement('div');
    div.className = 'comment-item';
    div.innerHTML = `
      <div class="comment-meta">
        <strong>${escapeHTML(item.author)}</strong>
        <span>${escapeHTML(item.time)}</span>
      </div>
      <p>${escapeHTML(item.text)}</p>
      ${
        item.reply
          ? `<div class="editorial-reply">
              <strong>RESPOSTA FIXADA • REDAÇÃO JURO NEWS</strong>
              ${escapeHTML(item.reply)}
            </div>`
          : ''
      }
    `;
    commentsList.appendChild(div);
  }

  initialComments.forEach(renderComment);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const authorInput = document.getElementById('comment-author');
    const textInput = document.getElementById('comment-text');

    renderComment({
      author: authorInput.value.trim(),
      time: 'Agora mesmo',
      text: textInput.value.trim()
    });

    authorInput.value = '';
    textInput.value = '';
    showToast('Comentário publicado na edição!');
  });
}

function escapeHTML(str) {
  const p = document.createElement('p');
  p.textContent = str;
  return p.innerHTML;
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}