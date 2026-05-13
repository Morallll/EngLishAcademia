const courses = [
    {
        id: 1,
        name: "Tiếng Anh giao tiếp cơ bản",
        category: "Giao tiếp",
        price: 799000,
        image: "images/course-1.png",
        shortDesc: "Dành cho người muốn nói tiếng Anh tự tin trong đời sống hằng ngày.",
        description: "Khóa học Tiếng Anh giao tiếp cơ bản giúp học viên xây dựng nền tảng phát âm, từ vựng và mẫu câu thông dụng. Nội dung tập trung vào các tình huống thực tế như giới thiệu bản thân, hỏi đường, mua sắm, gọi món, đặt lịch hẹn và trò chuyện đơn giản. Phù hợp với người mới bắt đầu hoặc đã học lâu nhưng còn ngại nói."
    },
    {
        id: 2,
        name: "Tiếng Anh giao tiếp công việc",
        category: "Giao tiếp",
        price: 1299000,
        image: "images/course-2.png",
        shortDesc: "Phù hợp cho người đi làm cần giao tiếp trong môi trường công sở.",
        description: "Khóa học Tiếng Anh giao tiếp công việc tập trung vào các kỹ năng sử dụng tiếng Anh trong văn phòng như viết email, trao đổi với đồng nghiệp, họp nhóm, thuyết trình, gọi điện và xử lý tình huống công việc. Khóa học giúp học viên nói tự nhiên hơn, dùng từ chuyên nghiệp hơn và tự tin khi làm việc trong môi trường quốc tế."
    },
    {
        id: 3,
        name: "IELTS Foundation 4.0+",
        category: "IELTS",
        price: 1599000,
        image: "images/course-3.png",
        shortDesc: "Khóa nền tảng IELTS cho người mới bắt đầu luyện thi.",
        description: "IELTS Foundation 4.0+ được thiết kế cho học viên mới làm quen với IELTS. Khóa học giúp củng cố ngữ pháp quan trọng, mở rộng từ vựng học thuật và làm quen với cấu trúc bài thi Listening, Reading, Writing, Speaking. Sau khóa học, học viên có nền tảng vững hơn để tiếp tục lên band điểm cao hơn."
    },
    {
        id: 4,
        name: "IELTS Intensive 6.5+",
        category: "IELTS",
        price: 2499000,
        image: "images/course-4.png",
        shortDesc: "Lộ trình tăng tốc cho mục tiêu IELTS 6.5 trở lên.",
        description: "IELTS Intensive 6.5+ dành cho học viên đã có nền tảng và muốn tăng band nhanh. Khóa học luyện chuyên sâu 4 kỹ năng, hướng dẫn chiến thuật làm bài, cách phân tích đề Writing, phát triển ý Speaking và xử lý các dạng câu hỏi khó. Phù hợp với học viên cần chứng chỉ IELTS để xét tuyển, du học hoặc xin việc."
    },
    {
        id: 5,
        name: "TOEIC 450+ cho người mới",
        category: "TOEIC",
        price: 999000,
        image: "images/course-5.png",
        shortDesc: "Khóa TOEIC cơ bản giúp nắm cấu trúc đề và kỹ năng nghe đọc.",
        description: "TOEIC 450+ cho người mới giúp học viên làm quen với cấu trúc đề TOEIC Listening và Reading. Nội dung tập trung vào từ vựng thường gặp, ngữ pháp trọng tâm, kỹ năng nghe tranh, hỏi đáp, hội thoại và đọc hiểu cơ bản. Đây là khóa phù hợp cho sinh viên hoặc người đi làm cần nền tảng TOEIC ban đầu."
    },
    {
        id: 6,
        name: "TOEIC 700+ cấp tốc",
        category: "TOEIC",
        price: 1899000,
        image: "images/course-6.png",
        shortDesc: "Luyện đề TOEIC chuyên sâu cho mục tiêu điểm cao.",
        description: "TOEIC 700+ cấp tốc tập trung vào luyện đề, phân tích lỗi sai và cải thiện tốc độ làm bài. Học viên được hướng dẫn chiến thuật xử lý từng part, mẹo nhận diện bẫy đề, cách phân bổ thời gian và mở rộng từ vựng công sở. Phù hợp với người cần chứng chỉ TOEIC để ra trường, xét tuyển hoặc ứng tuyển công việc."
    },
    {
        id: 7,
        name: "Tiếng Anh mất gốc từ A-Z",
        category: "Mất gốc",
        price: 699000,
        image: "images/course-7.png",
        shortDesc: "Học lại tiếng Anh từ đầu, dễ hiểu và không áp lực.",
        description: "Tiếng Anh mất gốc từ A-Z dành cho học viên bị hổng kiến thức hoặc lâu ngày không sử dụng tiếng Anh. Khóa học bắt đầu từ phát âm, bảng chữ cái, từ loại, thì cơ bản, mẫu câu thông dụng và cách ghép câu đơn giản. Bài học được trình bày chậm rãi, dễ hiểu, phù hợp với người muốn bắt đầu lại từ con số 0."
    },
    {
        id: 8,
        name: "Ngữ pháp tiếng Anh thực chiến",
        category: "Mất gốc",
        price: 599000,
        image: "images/course-8.png",
        shortDesc: "Hệ thống ngữ pháp trọng tâm bằng ví dụ dễ nhớ.",
        description: "Ngữ pháp tiếng Anh thực chiến giúp học viên nắm chắc các chủ điểm quan trọng như thì, câu điều kiện, bị động, mệnh đề quan hệ, so sánh và câu gián tiếp. Khóa học không học lý thuyết khô khan mà giải thích bằng ví dụ thực tế, bài tập áp dụng và lỗi sai thường gặp. Phù hợp với học sinh, sinh viên và người đi làm cần củng cố ngữ pháp."
    }
];

let cart = [];

function formatPrice(price){
    return price.toLocaleString("vi-VN") + "đ";
}

function showPage(pageId){
    document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
    document.getElementById(pageId).classList.add("active");

    if(pageId === "cart") renderCart();
    if(pageId === "checkout") updateCheckoutTotal();

    window.scrollTo(0,0);
}

function renderCourses(list, containerId){
    const container = document.getElementById(containerId);
    container.innerHTML = "";

    list.forEach(course => {
        container.innerHTML += `
            <div class="course-card">
                <img src="${course.image}" alt="${course.name}">
                <div class="course-info">
                    <span class="tag">${course.category}</span>
                    <h3>${course.name}</h3>
                    <p class="course-desc">${course.shortDesc}</p>
                    <p class="price">${formatPrice(course.price)}</p>
                    <div class="course-actions">
                        <button onclick="viewCourse(${course.id})">Chi tiết</button>
                        <button onclick="addToCart(${course.id})">Đăng ký</button>
                    </div>
                </div>
            </div>
        `;
    });
}

function filterCourses(category){
    showPage("courses");

    if(category === "all"){
        renderCourses(courses, "course-list");
    }else{
        const filtered = courses.filter(course => course.category === category);
        renderCourses(filtered, "course-list");
    }
}

function viewCourse(id){
    const course = courses.find(item => item.id === id);
    const detail = document.getElementById("detail-content");

    detail.innerHTML = `
        <div class="detail-box">
            <img src="${course.image}" alt="${course.name}">
            <div class="detail-info">
                <span class="tag">${course.category}</span>
                <h2>${course.name}</h2>
                <p class="detail-price">${formatPrice(course.price)}</p>
                <p>${course.description}</p>
                <ul>
                    <li>Hình thức học: Online</li>
                    <li>Thời lượng: 8 - 12 tuần</li>
                    <li>Tài liệu học tập: Miễn phí</li>
                    <li>Hỗ trợ học viên trong suốt khóa học</li>
                </ul>
                <button class="primary-btn" onclick="addToCart(${course.id})">Thêm vào giỏ hàng</button>
            </div>
        </div>
    `;

    showPage("course-detail");
}

function addToCart(id){
    const course = courses.find(item => item.id === id);
    const item = cart.find(item => item.id === id);

    if(item){
        item.quantity++;
    }else{
        cart.push({...course, quantity:1});
    }

    updateCartCount();
    alert("Đã thêm khóa học vào giỏ hàng!");
}

function updateCartCount(){
    const count = cart.reduce((sum,item) => sum + item.quantity, 0);
    document.getElementById("cart-count").innerText = count;
}

function renderCart(){
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if(cart.length === 0){
        cartItems.innerHTML = '<p class="empty-cart">Giỏ hàng đang trống.</p>';
        cartTotal.innerText = "0đ";
        return;
    }

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h3>${item.name}</h3>
                    <p>${formatPrice(item.price)}</p>
                </div>
                <div class="quantity-control">
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Xóa</button>
            </div>
        `;
    });

    cartTotal.innerText = formatPrice(total);
}

function changeQuantity(id, amount){
    const item = cart.find(item => item.id === id);
    item.quantity += amount;

    if(item.quantity <= 0){
        removeFromCart(id);
    }else{
        renderCart();
        updateCartCount();
    }
}

function removeFromCart(id){
    cart = cart.filter(item => item.id !== id);
    renderCart();
    updateCartCount();
}

function updateCheckoutTotal(){
    const total = cart.reduce((sum,item) => sum + item.price * item.quantity, 0);
    document.getElementById("checkout-total").innerText = formatPrice(total);
}

function placeOrder(event){
    event.preventDefault();

    if(cart.length === 0){
        alert("Giỏ hàng đang trống!");
        showPage("courses");
        return;
    }

    const name = document.getElementById("student-name").value;
    alert("Cảm ơn " + name + "! Bạn đã thanh toán/đăng ký khóa học thành công.");

    cart = [];
    updateCartCount();
    showPage("home");
}

renderCourses(courses.slice(0,4), "featured-courses");
renderCourses(courses, "course-list");
updateCartCount();
