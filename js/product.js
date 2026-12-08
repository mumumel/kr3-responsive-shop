(function () {
  'use strict';

  // Если на странице нет блока товара — скрипт не нужен.
  const productSection = document.querySelector('.product');
  if (!productSection) return;

  // Мини-«база» товаров.
  const PRODUCTS = {
    '1': {
      title: 'Аркана на DrowRanger',
      price: 7429,
      description: 'Красивый скин на самую лучшую женщину в игре.',
      sku: 'SKU-001',
      category: 'Хиты',
      stock: 'В наличии',
      badge: 'Хит',
      badgeType: 'hit',
      image: 'images/product-1.jpg',
      imageSrcset: 'images/product-1-480.jpg 480w, images/product-1-640.jpg 640w, images/product-1-960.jpg 960w'
    },
    '2': {
      title: 'Аркана на RUDGE',
      price: 99999,
      description: 'Мы создали аркану на Вашего самого любимого героя! Ради такого не жалко денег)',
      sku: 'SKU-002',
      category: 'Скидки',
      stock: 'В наличии',
      badge: 'Скидка',
      badgeType: 'discount',
      image: 'images/product-2.jpg',
      imageSrcset: 'images/product-2-480.jpg 480w, images/product-2-640.jpg 640w, images/product-2-960.jpg 960w'
    },
    '3': {
      title: 'Аркана на TideHunter',
      price: 5200,
      description: 'Не плохой выбор для противостояния Kunkka.',
      sku: 'SKU-003',
      category: 'Новинки',
      stock: 'Под заказ',
      badge: 'Новинка',
      badgeType: 'new',
      image: 'images/product-3.jpg',
      imageSrcset: 'images/product-3-480.jpg 480w, images/product-3-640.jpg 640w, images/product-3-960.jpg 960w'
    }
  };

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || '1';
  const product = PRODUCTS[id];

  // Если товар не найден — сообщаем и скрываем действия.
  if (!product) {
    const titleEl = document.querySelector('.product__title');
    if (titleEl) titleEl.textContent = 'Товар не найден';

    const actions = productSection.querySelector('.product__actions');
    if (actions) actions.hidden = true;

    document.title = 'Товар не найден — Учебный интернет-магазин';
    return;
  }

  const priceFormatted = `${product.price.toLocaleString('ru-RU')} руб.`;

  // Заголовок вкладки
  document.title = `${product.title} — Учебный интернет-магазин`;

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = `${product.title} — Учебный интернет-магазин`;

  // Название, цена, описание
  const titleEl = document.querySelector('.product__title');
  if (titleEl) titleEl.textContent = product.title;

  const priceEl = document.querySelector('.product__price');
  if (priceEl) priceEl.textContent = `Цена: ${priceFormatted}`;

  const descEl = document.querySelector('.product__description');
  if (descEl) descEl.textContent = product.description;

  // Изображение.
  const imgEl = productSection.querySelector('.product-card__image')
             || productSection.querySelector('.product__image');
  if (imgEl) {
    imgEl.src = product.image;
    imgEl.srcset = product.imageSrcset;
    imgEl.alt = `${product.title} — скин для героя Dota 2`;
    // sizes уже задан в HTML и не зависит от товара — не трогаем
  }

  // Бейдж: показываем, только если он задан у товара
  const badgeEl = productSection.querySelector('.product-card__badge');
  if (badgeEl) {
    if (product.badge) {
      badgeEl.textContent = product.badge;
      badgeEl.dataset.type = product.badgeType || '';
      badgeEl.hidden = false;
    } else {
      badgeEl.hidden = true;
      badgeEl.textContent = '';
    }
  }

  // Характеристики в dl.product__specs (порядок: Артикул, Категория, Наличие)
  const specs = productSection.querySelectorAll('.product__specs dd');
  if (specs.length >= 3) {
    specs[0].textContent = product.sku;
    specs[1].textContent = product.category;
    specs[2].textContent = product.stock;
  }

  // Таблица характеристик (если есть на странице)
  const specSku = document.getElementById('spec-sku');
  if (specSku) specSku.textContent = product.sku;

  const specCategory = document.getElementById('spec-category');
  if (specCategory) specCategory.textContent = product.category;

  const specPrice = document.getElementById('spec-price');
  if (specPrice) specPrice.textContent = priceFormatted;

  const specStock = document.getElementById('spec-stock');
  if (specStock) specStock.textContent = product.stock;

  // Кнопка «Быстрая заявка» (модалка) — обновляем data-product для main.js
  const orderBtn = productSection.querySelector('.product-card__button[data-product]');
  if (orderBtn) orderBtn.dataset.product = product.title;

  // Ссылка «Оформить заказ» → order.html
  const orderLink = productSection.querySelector('a[href^="order.html"]');
  if (orderLink) {
    orderLink.href = `order.html?id=${id}`;
  }

  // Хлебные крошки
  const crumb = document.querySelector('.breadcrumbs__current');
  if (crumb) crumb.textContent = product.title;
})();