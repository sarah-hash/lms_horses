/**
 * Horse Stop Configurator - WordPress Embedding Script
 * 
 * Add this script to your WordPress site to embed the configurator
 * 
 * Usage:
 * 1. Add to your WordPress header or footer:
 *    <script src="https://your-domain.com/api/embed-script"></script>
 * 
 * 2. Add this HTML where you want the configurator:
 *    <div class="horse-stop-configurator" data-url="https://your-domain.com/embed"></div>
 */

(function() {
  // Check if already loaded
  if (window.HorseStopConfigurator) return;
  
  window.HorseStopConfigurator = {
    version: '1.0.0',
    
    init: function() {
      // Find all configurator containers
      const containers = document.querySelectorAll('.horse-stop-configurator');
      
      containers.forEach(container => {
        const url = container.getAttribute('data-url');
        if (!url) {
          console.error('horse-stop-configurator: data-url attribute is required');
          return;
        }
        
        // Create iframe
        const iframe = document.createElement('iframe');
        iframe.src = url;
        iframe.style.cssText = `
          width: 100%;
          min-height: 800px;
          border: none;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        `;
        iframe.title = 'Horse Stop Configurator';
        iframe.loading = 'lazy';
        
        // Replace container with iframe
        container.innerHTML = '';
        container.appendChild(iframe);
        
        // Handle messages from iframe
        window.addEventListener('message', (event) => {
          if (event.source !== iframe.contentWindow) return;
          
          if (event.data.type === 'configurator-loaded') {
            console.log('Configurator loaded successfully');
          }
          
          if (event.data.type === 'configurator-order') {
            // Handle order submission
            console.log('Order received:', event.data.payload);
          }
        });
      });
    }
  };
  
  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.HorseStopConfigurator.init);
  } else {
    window.HorseStopConfigurator.init();
  }
})();
