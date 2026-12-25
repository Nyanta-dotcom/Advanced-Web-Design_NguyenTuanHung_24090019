var woment = [
    {
        id: 1,
        name: "Quần jean nữ",
        code: "KO0002",
        price: "269.000 vnđ",
        oldPrice: "370.000 vnđ",
        image: "images/woman1.jpg"
    },
    {
        id: 2,
        name: "Áo khoác nữ",
        code: "VN0002",
        price: "249.000 vnđ",
        oldPrice: "369.000 vnđ",
        image: "images/woman2.jpg"
    },
    {
        id: 3,
        name: "Áo phông nữ",
        code: "US0002",
        price: "159.000 vnđ",
        oldPrice: "390.000 vnđ",
        image: "images/woman3.jpg"
    }
];

var man = [
    {
        id: 1,
        name: "The Cosmo (Đen) Quần short khaki",
        code: "KO0001",
        price: "250.000 vnđ",
        oldPrice: "350.000 vnđ",
        image: "images/man1.jpg"
    },
    {
        id: 2,
        name: "Quần baggy đen sang trọng QQ",
        code: "VN0001",
        price: "398.000 vnđ",
        oldPrice: "490.000 vnđ",
        image: "images/man2.jpg"
    },
    {
        id: 3,
        name: "Áo sơ mi trắng nam",
        code: "US0001",
        price: "300.000 vnđ",
        oldPrice: "420.000 vnđ",
        image: "images/man3.jpg"
    }
];

function renderSection(containerId, title, items) {
    var container = document.getElementById(containerId);
    container.innerHTML = '<div class="col-12"><h1 class="section-title">' + title + '</h1></div>';

    if (items.length === 0) {
        container.innerHTML += '<div class="col-12 text-center text-muted py-3">Không tìm thấy sản phẩm phù hợp.</div>';
        return;
    }

    for (let i = 0; i <= items.length - 1; i++) {
        var demo = '<div class="col-md-4 col-sm-6">';
        demo += '<div class="card">';
        demo += '<img src="' + items[i].image + '" class="card-img-top" alt="' + items[i].name + '">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + items[i].name + ' - ' + items[i].code + '</h5>';
        demo += '<div class="price-group">';
        demo += '<span class="price-new">' + items[i].price + '</span>';
        demo += '<span class="price-old">' + items[i].oldPrice + '</span>';
        demo += '</div>';
        demo += '<a href="#" class="btn btn-danger btn-order" onclick="oder(); return false;">Đặt Mua</a>';
        demo += '</div>';
        demo += '</div>';
        demo += '</div>';
        console.log(demo);
        container.innerHTML += demo;
    }
}

function listProducts() {
    renderSection("woment", "THỜI TRANG NỮ", woment);
    renderSection("men", "THỜI TRANG NAM", man);
}

function searchProducts() {
    var keyword = document.getElementById("searchInput").value.trim().toLowerCase();
    var filteredWoment = woment.filter(function (item) {
        return item.name.toLowerCase().includes(keyword) || item.code.toLowerCase().includes(keyword);
    });
    var filteredMen = man.filter(function (item) {
        return item.name.toLowerCase().includes(keyword) || item.code.toLowerCase().includes(keyword);
    });

    renderSection("woment", "THỜI TRANG NỮ", filteredWoment);
    renderSection("men", "THỜI TRANG NAM", filteredMen);
}

function setActive(el) {
    var links = document.querySelectorAll("nav.menu a");
    for (let i = 0; i < links.length; i++) {
        links[i].classList.remove("active");
    }
    el.classList.add("active");
}

function oder() {
    alert("thank you your order ");
}
