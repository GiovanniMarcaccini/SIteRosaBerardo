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
})();
