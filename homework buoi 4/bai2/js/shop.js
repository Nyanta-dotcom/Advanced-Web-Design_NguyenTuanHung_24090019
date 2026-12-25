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
        name: "Áo sơ mi nam",
        code: "KO0001",
        price: "250.000 vnđ",
        oldPrice: "350.000 vnđ",
        image: "images/man1.jpg"
    },
    {
        id: 2,
        name: "Quần baggy nam",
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

function renderProducts(containerId, products) {
    var container = document.getElementById(containerId);
    container.innerHTML = "";

    if (products.length === 0) {
        container.innerHTML = '<div class="col-12 text-center text-muted py-4">Không tìm thấy sản phẩm phù hợp.</div>';
        return;
    }

    for (let i = 0; i <= products.length - 1; i++) {
        var demo = '<div class="col-md-4 col-sm-6 mb-4">';
        demo += '<div class="card product-card">';
        demo += '<img src="' + products[i].image + '" class="card-img-top" alt="' + products[i].name + '">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + products[i].name + ' - ' + products[i].code + '</h5>';
        demo += '<div class="price-row">';
        demo += '<span class="price-new">' + products[i].price + '</span>';
        demo += '<span class="price-old">' + products[i].oldPrice + '</span>';
        demo += '</div>';
        demo += '<a href="#" class="btn btn-danger btn-order" onclick="oder(\'' + products[i].name + ' - ' + products[i].code + '\'); return false;">Đặt Mua</a>';
        demo += '</div>';
        demo += '</div>';
        demo += '</div>';
        container.innerHTML += demo;
    }
}

function listProducts(keyword) {
    var query = (keyword || "").trim().toLowerCase();

    var filteredWomen = woment.filter(function (item) {
        return item.name.toLowerCase().includes(query) || item.code.toLowerCase().includes(query);
    });
    var filteredMen = man.filter(function (item) {
        return item.name.toLowerCase().includes(query) || item.code.toLowerCase().includes(query);
    });

    renderProducts("woment", filteredWomen);
    renderProducts("men", filteredMen);
}

function searchProducts(event) {
    event.preventDefault();
    var keyword = document.getElementById("searchInput").value;
    listProducts(keyword);
}

function filterCategory(category, el) {
    var links = document.querySelectorAll(".navbar-nav .nav-link");
    for (let i = 0; i < links.length; i++) {
        links[i].classList.remove("active");
    }
    if (el && el.classList.contains("nav-link")) {
        el.classList.add("active");
    } else {
        links[0].classList.add("active");
    }

    document.getElementById("section-women").style.display = (category === "all" || category === "women") ? "block" : "none";
    document.getElementById("section-men").style.display = (category === "all" || category === "men") ? "block" : "none";
}

function oder(productName) {
    alert("Thank you for your order: " + productName);
}
