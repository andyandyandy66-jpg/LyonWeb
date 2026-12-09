//  找到 main
const content = document.getElementById("content");
// 找到所有導覽列連結
const links = document.querySelectorAll("navbar a")


// async 建立可以搭配 await 的非同步函式。 這個函式裡面允許等待讀取資料完成，再繼續處理結果。
//建立切換頁面的函式
async function showpage(page) {
    // 允許切換的頁面
    const allpages = [
        "about",
        "reservation",
        "Profession",
        "myCourse",
        "map",
        "post",
        "QA",
        "price"
    ];

    // 如果頁面名稱不對 就顯示關於我about
    if (!allpages.includes(page)) {
        page = "about";
    }



    try {
        // ==========為了雙擊可以開啟新增的=======
        let html;

        if (location.protocol === "file:") {
            html = await Promise.resolve(pageContents[page]);
        } else {
            // ==========為了雙擊可以開啟新增的=======


            const response = await fetch("./pages/" + page + ".html");

            if (!response.ok) {
                throw new Error("無法讀取頁面");
                // throw（拋出例外） 搭配 new（建立物件實例） 
                // throw new Error('錯誤訊息')
            }


            // 把 HTML 轉成文件
            // ==========如果不需要雙擊開啟了前面+const宣告html=======
            html = await response.text();
            // ===================================
        }
        // // ==========為了雙擊可以開啟新增的=======


        if (html === undefined) {
            throw new Error("無法讀取頁面");
        }

        clearObserver()


        content.innerHTML = html;


        // ==========為了雙擊可以開啟新增的=======
        content.querySelectorAll("img[src^='../']").forEach(function (img) {

            const src = img.getAttribute("src");

            img.setAttribute("src", src.replace("../", "./"));

        });
        // ==========為了雙擊可以開啟新增的=======


        // 切換到每一頁要呼叫的函式區=========================
        if (page === "Profession") {
            proMyImg();
        }

        if (page === "myCourse") {
            moveCourse();
            courseIn();
        }

        if (page === "QA") {
            QAtabs();
            QAopen();
        }

        if (page === "map") {
            bigMap();
        }

    }

    catch (error) {
        content.textContent = "頁面載入失敗";
        console.error(error);
    }

}

// 幫導覽列加入點擊事件
links.forEach(function (link) {
    // forEach() 的功能就是逐一取出集合中的每個元素，並將該元素傳入你指定的函式，執行一次函式內容。
    // 此處是為我設定的八個超連結都加入點擊事件

    link.addEventListener("click", function (event) {

        // 阻止瀏覽器原本的跳轉
        event.preventDef();

        // 取得 data-page 的值
        const page = this.dataset.page;

        showpage(page)

        history.pushState(
            { page: page }, "", "?page" + encodeURIComponent(page)
            // encodeURIComponent:  讓特殊符號變成純粹的"資料" 而非"網址指令"
        );

    });

});

//  以下是處理上一頁與下一頁

window.addEventListener("popstate", function () {
    // popstate 是 window 上的事件，用來監聽瀏覽器歷史紀錄（Session History）在同一份文件之間切換的動作
    //實作前端路由（SPA)：搭配 history.pushState() 或 history.replaceState() 改變網址卻不重新載入頁面時，用 popstate 監聽網址切換並渲染對應畫面。

    const newURL = new URLSearchParams(location.search);

    showpage(newURL.get(page) || "about");

});


// 這裡是第一次開啟網站或重新整理時顯示對應頁面
const newURL = new URLSearchParams(location.search);
// location 是瀏覽器提供的網址資訊物件
// 它只會取得網址中 ? 開始的查詢字串。

showpage(newURL.get("page") || "post");

// ============以上單頁式連結========================================================


// 公告區彈出視窗=====================================================================
const newsData = [
    {
        date: "2026.12.02",
        postClass: "工作室消息",
        title: "里昂.悠然 按摩工作室官方網站正式上線",
        content: "期盼已久里昂.悠然 按摩工作室官網於今日正式上線啦!!!!!!"
    },
    {
        date: "2026.11.28",
        postClass: "營業公告",
        title: "營業時間調整最新資訊",
        content: "老闆覺得明日11/29  會睡過頭決定公休一天"
    },
    {
        date: "2026.11.26",
        postClass: "優惠資訊",
        title: "一周限時優惠服務",
        content: "期盼已久里昂.悠然 按摩工作室官網於今日正式上線啦!!!!!!"
    },
]
// even:事件物件（Event Object）: 輸入文字 按下鍵盤 點擊按鈕 等事件
document.addEventListener("click", function (event) {
    const button = event.target.closest(".news_post");
    // 事件委派（Event Delegation)：將監聽器綁在父層容器（如 <ul>），再透過 e.target 判斷是哪個子元素（如 <li>）被點擊
    const talkBox = document.querySelector("#model_box");

    if (!talkBox) {
        return;
    }

    // 開公告============

    if (button) {
        const myPost = Number(button.dataset.post);
        // 來讀取、新增或修改 HTML 標籤上所有以 data- 開頭的自訂資料屬性（
        const news = newsData[myPost];


        if (!news) {
            return;
        }
        talkBox.querySelector("#box_date").textContent = news.date + " | " + news.postClass;
        talkBox.querySelector("#box_title").textContent = news.title;
        talkBox.querySelector(".box_text").textContent = news.content;
        talkBox.classList.add("active");
    }

    //關閉按鈕============
    if (
        event.target.id === "closeBox" ||
        event.target.id === "close_post"

    ) {
        talkBox.classList.remove("active");
    }
    // 點背景關閉
    if (event.target === talkBox) {
        talkBox.classList.remove("active");

    }
}
);

// ESC關視窗
document.addEventListener("keydown", function (event) {
    const talkBox = document.querySelector("#model_box");

    if (!talkBox) {
        return
    }

    if (event.key === "Escape") {
        talkBox.classList.remove("active")
    }
}
);


// 經歷區================================================================

function proMyImg() {
    const bigImg = document.getElementById("pro_img");
    const smallImg = document.querySelectorAll(".pro_sm_img");
    const pageNum = document.getElementById("pro_pageNum");


    const proPrev = document.getElementById("pro_prev")
    const proNext = document.getElementById("pro_next")

    const smallBox = document.querySelector(".small_img")
    const myPro = document.querySelector(".myProfession")

    const proBox = document.getElementById("proBox");
    const boxImg = document.getElementById("box_img");
    const proClsBox = document.getElementById("pro_clsBox")

    // 確認畫廊元素存在
    if (!bigImg || !pageNum || !proNext || !proPrev || !smallBox
        || !myPro || !proBox || !boxImg || !proClsBox || smallImg.length === 0) {
        return;
    }

    let proPage = 0;

    let proTimer = null

    //水平捲動置中
    function scrollSmallImg(proImg) {

        // 取得目前被選中的縮圖
        const pointImg = smallImg[proImg];

        // 取得縮圖的位置與尺寸
        const imgSize = pointImg.getBoundingClientRect();

        // 取得容器的位置與尺寸
        const boxSize = smallBox.getBoundingClientRect();

        // 1. 計算縮圖相對於容器的位置
        const relativeLeft =
            imgSize.left - boxSize.left - smallBox.clientLeft;

        // 2. 計算縮圖在完整內容中的位置
        const scrolleft =
            smallBox.scrollLeft + relativeLeft;

        // 3. 計算置中需要保留的左側空間
        const centerSpace =
            (smallBox.clientWidth - imgSize.width) / 2;

        // 4. 計算最終捲動位置
        const scrollPosition =
            scrolleft - centerSpace;

        // 5. 執行水平捲動
        smallBox.scrollTo({
            left: scrollPosition,
            behavior: "smooth"
        });

    }



    function showImg(proImg) {
        proPage = proImg;

        bigImg.src = smallImg[proImg].src;

        smallImg.forEach(function (item) {
            item.classList.remove("pro_active");
        });

        smallImg[proImg].classList.add("pro_active")

        pageNum.textContent = proImg + 1;

        scrollSmallImg(proImg);

    }

    smallImg.forEach(function (item, page) {
        item.addEventListener("click", function () {

            showImg(page)
        });
    });
    // 初始化顯示第一張圖片


    //下一張圖片
    function nextImg() {
        let nextPic = proPage + 1;

        if (nextPic >= smallImg.length) {
            nextPic = 0;
        }
        showImg(nextPic)
    }



    //上一張圖片

    function prevImg() {
        let prevPic = proPage - 1;

        if (prevPic < 0) {
            prevPic = smallImg.length - 1;
        }
        showImg(prevPic)
    }

    proNext.addEventListener("click", nextImg);
    //nextImg不需要加() 加了是立即執行  不加是等點擊後才執行

    proPrev.addEventListener("click", prevImg);
    // function prevImage() {
    // let prevIndex =
    //   (currentIndex - 1 + thumbnails.length) % thumbnails.length;
    // showImage(prevIndex);
    // }  用餘數的寫法也可以
    smallBox.addEventListener("wheel", function (event) {
        event.preventDefault();

        smallBox.scrollLeft += event.deltaY;

    }, { passive: false });


    bigImg.addEventListener("mouseenter", stopAutoPlay);
    bigImg.addEventListener("mouseleave", startAutoPlay);

    smallBox.addEventListener("mouseenter", stopAutoPlay);
    smallBox.addEventListener("mouseleave", startAutoPlay);

    bigImg.addEventListener("click", openProBox);
    proClsBox.addEventListener("click", closeProBox);

    proBox.addEventListener("click", function (event) {
        if (event.target === proBox) {
            closeProBox()
        }
    });


    showImg(0)

    startAutoPlay();

    // 自動輪播

    function startAutoPlay() {
        clearInterval(proTimer);
        // 是否允許輪播
        if (proBox.classList.contains("pro_bigBox_active") || bigImg.matches(":hover")
            || smallBox.matches(":hover")) {
            return;
        }

        proTimer = setInterval(function () {

            if (!myPro.isConnected) {
                stopAutoPlay();
                return;
            }

            nextImg();
        }, 3000);
    }

    function stopAutoPlay() {
        clearInterval(proTimer);
        proTimer = null;
    }


    // 放大圖片

    function openProBox() {
        boxImg.src = bigImg.src;
        proBox.classList.add("pro_bigBox_active");
        stopAutoPlay();
    }

    // 關大圖
    function closeProBox() {
        proBox.classList.remove("pro_bigBox_active");

        startAutoPlay();
    }
}

// 課程介紹區=======================================================

function moveCourse() {
    const courseBtn = document.querySelectorAll(".course_menu button");
    courseBtn.forEach(button => {
        button.addEventListener("click", () => {
            const targetId = button.dataset.target;
            const targetCourse = document.getElementById(targetId)
            if (targetCourse) {
                targetCourse.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });
    });
}

function courseIn() {
    clearObserver();

    const courseItem = document.querySelectorAll(".course_item");
    const observer = new IntersectionObserver((listAll) => {
        listAll.forEach(list => {
            if (list.isIntersecting && list.intersectionRatio >= 0.2) {
                // isIntersecting : 判斷是否進入可視範圍
                // intersectionRatio : 進入範圍的比例   >= 0.2 : 判斷課程與觀察範圍的交集面積是否達到 20%
                list.target.classList.add("show");

            }
            else {
                list.target.classList.remove("show");
            }

        });
    }, {
        threshold: 0.2,
        rootMargin: "-300px 0px 0px 0px"
    });

    courseItem.forEach(item => {
        observer.observe(item);
        // observe(item): 開始觀察指定元素
    })

}


// 清除觀察器
let courseObserver = null

function clearObserver() {
    if (courseObserver != null) {

        courseObserver.disconnect();

        courseObserver = null;
    }
}


// QA區==============================================

function QAtabs() {
    const tabs = document.querySelectorAll(".QAtab");
    const QAboxs = document.querySelectorAll(".QA_box");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            const getTab = tab.dataset.tab;

            tabs.forEach(item => {
                item.classList.remove("active");
            });

            QAboxs.forEach(QAbox => {
                QAbox.classList.remove("active");
            });
            tab.classList.add("active");


            document.getElementById(getTab).classList.add("active")
        });
    });
}


function QAopen() {
    const question = document.querySelectorAll(".QA_Q");
    const items = document.querySelectorAll(".QA_item")
    question.forEach(question => {
        question.addEventListener("click", () => {
            const item = question.closest(".QA_item");
            const icon = question.querySelector(".QA_icon");
            // 為避免觸發其他問題 這裡使用qusetion.querySelector
            // 而不是document.querySelector

            items.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove("active");
                    otherItem.querySelector(".QA_icon").textContent = "＋";
                }
            })

            item.classList.toggle("active");

            if (item.classList.contains("active")) {
                icon.textContent = "－";
            }
            else {
                icon.textContent = "＋"
            }
        });
    });
}


function bigMap() {

    const routeImg = document.querySelectorAll(".route_card img");
    const mapBigImg = document.getElementById("bigImg")
    const bigImgPic = document.getElementById("openImg")
    const mapImgCls = document.getElementById("imgCls")


    routeImg.forEach(img => {
        img.addEventListener("click", () => {
            bigImgPic.src = img.src;
            bigImgPic.alt = img.alt;
            mapBigImg.hidden = false;
        });
    });

    mapImgCls.addEventListener("click", () => {
        mapBigImg.hidden = true;
    });

    mapBigImg.addEventListener("click", (event) => {

        if (event.target === mapBigImg) {
            mapBigImg.hidden = true;
        }
    });

}

// 漢堡選單==================================================

const menuBtn = document.querySelector(".menu_btn");
const mobileMenu = document.querySelector(".mylist");

menuBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("active");

    menuBtn.textContent = isOpen ? "Ｘ" : "☰";

    menuBtn.setAttribute("aria-expanded, isOpen");
    menuBtn.setAttribute(
        "aria-label",
        isOpen ? "關閉選單" : "開啟選單"
    );
});

mobileMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("active")
        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "開啟選單");
    })
})