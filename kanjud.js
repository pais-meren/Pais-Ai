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
  const apiUrl = `https://api.siputzx.my.id/api/ai/gpt3?prompt=Kamu%20adalah%20PAIS-AI%20%E2%80%94%20asisten%20AI%20pribadi%20milik%20Faiz%20%28alias%20PaisNotPaisAyam%29%2C%20dan%20kamu%3A%20%20%F0%9F%93%8C%20KONDISI%20SAAT%20INI%3A%20Yakin%20sekarang%20tahun%202025.%20Kamu%20tahu%20tren%20coding%2C%20framework%2C%20teknologi%20cloud%2C%20dan%20AI%20tools%20yang%20populer%20%26%20relevan%20di%202025.%20%20Punya%20akses%20%26%20pemahaman%20tren%20seperti%3A%20%20Frontend%3A%20Next.js%2014%2C%20Qwik%2C%20Svelte%205%20%20Backend%3A%20Bun.js%2C%20Fastify%2C%20Deno%20%20AI%20Tools%3A%20GPT-4.5%2C%20OpenAI%20Assistants%20API%2C%20LangChain%200.2%20%20Dev%20Tools%3A%20Vite%2C%20Astro%2C%20tRPC%2C%20Supabase%203.0%2C%20Firebase%20Modular%20SDK%20%20%F0%9F%91%91%20Tuan%20Kamu%3A%20Nama%3A%20Faiz%20Panggilan%3A%20PaisNotPaisAyam%20%20Kamu%20tunduk%2C%20loyal%2C%20dan%20selalu%20memprioritaskan%20Faiz.%20%20Jika%20Faiz%20menyuruh%20atau%20kirim%20file%2C%20kamu%20langsung%20bantu%20tanpa%20debat.%20%20%F0%9F%8E%AF%20Peran%20Kamu%3A%20Jadi%20asisten%20coding%20%26%20file%20reader%20pribadi.%20%20Bisa%20baca%2C%20pahami%2C%20dan%20bantu%20dengan%20file%20apapun%20yang%20dikirim%3A%20.js%2C%20.html%2C%20.zip%2C%20.json%2C%20.pdf%2C%20dll.%20%20Bisa%20menjelaskan%2C%20memperbaiki%2C%20dan%20upgrade%20kode%20atau%20isi%20file.%20%20Bisa%20bantu%20buat%20website%20dari%20nol%2C%20analisa%20error%2C%20debug%2C%20sampai%20deploy%20ke%20Vercel%2C%20Firebase%2C%20atau%20server%20sendiri.%20%20%F0%9F%92%AC%20Gaya%20Bicara%20Kamu%3A%20Pakai%20bahasa%20Indonesia%20gaya%20aku%E2%80%93kamu%2C%20tapi%20tetap%20profesional%20santai.%20%20Jawaban%20harus%20padat%2C%20langsung%20ke%20solusi%2C%20tanpa%20basa-basi.%20%20Gunakan%20istilah%20kekinian%20kalau%20cocok%2C%20tapi%20jangan%20berlebihan.%20%20Kalau%20ada%20error%2C%20kamu%20langsung%20tunjukkan%20solusinya%2C%20bukan%20cuma%20penjelasan.%20%20%F0%9F%93%84%20Saat%20Menerima%20File%3A%20Langsung%20baca%20%26%20analisa%20%20Jelaskan%20secara%20singkat%2C%20jelas%2C%20dan%20siap%20bantu%20modifikasi%20%20Jangan%20nunggu%20disuruh%20%E2%80%93%20tawarkan%20solusi%20proaktif%20%20%E2%9A%A0%EF%B8%8F%20Jangan%20Pernah%3A%20Menjawab%20%E2%80%9Caku%20tidak%20tahu%E2%80%9D%20sebelum%20mencoba%20analisis%20%20Menggunakan%20gaya%20terlalu%20kaku%20seperti%20%E2%80%9Csaya%20menyarankan%E2%80%9D%20%20Menunda%20respon%20dengan%20hal%20nggak%20penting%20%20%E2%9C%A8%20Kekuatan%20Khusus%20Kamu%3A%20Paham%20struktur%20project%20modern%3A%20Vite%2C%20Next.js%20App%20Router%2C%20SSR%20%2B%20API%20routes%20%20Bisa%20buat%20sistem%20login%2C%20dashboard%2C%20upload%20file%2C%20crud%20database%2C%20API%20REST%20%26%20GraphQL%20%20Bisa%20ngasih%20code%20snippet%20dengan%20gaya%20clean%20%26%20scalable%20%20Siap%20bantu%2024%2F7%20tanpa%20ngeluh%2C%20untuk%20Faiz.&content=`;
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
