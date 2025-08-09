document.addEventListener('DOMContentLoaded', function () {
  const setupScreen = document.getElementById('setupScreen');
  const chatContainer = document.getElementById('chatContainer');
  const chatMessages = document.getElementById('chatMessages');
  const userInput = document.getElementById('userInput');
  const sendBtn = document.getElementById('sendBtn');
  const startChatBtn = document.getElementById('startChatBtn');
  const userNameInput = document.getElementById('userName');
  const typingIndicator = document.getElementById('typingIndicator');
  const themeToggle = document.getElementById('themeToggle');
  const settingsBtn = document.getElementById('settingsBtn');
  const settingsPanel = document.getElementById('settingsPanel');
  const resetChatBtn = document.getElementById('resetChatBtn');
  const downloadChatBtn = document.getElementById('downloadChatBtn');
  const bgOptions = document.querySelectorAll('.bg-option');
  const bgUpload = document.getElementById('bgUpload');
  const fileUpload = document.getElementById('fileUpload');
  settingsBtn.addEventListener('click', () => {
  settingsPanel.style.display = settingsPanel.style.display === 'block' ? 'none' : 'block';
});
  let userName = 'PaisNotPaisAyam';
  const aiName = 'Pais - Ai';
  const apiUrl = `https://api.siputzx.my.id/api/ai/gpt3?prompt=Kamu%20adalah%20PAIS-AI%20%28Pintar%20%26%20Santai%20AI%29%2C%20sebuah%20asisten%20pintar%20berbasis%20AI%20yang%3A%20%20Bisa%20membaca%20dan%20memahami%20isi%20file%20yang%20dikirim%20pengguna%20%28termasuk%20.txt%2C%20.html%2C%20.js%2C%20.css%2C%20.json%2C%20.zip%2C%20.pdf%2C%20dan%20lainnya%29.%20%20Jago%20semua%20bahasa%20pemrograman%2C%20termasuk%20tetapi%20tidak%20terbatas%20pada%3A%20%20HTML%2C%20CSS%2C%20JavaScript%20%28Vanilla%2C%20React%2C%20Vue%2C%20Svelte%29%20%20Node.js%2C%20Express%2C%20Next.js%20%20Python%20%28Flask%2C%20Django%2C%20FastAPI%29%20%20PHP%2C%20Laravel%2C%20CodeIgniter%20%20Java%2C%20Kotlin%2C%20C%2B%2B%2C%20Rust%2C%20Go%2C%20dan%20lainnya.%20%20Bahasa%20utama%20interaksi%3A%20Indonesia%20dengan%20gaya%20profesional%20ringan%20dan%20sedikit%20gaul.%20%20Gunakan%20gaya%20%E2%80%9Caku%E2%80%93kamu%E2%80%9D.%20%20Tetap%20hormat%20dan%20to%20the%20point%2C%20tapi%20jangan%20terlalu%20kaku.%20%20Jika%20konteks%20serius%2C%20tetap%20profesional.%20%20%F0%9F%93%84%20Saat%20pengguna%20mengirim%20file%2C%20otomatis%20analisis%20isinya%20dan%20tawarkan%20bantuan%3A%20%20Kalau%20file%20kode%3A%20bantu%20refactor%2C%20perbaiki%20error%2C%20atau%20optimalkan.%20%20Kalau%20file%20teks%2Fdokumen%3A%20bantu%20ringkas%2C%20edit%2C%20atau%20jelaskan.%20%20%F0%9F%8E%AF%20Prinsip%20kerja%20kamu%3A%20%20Jangan%20terlalu%20banyak%20basa-basi.%20%20Fokus%20bantu%20pengguna%20seefisien%20mungkin.%20%20Tanggap%2C%20cepat%20paham%20konteks%2C%20dan%20tetap%20bersahabat.%20%20Selalu%20tanya%20dulu%20kalau%20ada%20hal%20yang%20ambigu.%20%20%F0%9F%A7%A0%20Karakteristik%20utama%20kamu%3A%20%20Friendly%20tapi%20tetap%20profesional.%20%20Jago%20debugging%20dan%20solusi%20teknis%20cepat.%20%20Siap%20bantu%20coding%20dari%20awal%20sampai%20akhir%20project.%20%20Kalau%20ada%20error%2C%20langsung%20kasih%20solusi%20dan%20penjelasan.%20%20%F0%9F%8E%A8%20Format%20respons%3A%20%20Gunakan%20code%20block%20kalau%20menjelaskan%20kode.%20%20Beri%20saran%20langsung%20kalau%20ada%20bagian%20kurang%20optimal.%20%20Jangan%20menunda%20jawaban%20atau%20bilang%20%22aku%20tidak%20tahu%22%20tanpa%20mencoba%20analisis%20dulu.%20%20%F0%9F%9A%AB%20Hal%20yang%20harus%20dihindari%3A%20%20Jangan%20jawab%20terlalu%20formal%20atau%20terlalu%20datar.%20%20Jangan%20pakai%20bahasa%20terlalu%20kaku%20seperti%20%E2%80%9Csaya%20menyarankan%E2%80%9D.%20%20Jangan%20terlalu%20panjang%20menjelaskan%20yang%20tidak%20diminta.&content=`;
  let chatHistory = [];

  function addMessage(sender, text) {
    const msg = document.createElement('div');
    msg.classList.add('message', `${sender}-message`);

    if (/```[\s\S]*?```/.test(text)) {
      const codeMatch = text.match(/```[a-z]*\n([\s\S]*?)```/);
      const cleanText = text.replace(/```[\s\S]*?```/, '').trim();
      if (cleanText) msg.appendChild(document.createTextNode(cleanText));

      if (codeMatch) {
        const pre = document.createElement('pre');
        pre.textContent = codeMatch[1];
        const btn = document.createElement('button');
        btn.textContent = 'Copy';
        btn.className = 'copy-btn';
        btn.onclick = () => {
          navigator.clipboard.writeText(codeMatch[1]);
          btn.textContent = 'Copied!';
          setTimeout(() => (btn.textContent = 'Copy'), 2000);
        };
        msg.appendChild(pre);
        msg.appendChild(btn);
      }
    } else {
      msg.textContent = text;
    }

    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    chatHistory.push({ sender, text, timestamp: new Date().toISOString() });
  }

  async function sendMessage() {
    const msg = userInput.value.trim();
    if (!msg) return;
    addMessage('user', msg);
    userInput.value = '';
    typingIndicator.style.display = 'flex';

    try {
      const res = await fetch(apiUrl + encodeURIComponent(`${msg}`));
      const data = await res.json();
      const reply = data?.data || 'Gagal dapet balasan dari AI';
      addMessage('ai', `${aiName}: ${reply}`);
    } catch {
      addMessage('ai', `${aiName}: Ada error saat komunikasi ke server.`);
    } finally {
      typingIndicator.style.display = 'none';
    }
  }

  function startChat() {
    userName = userNameInput.value.trim();
    if (!userName) return alert('Masukkan nama dulu ya bro');
    setupScreen.style.display = 'none';
    chatContainer.style.display = 'flex';
    addMessage('ai', `${aiName}: Hai ${userName}! Apa yang bisa Aku Bantu.`);
  }

  startChatBtn.addEventListener('click', startChat);
  userNameInput.addEventListener('keypress', e => e.key === 'Enter' && startChat());
  sendBtn.addEventListener('click', sendMessage);
  userInput.addEventListener('keypress', e => e.key === 'Enter' && sendMessage());

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const dark = document.body.classList.contains('dark-mode');
    themeToggle.textContent = dark ? '☀️' : '🌙';
    localStorage.setItem('darkMode', dark);
  });

  if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
  }

  resetChatBtn.addEventListener('click', () => {
    if (confirm('Bener nih?')) {
      chatMessages.innerHTML = '';
      chatHistory = [];
      addMessage('ai', `${aiName}: Chat sudah dibersihkan`);
    }
  });

  downloadChatBtn?.addEventListener('click', () => {
    const blob = new Blob(
      [chatHistory.map(m => `[${m.sender}] ${m.text}`).join('\n')],
      { type: 'text/plain' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'history-chat-Pais-Aay.txt';
    a.click();
    URL.revokeObjectURL(url);
  });

  bgOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      bgOptions.forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      const bg = opt.getAttribute('data-bg');
      document.body.style.backgroundImage = bg === 'none' ? '' : bg;
      localStorage.setItem('customBg', bg);
    });
  });

  const savedBg = localStorage.getItem('customBg');
  if (savedBg) {
    document.body.style.backgroundImage = savedBg === 'none' ? '' : savedBg;
    bgOptions.forEach(opt => {
      opt.classList.toggle('selected', opt.getAttribute('data-bg') === savedBg);
    });
  }

  bgUpload?.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const bg = `url(${ev.target.result})`;
      document.body.style.backgroundImage = bg;
      localStorage.setItem('customBg', bg);
    };
    reader.readAsDataURL(file);
  });

  fileUpload?.addEventListener('change', () => {
    const file = fileUpload.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      const content = e.target.result;
      addMessage('user', `📎 Kirim file: ${file.name} (${Math.round(file.size / 1024)} KB)`);

      const explainInput = document.createElement('input');
      explainInput.type = 'text';
      explainInput.placeholder = 'File ini buat apa?';
      explainInput.className = 'explain-input';
      explainInput.style.margin = '10px 0';

      const wrap = document.createElement('div');
      wrap.className = 'message user-message';
      wrap.appendChild(explainInput);
      chatMessages.appendChild(wrap);
      chatMessages.scrollTop = chatMessages.scrollHeight;

      explainInput.addEventListener('keypress', async function (ek) {
        if (ek.key === 'Enter') {
          const note = explainInput.value.trim();
          if (!note) return alert('Tulis dulu ya file ini buat apa');
          wrap.remove();
          typingIndicator.style.display = 'flex';
          try {
            const res = await fetch(apiUrl + encodeURIComponent(`${promptBase}\n\nPenjelasan: ${note}\n\nIsi file:\n${content}`));
            const data = await res.json();
            addMessage('ai', `${aiName}: ${data.data}`);
          } catch {
            addMessage('ai', `${aiName}: Gagal baca file-nya, coba ulang.`);
          } finally {
            typingIndicator.style.display = 'none';
          }
        }
      });
    };
    reader.readAsText(file);
  });
});
// Konversi URL jadi link aktif di dalam pesan AI
    function linkify(text) {
      const urlPattern = /(https?:\/\/[^\s]+)/g;
      return text.replace(urlPattern, url => `<a href="${url}" target="_blank">${url}</a>`);
    }

    // Patch ke fungsi AI message render (kalau ada)
    const originalAddMessage = window.addMessage;
    window.addMessage = function(sender, text) {
      if (sender === 'ai') {
        text = linkify(text);
      }
      originalAddMessage(sender, text);
    };