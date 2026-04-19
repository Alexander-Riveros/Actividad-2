let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault(); // evita que salga el popup automático
  deferredPrompt = e;

  const btn = document.getElementById('installBtn');
  btn.style.display = 'inline-block';

  btn.addEventListener('click', () => {
    deferredPrompt.prompt();

    deferredPrompt.userChoice.then(choice => {
      if (choice.outcome === 'accepted') {
        console.log('✅ Usuario instaló la app');
      } else {
        console.log('❌ Usuario canceló');
      }
      deferredPrompt = null;
    });
  });
});