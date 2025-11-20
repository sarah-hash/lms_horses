export async function GET() {
  const scriptContent = `
(function() {
  if (window.HorseStopConfigurator) return;
  
  window.HorseStopConfigurator = {
    version: '1.0.0',
    
    init: function() {
      const containers = document.querySelectorAll('.horse-stop-configurator');
      
      containers.forEach(container => {
        const url = container.getAttribute('data-url');
        if (!url) {
          console.error('horse-stop-configurator: data-url attribute is required');
          return;
        }
        
        const iframe = document.createElement('iframe');
        iframe.src = url;
        iframe.style.cssText = \`
          width: 100%;
          min-height: 800px;
          border: none;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        \`;
        iframe.title = 'Horse Stop Configurator';
        iframe.loading = 'lazy';
        
        container.innerHTML = '';
        container.appendChild(iframe);
        
        window.addEventListener('message', (event) => {
          if (event.source !== iframe.contentWindow) return;
          
          if (event.data.type === 'configurator-loaded') {
            console.log('Configurator loaded successfully');
          }
        });
      });
    }
  };
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.HorseStopConfigurator.init);
  } else {
    window.HorseStopConfigurator.init();
  }
})();
`

  return new Response(scriptContent, {
    headers: {
      'Content-Type': 'application/javascript',
      'Cache-Control': 'public, max-age=3600',
      'Access-Control-Allow-Origin': '*',
    },
  })
}
