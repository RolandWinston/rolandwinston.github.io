/* The ordinary link opens the full-size image if dialog support is unavailable. */
(() => {
  const links = Array.from(document.querySelectorAll('a[data-project-photo]'));
  if (!links.length || !window.HTMLDialogElement) return;
  const dialog = document.createElement('dialog');
  if (!dialog.showModal) return;
  dialog.className = 'photo-dialog';
  dialog.setAttribute('aria-label', '项目画面');
  dialog.innerHTML = '<div class="photo-tools"><button type="button" class="photo-zoom" aria-pressed="false">原始大小</button><button type="button" class="photo-close">关闭</button></div><div class="photo-view" tabindex="0" aria-label="图片查看区域"><img alt=""></div>';
  document.body.append(dialog);
  const view = dialog.querySelector('.photo-view'), image = view.querySelector('img');
  const zoom = dialog.querySelector('.photo-zoom'), close = dialog.querySelector('.photo-close');
  let source;
  function setZoom(value) {
    view.classList.toggle('native', value);
    zoom.setAttribute('aria-pressed', String(value));
    zoom.textContent = value ? '适应窗口' : '原始大小';
    view.scrollTo(0, 0);
  }
  links.forEach(link => link.addEventListener('click', event => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    source = link;
    const thumbnail = link.querySelector('img');
    image.src = link.href;
    image.alt = thumbnail.alt;
    image.style.setProperty('--image-width', thumbnail.getAttribute('width')+'px');
    dialog.setAttribute('aria-label', thumbnail.alt);
    setZoom(false);
    dialog.showModal();
    close.focus();
  }));
  zoom.addEventListener('click', () => setZoom(!view.classList.contains('native')));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => source?.focus({preventScroll:true}));
})();
