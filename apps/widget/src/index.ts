interface CommentKitConfig {
  boardSlug: string;
  container?: string;
  theme?: 'light' | 'dark';
  accentColor?: string;
}

function init(config: CommentKitConfig): void {
  const containerId = config.container ?? 'commentkit-embed';
  const container = document.getElementById(containerId);
  if (!container) {
    // eslint-disable-next-line no-console
    console.warn(`[CommentKit] Container #${containerId} not found`);
    return;
  }

  const iframe = document.createElement('iframe');
  const baseUrl =
    (window as Window & typeof globalThis & { COMMENTKIT_URL?: string })
      .COMMENTKIT_URL ?? 'https://commentkit.threestack.io';
  iframe.src = `${baseUrl}/embed/${config.boardSlug}`;
  iframe.style.width = '100%';
  iframe.style.border = 'none';
  iframe.style.minHeight = '400px';
  iframe.allow = 'clipboard-write';
  iframe.title = 'CommentKit Comments';
  container.appendChild(iframe);

  // Auto-resize via postMessage
  window.addEventListener('message', (event: MessageEvent) => {
    if (event.data?.type === 'commentkit:resize') {
      iframe.style.height = `${event.data.height as number}px`;
    }
  });
}

export { init };
