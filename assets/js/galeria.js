/**
 * galeria.js — abre as fotos dos álbuns em tela cheia.
 * Cada link dentro de .rb-album__grid aponta para a foto grande (href).
 * Navegação: setas do teclado, Esc para fechar, clique fora da foto fecha.
 */
(function () {
  'use strict';

  var links = [];
  var current = 0;
  var box, img, count, lastFocus;

  function build() {
    box = document.createElement('div');
    box.className = 'rb-lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Foto ampliada');
    box.innerHTML =
      '<button type="button" class="rb-lightbox__close" aria-label="Fechar">&times;</button>' +
      '<button type="button" class="rb-lightbox__prev" aria-label="Foto anterior">&#8249;</button>' +
      '<img alt="">' +
      '<button type="button" class="rb-lightbox__next" aria-label="Próxima foto">&#8250;</button>' +
      '<div class="rb-lightbox__count"></div>';
    document.body.appendChild(box);
    img = box.querySelector('img');
    count = box.querySelector('.rb-lightbox__count');

    box.querySelector('.rb-lightbox__close').addEventListener('click', close);
    box.querySelector('.rb-lightbox__prev').addEventListener('click', function () { show(current - 1); });
    box.querySelector('.rb-lightbox__next').addEventListener('click', function () { show(current + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
  }

  // navega só dentro do álbum da foto aberta
  function albumOf(link) {
    var grid = link.closest('.rb-album__grid');
    return Array.prototype.slice.call(grid.querySelectorAll('a'));
  }

  function show(i) {
    current = (i + links.length) % links.length;
    var link = links[current];
    img.src = link.getAttribute('href');
    img.alt = link.querySelector('img').alt;
    count.textContent = (current + 1) + ' / ' + links.length;
  }

  function open(link) {
    if (!box) build();
    lastFocus = link;
    links = albumOf(link);
    show(links.indexOf(link));
    box.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    box.querySelector('.rb-lightbox__close').focus();
  }

  function close() {
    box.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('.rb-album__grid a');
    if (!link) return;
    e.preventDefault();
    open(link);
  });

  /* ---------- Abas: mostra um álbum por vez ---------- */
  var albums = document.querySelector('.rb-albums');
  if (!albums) return;
  var sections = Array.prototype.slice.call(albums.querySelectorAll('.rb-album'));
  var tabs = Array.prototype.slice.call(albums.querySelectorAll('.rb-album-tabs a'));
  var ids = sections.map(function (sec) { return sec.id; });

  function selectAlbum(id, scroll) {
    if (ids.indexOf(id) === -1) id = ids[0];
    sections.forEach(function (sec) { sec.classList.toggle('is-active', sec.id === id); });
    tabs.forEach(function (tab) {
      var on = tab.getAttribute('href') === '#' + id;
      tab.classList.toggle('is-active', on);
      if (on) tab.setAttribute('aria-current', 'true'); else tab.removeAttribute('aria-current');
    });
    if (scroll === undefined) return; // carregamento inicial: não mexe no endereço
    if (history.replaceState) history.replaceState(null, '', '#' + id);
    if (scroll) albums.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  albums.classList.add('is-tabbed');
  selectAlbum(location.hash.slice(1));

  // capas do topo e abas trocam o álbum (as capas também rolam até ele)
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    if (ids.indexOf(id) === -1) return;
    e.preventDefault();
    selectAlbum(id, !a.closest('.rb-album-tabs'));
  });
})();
