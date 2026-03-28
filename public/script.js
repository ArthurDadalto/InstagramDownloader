document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('download-form');
  const urlInput = document.getElementById('video-url');
  const downloadBtn = document.getElementById('download-btn');
  const btnText = document.querySelector('.btn-text');
  const loader = document.getElementById('loader');
  const statusMessage = document.getElementById('status-message');

  // Removemos as lógicas transitórias de janela JSON
  function showMessage(msg, isError = false) {
    statusMessage.textContent = msg;
    statusMessage.className = `message ${isError ? 'error' : 'success'}`;
    statusMessage.classList.remove('hidden');
  }

  function hideMessage() {
    statusMessage.classList.add('hidden');
  }

  function setLoading(isLoading) {
    if (isLoading) {
      downloadBtn.disabled = true;
      btnText.style.display = 'none';
      loader.style.display = 'block';
    } else {
      downloadBtn.disabled = false;
      btnText.style.display = 'block';
      loader.style.display = 'none';
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideMessage();
    
    const url = urlInput.value.trim();
    
    if (!url) {
      showMessage('Por favor, insira uma URL válida.', true);
      return;
    }
    
    if (!url.includes('instagram.com') && !url.includes('instagr.am')) {
      showMessage('Por favor, insira apenas URLs do Instagram.', true);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`http://localhost:3000/api/download?url=${encodeURIComponent(url)}`);
      
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro inesperado ao conectar com a API externa.');
      }

      if (data.videoUrl) {
        // Redireciona a janela para forçar novo download da mídia original em nova aba
        const link = document.createElement('a');
        link.href = data.videoUrl;
        link.target = '_blank';
        link.download = 'instagram_video.mp4';
        
        document.body.appendChild(link);
        link.click();
        link.remove();
        
        showMessage('Link obtido com sucesso! O vídeo abrirá em seu navegador para download limpo.', false);
        urlInput.value = '';
      } else {
        throw new Error('Formato de resposta inesperado: videoUrl não retornado pela API.');
      }

    } catch (error) {
      showMessage(error.message, true);
    } finally {
      setLoading(false);
    }
  });
});
