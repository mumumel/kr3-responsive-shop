(function () {
  'use strict';

  const PRODUCTS = {
    1: { title: 'Аркана на DrowRanger', price: 7429 },
    2: { title: 'Аркана на RUDGE',       price: 99999 },
    3: { title: 'Аркана на TideHunter',  price: 5200 }
  };

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = PRODUCTS[id];

  const hidden = document.getElementById('selected-product');
  const summaryProduct = document.getElementById('summary-product');
  const summaryPrice = document.getElementById('summary-price');
  const summaryTotal = document.getElementById('summary-total');

  // Если id не передан или такого товара нет — оставляем прочерки.
  if (!product) return;

  if (hidden) hidden.value = product.title;
  if (summaryProduct) summaryProduct.textContent = product.title;

  const formattedPrice = `${product.price.toLocaleString('ru-RU')} руб.`;
  if (summaryPrice) summaryPrice.textContent = formattedPrice;
  if (summaryTotal) summaryTotal.textContent = formattedPrice;
})();