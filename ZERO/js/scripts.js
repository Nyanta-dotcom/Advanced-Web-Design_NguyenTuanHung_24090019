// Bấm nút giỏ hàng → thông báo đã thêm sản phẩm
const buttons = document.querySelectorAll('.product button');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.parentElement.querySelector('.name').textContent; // lấy tên sản phẩm
    alert('Đã thêm "' + name + '" vào giỏ hàng');
  });
});

// Ô tìm kiếm: lọc sản phẩm theo tên, không tải lại trang
const searchForm = document.querySelector('.search');
const searchInput = searchForm.querySelector('input');

searchForm.addEventListener('submit', e => {
  e.preventDefault();
  const keyword = searchInput.value.trim().toLowerCase();
  document.querySelectorAll('.product').forEach(product => {
    const name = product.querySelector('.name').textContent.toLowerCase();
    product.style.display = name.includes(keyword) ? '' : 'none';
  });
});
