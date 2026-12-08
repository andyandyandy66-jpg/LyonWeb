const pages = {
    home: "<h2>公告</h2><p>最新公告內容</p>",
    about: "<h2>關於 Lyon</h2><p>老師介紹內容</p>",
    experience: "<h2>經歷與專長</h2><p>證照展示區</p>",
    service: "<h2>服務項目</h2><p>按摩服務介紹</p>",
    price: "<h2>收費方式</h2><p>收費資訊</p>",
    faq: "<h2>常見 Q&A</h2><p>常見問題</p>",
    booking: "<h2>立即預約</h2><p>預約資訊</p>"
};


function showPage(page) {
    const content = document.getElementById("content");

    content.innerHTML = pages[page] || pages.home;
}