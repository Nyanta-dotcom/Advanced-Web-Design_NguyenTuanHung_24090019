
const links = document.querySelectorAll('.filter a');
const products = document.querySelectorAll('.product');

links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault(); 

    const filter = link.dataset.filter;
    products.forEach(p => {
      const show = filter === 'all' || p.dataset.category === filter;
      p.classList.toggle('hide', !show);
    });
  });
});