// ====================================================================
// KHU VỰC DỮ LIỆU SẢN PHẨM CỦA BẠN
// (Đã tích hợp từ file bạn cung cấp)
// ====================================================================
const products = [
    // --- PHÂN LOẠI A (GIÁ 170.000 VND) ---
    { id: 'A1', name: "Balo A1 - Mẫu Thường", price: "170.000 VND", image: "images/170/1.jpg" },
    { id: 'A2', name: "Balo A2 - Mẫu Thường", price: "170.000 VND", image: "images/170/2.jpg" },   
    { id: 'A3', name: "Balo A3 - Mẫu Thường", price: "170.000 VND", image: "images/170/3.jpg" },
    { id: 'A4', name: "Balo A4 - Mẫu Thường", price: "170.000 VND", image: "images/170/4.jpg" },
    
    // --- PHÂN LOẠI B (GIÁ 230.000 VND) ---
    { id: 'B1', name: "Balo B1 - Phổ Thông", price: "230.000 VND", image: "images/230/1.jpg" },
    { id: 'B2', name: "Balo B2 - Phổ Thông", price: "230.000 VND", image: "images/230/2.jpg" },
    { id: 'B3', name: "Balo B3 - Phổ Thông", price: "230.000 VND", image: "images/230/3.jpg" },
    { id: 'B4', name: "Balo B4 - Phổ Thông", price: "230.000 VND", image: "images/230/4.jpg" },
    { id: 'B5', name: "Balo B5 - Phổ Thông", price: "230.000 VND", image: "images/230/5.jpg" },
    { id: 'B6', name: "Balo B6 - Phổ Thông", price: "230.000 VND", image: "images/230/6.jpg" },
    { id: 'B7', name: "Balo B7 - Phổ Thông", price: "230.000 VND", image: "images/230/7.jpg" },
    { id: 'B8', name: "Balo B8 - Phổ Thông", price: "230.000 VND", image: "images/230/8.jpg" },
    { id: 'B9', name: "Balo B9 - Phổ Thông", price: "230.000 VND", image: "images/230/9.jpg" },
    { id: 'B10', name: "Balo B10 - Phổ Thông", price: "230.000 VND", image: "images/230/10.jpg" },
    { id: 'B11', name: "Balo B11 - Phổ Thông", price: "230.000 VND", image: "images/230/11.jpg" },
    { id: 'B12', name: "Balo B12 - Phổ Thông", price: "230.000 VND", image: "images/230/12.jpg" },
    { id: 'B13', name: "Balo B13 - Phổ Thông", price: "230.000 VND", image: "images/230/13.jpg" },
    { id: 'B14', name: "Balo B14 - Phổ Thông", price: "230.000 VND", image: "images/230/14.jpg" },
    { id: 'B15', name: "Balo B15 - Phổ Thông", price: "230.000 VND", image: "images/230/15.jpg" },
    { id: 'B16', name: "Balo B16 - Phổ Thông", price: "230.000 VND", image: "images/230/16.jpg" },
    { id: 'B17', name: "Balo B17 - Phổ Thông", price: "230.000 VND", image: "images/230/17.jpg" },
    { id: 'B18', name: "Balo B18 - Phổ Thông", price: "230.000 VND", image: "images/230/18.jpg" },
    { id: 'B19', name: "Balo B19 - Phổ Thông", price: "230.000 VND", image: "images/230/19.jpg" },
    { id: 'B20', name: "Balo B20 - Phổ Thông", price: "230.000 VND", image: "images/230/20.jpg" },
    { id: 'B21', name: "Balo B21 - Phổ Thông", price: "230.000 VND", image: "images/230/21.jpg" },
    { id: 'B22', name: "Balo B22 - Phổ Thông", price: "230.000 VND", image: "images/230/22.jpg" },
    { id: 'B23', name: "Balo B23 - Phổ Thông", price: "230.000 VND", image: "images/230/23.jpg" },
    { id: 'B24', name: "Balo B24 - Phổ Thông", price: "230.000 VND", image: "images/230/24.jpg" },
    { id: 'B25', name: "Balo B25 - Phổ Thông", price: "230.000 VND", image: "images/230/25.jpg" },
    { id: 'B26', name: "Balo B26 - Phổ Thông", price: "230.000 VND", image: "images/230/26.jpg" },
    
    // --- PHÂN LOẠI C (GIÁ 245.000 VND) ---
    { id: 'C1', name: "Balo C1 - Trung Cấp", price: "245.000 VND", image: "images/245/1.jpg" },
    { id: 'C2', name: "Balo C2 - Trung Cấp", price: "245.000 VND", image: "images/245/2.jpg" },
    { id: 'C3', name: "Balo C3 - Trung Cấp", price: "245.000 VND", image: "images/245/3.jpg" },
    { id: 'C4', name: "Balo C4 - Trung Cấp", price: "245.000 VND", image: "images/245/4.jpg" },
    { id: 'C5', name: "Balo C5 - Trung Cấp", price: "245.000 VND", image: "images/245/5.jpg" },
    { id: 'C6', name: "Balo C6 - Trung Cấp", price: "245.000 VND", image: "images/245/6.jpg" },
    { id: 'C7', name: "Balo C7 - Trung Cấp", price: "245.000 VND", image: "images/245/7.jpg" },
    { id: 'C8', name: "Balo C8 - Trung Cấp", price: "245.000 VND", image: "images/245/8.jpg" },
    { id: 'C9', name: "Balo C9 - Trung Cấp", price: "245.000 VND", image: "images/245/9.jpg" },

    // --- PHÂN LOẠI D (GIÁ 310.000 VND) ---
    { id: 'D1', name: "Balo D1 - Cao Cấp", price: "310.000 VND", image: "images/310/1.jpg" },
    { id: 'D2', name: "Balo D2 - Cao Cấp", price: "310.000 VND", image: "images/310/2.jpg" },
    { id: 'D3', name: "Balo D3 - Cao Cấp", price: "310.000 VND", image: "images/310/3.jpg" },
    { id: 'D4', name: "Balo D4 - Cao Cấp", price: "310.000 VND", image: "images/310/4.jpg" },
    { id: 'D5', name: "Balo D5 - Cao Cấp", price: "310.000 VND", image: "images/310/5.jpg" },
    { id: 'D6', name: "Balo D6 - Cao Cấp", price: "310.000 VND", image: "images/310/6.jpg" },
    { id: 'D7', name: "Balo D7 - Cao Cấp", price: "310.000 VND", image: "images/310/7.jpg" },
    { id: 'D8', name: "Balo D8 - Cao Cấp", price: "310.000 VND", image: "images/310/8.jpg" },

    // --- PHÂN LOẠI E (GIÁ 320.000 VND) ---
    { id: 'E1', name: "Balo E1 - Đặc Biệt", price: "320.000 VND", image: "images/320/1.jpg" },
    { id: 'E2', name: "Balo E2 - Đặc Biệt", price: "320.000 VND", image: "images/320/2.jpg" },
    { id: 'E3', name: "Balo E3 - Đặc Biệt", price: "320.000 VND", image: "images/320/3.jpg" },
    { id: 'E4', name: "Balo E4 - Đặc Biệt", price: "320.000 VND", image: "images/320/4.jpg" },
    { id: 'E5', name: "Balo E5 - Đặc Biệt", price: "320.000 VND", image: "images/320/5.jpg" },
    { id: 'E6', name: "Balo E6 - Đặc Biệt", price: "320.000 VND", image: "images/320/6.jpg" },
];
// ====================================================================

const productContainer = document.querySelector('.product-container');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn'); // Lấy tất cả các nút lọc

// Hàm tạo và hiển thị thẻ sản phẩm (Không thay đổi)
function renderProducts(itemsToRender) {
    productContainer.innerHTML = ''; 
    
    if (itemsToRender.length === 0) {
        productContainer.innerHTML = '<p style="width: 100%; text-align: center; font-size: 1.2em; color: #dc3545;">Không tìm thấy sản phẩm nào khớp với tìm kiếm hoặc bộ lọc.</p>';
        return;
    }

    itemsToRender.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');

        const img = document.createElement('img');
        img.classList.add('product-image');
        img.src = product.image; 
        img.alt = product.name;

        const name = document.createElement('h3');
        name.textContent = product.name;

        const price = document.createElement('p');
        price.textContent = product.price;

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(price);

        productContainer.appendChild(card);
    });
}

// Hàm xử lý LỌC THEO NHÓM (MỚI: Lọc dựa trên nút được click)
function handleFilter(group) {
    let filteredProducts = products;
    
    // Nếu group không phải là 'all', lọc theo tiền tố ID (A, B, C, D, E)
    if (group !== 'all') {
        filteredProducts = products.filter(product => 
            product.id.startsWith(group)
        );
    }
    
    // Reset ô tìm kiếm khi lọc theo nhóm
    searchInput.value = '';

    renderProducts(filteredProducts);
}

// Hàm xử lý tìm kiếm (Chạy sau khi nhập vào ô input)
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    // Bỏ trạng thái active của tất cả các nút lọc khi đang tìm kiếm
    filterButtons.forEach(btn => btn.classList.remove('active'));

    const filteredProducts = products.filter(product => 
        // Tìm kiếm theo tên hoặc theo ID
        product.name.toLowerCase().includes(searchTerm) || product.id.toLowerCase().includes(searchTerm)
    );
    
    renderProducts(filteredProducts);
}

// ====================================================================
// KẾT NỐI SỰ KIỆN
// ====================================================================

// 1. Lắng nghe sự kiện nhấp chuột trên các nút lọc
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const group = button.getAttribute('data-group');
        
        // Cập nhật trạng thái Active cho nút
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Chạy hàm lọc
        handleFilter(group);
    });
});


// 2. Lắng nghe sự kiện gõ phím vào ô tìm kiếm
searchInput.addEventListener('keyup', handleSearch);

// 3. Hiển thị tất cả sản phẩm khi trang web được tải
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
});