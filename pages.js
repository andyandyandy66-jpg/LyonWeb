const pageContents = {
    about: `<div class="lyonbox">
    <div class="lyonfont">
        <div class="lyontitle">
            <h2 class="en_lyon">ABOUT &nbsp;LYON</h2>
            <h3 class="lyon">關於里昂老師:</h3>
        </div>

        <div class="about_box">

            <p>本身是日式整體出身，接受正統日本老師授課，並擁有單月破百指名數的實力。</p>
            <p>通過國家級政府考試，擁有國家核發合格整復員證照。</p>
            <p>通過整復師聯盟課程並授予合格整復員證書及教育委員證書。</p>
            <p>通過國際知名美式整脊權威凱慶良教授課程，授予通過證書。</p>
            <p>通過筋膜刀課程並授予證書。</p>
            <p>通過 2021 國際輔助醫學 C A M 調理保健學術論壇暨技術交流表揚大會獲獎優秀技師金獎</p>
            <p>其實現在很多老師身上都不只一個流派，</p>
            <p>複合型流派也是為了在服務客人時能有多一項技法或知識上的選擇，</p>
            <p>而我為了給客人更好的服務及認識自己身體的觀念，</p>
            <p>努力結合了各個流派上的優點，未來亦會持續學習，</p>
            <p>給您最完整的體驗與服務！</p>

        </div>
    </div>

    <div>

        <img class="lyonpic" src="../bd1bcb70-c719-406b-b611-696fbf3082c9.png" alt="Lyon">

    </div>
</div>`,

    post: `<section class="post_box">


    <div class="post_title">
        <h1 class="en_news">Latest&nbsp; News</h1>
        <h3 class="news">最新消息</h3>
    </div>

    <ul class="news_list">
        <li class="news_item">
            <button class="news_post" type="button" data-post="0">
                <span class="news_date">
                    <span class="news_day">2</span>
                    <span class="news_month">Dec. 2026</span>
                </span>
                <span class="news_info">
                    <span class="news_tag">工作室消息</span>
                    <span class="news_text">里昂.悠然 按摩工作室官方網站正式上線</span>
                </span>
                <span class="news_arrow">
                    →
                </span>

            </button>

        </li>
    </ul>

    <ul class="news_list">
        <li class="news_item">
            <button class="news_post" type="button" data-post="1">
                <span class="news_date">
                    <span class="news_day">30</span>
                    <span class="news_month">NOV. 2026</span>
                </span>
                <span class="news_info">
                    <span class="news_tag">營業公告</span>
                    <span class="news_text">營業時間調整最新資訊</span>
                </span>
                <span class="news_arrow">
                    →
                </span>
            </button>
        </li>
    </ul>
    <ul class="news_list">
        <li class="news_item">
            <button class="news_post" type="button" data-post="2">
                <span class="news_date">
                    <span class="news_day">28</span>
                    <span class="news_month">NOV. 2026</span>
                </span>
                <span class="news_info">
                    <span class="news_tag">優惠資訊</span>
                    <span class="news_text">一周限時優惠服務</span>
                </span>
                <span class="news_arrow">
                    →
                </span>
            </button>
        </li>
    </ul>

    <div class="box_none" id="model_box">
        <div class="postBox">
            <button class="close_box" id="closeBox" type="button">
                x
            </button>
            <p id="box_date"></p>
            <h2 id="box_title"></h2>
            <div class="box_line"></div>
            <p class="box_text" id="boxContent"></p>
            <button type="button" id="close_post">
                關閉公告
            </button>
        </div>
    </div>
</section>`,

    Profession: `<section class="myProfession">

    <div class="pro_title">
        <h1>Certificate & Profession</h1>
        <h2>專業證照、證書</h2>
    </div>


    <div class="pro_main">
        <button type="button" id="pro_prev">
            &#10094;
        </button>
        <img id="pro_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_1.jpg" alt="證照1">
        <button type="button" id="pro_next">
            &#10095;
        </button>

    </div>

    <div class="pro_page">
        <span id="pro_pageNum">1</span>/16
    </div>

    <!-- 縮圖區 -->
    <div class="small_img">

        <img class="pro_sm_img  pro_active" src="../證書/LINE_ALBUM_證書、獎狀_261120_1.jpg" alt="證照1">
        <img class="pro_sm_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_2.jpg" alt="證照1">
        <img class="pro_sm_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_3.jpg" alt="證照1">
        <img class="pro_sm_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_4.jpg" alt="證照1">
        <img class="pro_sm_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_5.jpg" alt="證照1">
        <img class="pro_sm_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_6.jpg" alt="證照1">
        <img class="pro_sm_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_7.jpg" alt="證照1">
        <img class="pro_sm_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_8.jpg" alt="證照1">
        <img class="pro_sm_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_9.jpg" alt="證照1">
        <img class="pro_sm_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_10.jpg" alt="證照1">
        <img class="pro_sm_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_11.jpg" alt="證照1">
        <img class="pro_sm_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_12.jpg" alt="證照1">
        <img class="pro_sm_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_13.jpg" alt="證照1">
        <img class="pro_sm_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_14.jpg" alt="證照1">
        <img class="pro_sm_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_15.jpg" alt="證照1">
        <img class="pro_sm_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_16.jpg" alt="證照1">
    <!-- =========== -->

    </div>

    <div class="pro_box" id="proBox">
        <button type="button" id="pro_clsBox">
            ｘ
        </button>

        <img id="box_img" src="../證書/LINE_ALBUM_證書、獎狀_261120_1.jpg">
    </div>

</section>`,

    myCourse: `<div class="myCoursePage">
    <div class="course_title">
        <h1>Course &nbsp;&nbsp;Introduction</h1>
        <h2>課程介紹</h2>
    </div>

    <div class="course_menu">
        <button type="button" data-target="course1">1. L.C脊椎平衡</button>
        <button type="button" data-target="course2">2. 深層痠痛指壓</button>
        <button type="button" data-target="course3">3. 日式伸展鬆筋</button>
        <button type="button" data-target="course4">4. 小臉循環拉提</button>
        <button type="button" data-target="course5">5. 腿部淋巴循環</button>
        <button type="button" data-target="course6">6. 腳底推拿按摩</button>
    </div>
    <div class="course_list">
        <section class="course_item" id="course1">
            <div class="course_img">
                <img src="../課程介紹示意圖/課程1_脊椎.png" alt="course1">
            </div>
            <div class="course_text">
                <h3>1. L.C脊椎平衡</h3>
                <p>由里昂老師結合了日式、中式、美式三種技法，以頸椎、胸椎、腰椎、骨盆為重點調整，古語言：[骨正筋柔]，從根本改善身體不適，透過調整頸部高樓到骨盆地基，將身體回到理想的平衡狀態，也引導神經系統能夠回到正常的狀態。
                </p>
            </div>
        </section>
        <section class="course_item" id="course2">
            <div class="course_img">
                <img src="../課程介紹示意圖/課程2_指壓.png" alt="course2">
            </div>
            <div class="course_text">
                <h3>2. 深層痠痛指壓</h3>
                <p>結合日式、中式、美式特有的指法，仔細地按摩放鬆僵硬緊繃的肌肉、筋膜。老師的按摩不是單純只有按摩放鬆肌肉而已，會配合當日的狀況，調整按摩力道、深度、角度、技法，並針對身體的痠痛或疲倦感，改善血液及淋巴循環血液。過程也會加入伸展動作，幫助身體恢復到靈活狀態。
                </p>
            </div>
        </section>
        <section class="course_item" id="course3">
            <div class="course_img">
                <img src="../課程介紹示意圖/課程3_鬆筋.png" alt="course3">
            </div>
            <div class="course_text">
                <h3>3. 日式伸展鬆筋－約30/60分鐘</h3>
                <p>由日本老師親自授業的日式伸展，不是只有單純的拉筋。

                    使用3種角度、力度從筋膜到深層肌肉徹底伸展，快速減輕肌肉的無力感，恢復關節原有的活動度。

                    非常適合運動不足的人拉伸身體，也推薦給運動後沒時間好好做收身操的人。

                    對於運動前預防受傷及運動後快速恢復痠痛也有效果唷！

                    怕按摩的人可做伸展課程，實際體驗身體變輕盈的感受。</p>
            </div>
        </section>
        <section class="course_item" id="course4">
            <div class="course_img">
                <img src="../課程介紹示意圖/課程4_拉提.png" alt="course4">
            </div>
            <div class="course_text">
                <h3>4. 小臉循環拉提－約30分鐘</h3>
                <p>同樣由日本老師親自授業，日本超人氣小臉按摩！

                    針對頭部、臉部及鎖骨周圍做放鬆按摩。

                    臉(頭)部骨頭是由數塊小骨頭如拼圖般組合而成。平時的托腮、側睡等，可能會造成臉部、頭部骨骼的歪斜，進而導致循環變差或是容易水腫導致氣色不好，甚至頭痛。

                    藉由骨骼調整改善頭部循環，舒緩頭部周圍各種不適問題。

                    透過左右平衡及肌肉調整，讓臉部變得清爽有精神!

                    起初會感覺到一些疼痛，隨著狀況改善過程中的疼痛感會慢慢減少。

                    讓我們的臉回到原本的理想狀態吧!
            </div>
        </section>
        <section class="course_item" id="course5">
            <div class="course_img">
                <img src="../課程介紹示意圖/課程5_小腿淋巴.png" alt="course15">
            </div>
            <div class="course_text">
                <h3>5. 腿部淋巴循環－約30/60分鐘</h3>
                <p>使用按摩油+精油，針對雙腿的淋巴結、筋膜、肌肉按摩紓緩。(女性大腿1/3處，男性大腿1/2處)

                    小腿肚被稱為人的第二心臟，課程主要針對小腿進行刺激，幫助代謝老廢物質，不僅腿部也會讓全身的循環都能改善。

                    不論是久坐久站或者本身比較急性子走路快的人，腿部常很痠很累、坐久又怕水腫，甚至常雙腳冰冷，常有這些狀況的女性或者常練腿的男性相當喜愛此課程。此課程也非常推薦給運動後的人，尤其是習慣慢跑的人，可以紓緩的同時也能更快的恢復痠痛喔！

                    懷孕後期若身體容易水腫，也可做此課程。
                </p>
            </div>
        </section>
        <section class="course_item" id="course6">
            <div class="course_img">
                <img src="../課程介紹示意圖/課程6_腳底按摩.png" alt="course6">
            </div>
            <div class="course_text">
                <h3>6. 腳底推拿按摩－約30分鐘</h3>
                <p>腳底有非常多對應身體各個部位的區塊我們稱為反射區，課程是仔細地刺激腳底反射區，以讓人感到舒服的酸痛力道刺激按壓，放鬆腳底板肌肉的同時藉由反射區改善身體各部位循環，也能對肌肉或內臟有所改善幫助。因此也推薦給容易手腳、身體冰冷或內臟方面較弱的人。

                    內臟較弱的話，不僅身體難吸收營養，體內囤積的老廢物質也無法代謝出體外，藉由反射區連動身體內各部位肌肉循環來幫身體做個大掃除喔！
                </p>
            </div>
        </section>
    </div>

</div>`,

    price: `<section class="price_page">
    <div class="priceTitle">
        <h1 class="EN_price">price</h1>
        <h2 class="CH_price">收費方式</h2>
    </div>
    <div class="price_list">
        <div class="price_item">
            <h3 class="pr_li_title">L.C脊椎平衡 + 深層痠痛指壓</h3>
            <div class="min_price">
                <span class="price_time">30分鐘/人</span>
                <span class="price_line"></span>
                <span class="price_money">800元</span>
            </div>
            <div class="min_price">
                <span class="price_time">60分鐘/人</span>
                <span class="price_line"></span>
                <span class="price_money">1600元</span>
            </div>
            <div class="min_price">
                <span class="price_time">90分鐘/人</span>
                <span class="price_line"></span>
                <span class="price_money">2200元</span>
            </div>
                        <div class="min_price">
                <span class="price_time">120分鐘/人</span>
                <span class="price_line"></span>
                <span class="price_money">2800元</span>
            </div>
        </div>

        <div class="price_item">
            <h3 class="pr_li_title">日式伸展鬆筋</h3>
            <div class="min_price">
                <span class="price_time">30分鐘/人</span>
                <span class="price_line"></span>
                <span class="price_money">800元</span>
            </div>
            <div class="min_price">
                <span class="price_time">60分鐘/人</span>
                <span class="price_line"></span>
                <span class="price_money">1400元</span>
            </div>
        </div>

        <div class="price_item">
            <h3 class="pr_li_title">腿部淋巴循環</h3>
            <div class="min_price">
                <span class="price_time">30分鐘/人</span>
                <span class="price_line"></span>
                <span class="price_money">800元</span>
            </div>
            <div class="min_price">
                <span class="price_time">60分鐘/人</span>
                <span class="price_line"></span>
                <span class="price_money">1400元</span>
            </div>
        </div>

        <div class="price_item">
            <h3 class="pr_li_title">腳底按摩</h3>
            <div class="min_price">
                <span class="price_time">30分鐘/人</span>
                <span class="price_line"></span>
                <span class="price_money">800元</span>
            </div>
            <div class="min_price">
                <span class="price_time">60分鐘/人</span>
                <span class="price_line"></span>
                <span class="price_money">1400元</span>
            </div>
        </div>

        <div class="price_item">
            <h3 class="pr_li_title">小臉循環拉提</h3>
            <div class="min_price">
                <span class="price_time">30分鐘/人</span>
                <span class="price_line"></span>
                <span class="price_money">1000元</span>
            </div>
            <div class="manyCourse">
                <p class="manyCourse_p">{混搭課程可詢問老師唷}</p>
            </div>

        </div>


    </div>


</section>

<section class="warning">
    <div class="warning_title">
        <h3>按摩前須知</h3>
    </div>
    <div class="warning_box">
        <p class="warning_p">按摩前須知，以下情況不適合按摩喔：</p>

        <ul class="warning_list">
            <li>過飽、過餓、過累</li>
            <li>脫臼、骨折、扭挫傷初期</li>
            <li>皮膚外傷、肌肉發炎</li>
            <li>生理期或懷孕期間</li>
            <li>剛開完刀</li>
            <li>正在感冒生命</li>
            <li>腫瘤或癌症病人</li>
            <li>嚴重心肺疾病</li>
            <li>服用抗凝血藥物者</li>
            <li>嚴重骨質疏鬆者(以醫生說的為主)</li>
        </ul>
    </div>
</section>`,

    QA: `<section class="QApage">
    <div class="QAtitle">
        <h1>After massage & FAQ</h1>
        <h2>按摩後反應現象 & 常見問題</h2>

    </div>
    <div class="QAtabs">
        <button type="button" class="QAtab" data-tab="reaction">
            按摩後反應
        </button>

        <button type="button" class="QAtab" data-tab="question">
            常見Q&A
        </button>
    </div>
    <div class="QAcontent">
        <div class="QA_box active" id="reaction">
            <h3>整復按摩後的反應現象</h3>
            <ol class="reaction_list">

                <li>氣血通順，全身舒暢，精神飽滿，體力充沛。（體質佳者）</li>
                <li>全身鬆弛，疲勞倦怠感，打哈欠，想睡覺。（一般體質者）</li>
                <li>處置部位或全身痠痛，四肢痠軟無力感。（缺乏運動或體弱者）</li>
                <li>舊傷、宿疾不適重現，此為常見之反應現象。</li>
                <li>下肢短期無力感，約 2-3 天，常發生於坐骨神經痛或下肢循環障礙者。</li>
                <li>發冷、全身發抖、冒冷汗，常發生於體質虛弱者。</li>
                <li>輕微之頭痛、頭脹、頭暈、心跳加快，或帶嘔吐感。</li>
                <li>排汗量增加，體味重，應多喝開水補充水份。</li>
                <li>排尿量增加、色濃味臭，約 1~7 天自然改善。</li>
                <li>排便量增加或輕微拉肚子，體重減輕，約 1~7 天自然改善。。</li>
                <li>口渴、口乾舌燥，代謝機能增強，應多喝溫開水。</li>
                <li>腸胃蠕動增快，打飽嗝、放屁，約 1~3 天。</li>
                <li>嗅覺、味覺機能改善，食慾增進容易餓。</li>
                <li>女性生理期提前，量增加，色深味濃。</li>
                <li>面皰增加，皮下組織代謝機能活化現象。</li>
                <li>皮膚搔癢、小紅點，體內不良物質經皮膚代謝。</li>
                <li>問題皮膚角質層漸進脫落，自然改善健康膚質。</li>
                <li>短暫性輕微發燒，常發生於體虛者或癌症患者。</li>

            </ol>

            <div class="reaction_notice">
                <h4>按摩後建議保養事項</h4>
                <p>整復推拿後應多喝溫開水，增加新陳代謝，促進氣血順暢，平日可常泡熱水澡或泡腳，早睡早起多運動，增強免疫力抗體效果更佳。</p>
            </div>
        </div>

        <div class="QA_box" id="question">
            <h3>常見 Q&A</h3>

            <div class="QA_group">
                <div class="QA_title">
                    <span class="QA_num">01</span>
                    <div class="QAnum_title">
                        <h3>按摩前</h3>
                        <p>Before Masage</p>
                    </div>

                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">按摩時應該要怎麼穿著?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">依據自己能最放鬆的衣著為首要條件，若無可詢問老師是否有準備。</p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">剛吃飽或很餓可以按摩嗎?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">不適合。太飽時，由於血液集中在胃部，俯臥時並不舒服，而且影響消化，並且在按摩過程可能的痠痛會導致反胃。太餓則會因為按摩促進新陳代謝，導致更加飢餓，甚至可能會造成頭暈目眩，很危險。
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">女性經期可以按摩嗎?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">可以，須先向老師溝通說明，尤其是第一次服務，經期前跟經期中一定要說。因為經血量可能會因此而增加，有可能會血崩，但適當的力道及部位可使經血更順暢，並減低經痛。
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">第一次按摩可能會產生的情況?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">一、部分的人在按摩後會有疼痛擴散情形，約持續半天，這種反應是因為破壞沾黏或硬結所引起，一般發生在第一次被按摩者，但是疼痛會逐漸消退。

                            二、有些人在按摩後引起肌肉痠痛持續半天到三天，只要在這期間痠痛有逐漸減輕，就是好的現象，通常在第一或第二次才會，第三次就會逐漸減輕，若是不習慣這種好轉過程可以告知老師，手法上跟程度上都可以做調整，若有疑問亦可於官方
                            LINE 上詢問，老師會在空檔時間盡快回覆您。</p>
                    </div>
                </div>



                <div class="QA_title">
                    <span class="QA_num">02</span>
                    <div class="QAnum_title">
                        <h3>按摩過程</h3>
                        <p>During Massage</p>
                    </div>

                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">按摩要按多大力才正確?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">每個人的疼痛接受度不同，沒有一定，原則上以不出力反抗為主，若有一點想出力反抗了即代表此時力道過大，請記得告知，千位不要忍住，大力 1 下跟小力 10
                            下得到的結果是一樣的，忍著不說反而容易受傷喔！</p>
                    </div>

                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">力道不夠深沉強勁，我該怎麼跟按摩師溝通?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">直接與按摩師溝通即可，但是需理解為何想要力道強勁些，如果只是覺得痛才有效的話，這只是個迷思而已唷，按摩還是建議合適力道即可！</p>
                    </div>

                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">按摩時覺得很癢時怎麼辦?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">按摩過程覺得癢，可告知按摩師，有些人肌肉反應較為敏感，對於外力會覺得特別癢，可以透過反覆輕拍、增加力道、放慢按摩速度等方式改善，被按摩者本身則保持平穩呼吸，避免肌肉緊張收縮，若以上幾種方式依然覺得癢，還是可以透過其他技法來舒緩該部位。
                        </p>
                    </div>

                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">按摩的過程中出現不適應該繼續忍耐?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">按摩時若有暈眩、胸悶症狀、異常疼痛，甚至心情上的不適等，最好停止按摩、儘速就醫或尋求協助，尤其是有呼吸困難、走路不穩，應先適度休息，趕快就診。</p>
                    </div>

                </div>




                <div class="QA_title">
                    <span class="QA_num">03</span>
                    <div class="QAnum_title">
                        <h3>按摩後</h3>
                        <p>After Massage</p>
                    </div>

                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">按摩造成痠痛多久該消除?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">身體具有自我修復機制，按摩造成的痠痛約 2 至 3
                            天(此為正常現象)，並且痠痛感會明顯逐漸減輕，約一周後原本身體的痠痛也會跟著消失，若錯誤按摩的不適感可能會超過一周以上，並且痠痛及不適感不會逐漸減輕，若有疑慮歡迎聯絡，會跟您做說明！
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">如何減緩按摩後不適症狀?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">按摩後須多喝溫水及充足的休息，喝水加速疲勞物質代謝，休息讓身體好好修復，並避免直接接觸冷空氣(電扇冷氣對著吹，尤其是刮痧或拔罐部位)，注意保暖以避免肌肉因寒冷而快速收縮加重酸痛。
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">按摩後出現身體沉重、想睡、口乾、流汗、更累等現象正常嗎?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">此為正常現象；使用身體會產生疲勞物質、老廢物質等，隨著肌肉的緊繃這類物質會堆積在肌肉中無法被代謝，上述情況是代表身體裡的疲勞物質、老廢物質等正在被排解出來的好轉反應，此時身體會希望您去好好睡覺休息，讓大腦可以好好分配身體裡的工作。
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">為什麼有些人按摩完會想睡覺，有些人則睡不著?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">通常氣血較虛的人經過按摩由於加速新陳代謝，身體會變得疲倦因此會想休息，而氣血較旺盛的人則因為血液循環變好的緣故而造成精神更好，但是無論哪個現象，都建議按摩完可以好好休息讓身體有時間修復。
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">經過全身按摩完，我還能去運動嗎?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">按摩後都會建議您多休息，且不要進行太過高亢的活動，避免肌肉又緊繃起來，若是想流流汗，建議可以慢慢的散個步，或泡個熱水澡加入循環。
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">按摩後發熱出汗正常嗎?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">正常，按摩會加速體內循環，出汗發熱正是按摩有用的證明。
                    </div>
                </div>




                <div class="QA_title">
                    <span class="QA_num">04</span>
                    <div class="QAnum_title">
                        <h3>按摩相關知識</h3>
                        <p>Massage Knowledge</p>
                    </div>

                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">按摩常聽到氣結，什麼是氣結、硬結?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">何謂氣結：氣滯即所謂氣鬱，或稱氣結，是指人體某一部份，或某臟腑經絡的氣機阻滯、運行不暢所表現之症狀，常見的原因來自荷爾蒙的問題或維他命缺乏、長期的壓力累積壓力造成、飲食煙酒過度、缺乏運動等引發循環代謝不良。

                            何謂硬結：又稱肌肉結節，肌肉結節是肌肉纖維中變硬發緊的部位，這部分肌肉即使是在沒有被使用的情況下也處在緊張的狀態。結節在身體各處肌肉都有可能發生，特別是在肩頸部和腰背部。

                            小知識：其實現在大多數老師說的氣結、硬結、結塊、沾黏塊等，大多數都是指肌肉結節</p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">身體沒有痠痛可以按摩嗎?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">如同之前所說，按摩主要是在恢復自身修復力，所以身體毫無疼痛的人而言，可以促進血液循環、消除疲勞、解除壓力感，精神上會有煥然一新的效果，但是如果以「治療疼痛」的觀點上來說，按摩只是其中一個方法，因對症給予處方才是良策。
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">多久按摩一次最合適?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">依據個人需求而定，看按完後身體會不會痠痛，痠痛持續多久，並根據身體情況制定較為適合的頻率才是最正確的，按摩種類的不同也影響每次按摩的間隔時間，原則上要讓身體有足夠的時間修復。
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">頭痛可以透過按摩來改善嗎?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">導致頭痛的原因有很多種，有些壓力或肌肉互相拉扯引起的頭痛，可以透過按摩釋放壓力放鬆肌肉肌膜間的拉力來達到舒緩頭痛的目的。如透過按摩等方式等，仍無法改善頭痛症狀，還是建議就醫檢查找出問題。(若有長期頭痛的情況也有可能是慢性病，請記得告知老師，會做手法上的調整，但是慢性病屬疾病，還是要去醫院處理喔!)
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">按摩可以消炎?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">可以，按摩可以舒緩肌肉、輔助循環代謝，但不當按摩在發炎患處，只會越按越腫，甚至引起併發症，因此若懷疑自己發炎可以直接與老師溝通喔。
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">落枕可以按摩嗎?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">勿直接朝患部按摩，應藉由其他方式、部位等，間接進行調理。
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">按摩能預防疾病發生?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">按摩是通過按摩釋放壓力、刺激末梢神經、促進血液、淋巴循環及代謝過程，除了能改善痠痛問題，主要是恢復自身的修復力，間接輔助自身健康。
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">腳底按摩、拍痧、桑拿、泰式按摩、美體按摩、筋絡推拿等數十種按摩，種類這麼多我該怎麼選擇?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">由於按摩師是透過雙手或道具直接接觸肢體，因此與按摩師之間的信賴感非常的重要，而這種信賴也來自於按摩的感受，選擇自己認為最適合的按摩方式，加上專業認真且態度良好的按摩師，不管是哪種按摩都具有一定的放鬆效果。可考量價錢、便利性、環境、按摩師、按摩手法等決定今後的最佳按摩地點。
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">現在各種流派這個多，究竟哪個比較好?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">其實說到底，不論傳統整復、日式整體、美式整脊、純指壓或按摩等，都是在針對對象的不舒服做不同方式的處理，各有千秋沒有誰比誰好，只有風格和過程適不適合您而已，例如傳統整復多運用指肘做按壓撥揉槓桿調整等技法，大多為徒手，過程較為痠痛；日式整體，在指壓按摩的基礎上加上被動伸展，對於筋膜的拉伸有很好的幫助；美式整脊會更加科學的利用工具輔助，可以多方面嘗試，找到自己最喜歡最有用的即可。
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">按摩越痛代表病情越嚴重?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">不一定，依據按摩的手法、部位、力道不同，可能會有不同程度上的疼痛，建議可直接詢問老師，是否正常或是要減輕力道、換個手法等。
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">通則不痛，痛則不通?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">此為中醫說法，認為氣血不通之處，在疏理時會特別疼痛，這是老前輩們的智慧與經驗，但是同時按得太大力也是會痛的，如果因此越痛越按大力，不但不能行氣活血，而且，按摩時若用力不當，又或按壓部位出錯，反而越按越傷，更有可能撕裂頸動脈，引致中風等，因此還是建議合適力道，多次操作就好。
                        </p>
                    </div>
                </div>

                <div class="QA_item">
                    <button class="QA_Q">
                        <span class="QA_mark">Q.</span>
                        <span class="QA_Qtext">有些按摩師會「啪骨」、「Lock 頸」或「踩背」等療程安全嗎?</span>
                        <span class="QA_icon">＋</span>
                    </button>

                    <div class="QA_A">
                        <span class="QA_mark">A.</span>
                        <p class="QA_Atext">在不清楚老師程度及不信任的情況，不建議輕易嘗試上述技巧，因為大多老師並沒有接受嚴格人體結構的學習，按摩前亦未有先摸骨或照 X
                            光的習慣，甚至很多老師為追求喀喀的聲音，在力道上容易用力過猛，稍一不慎，可令錯位傷上加傷，影響活動能力，甚至有生命危險。

                            小知識：其實調整脊椎的過程是不會痛的，而且調整時不需要很大力，所以若是被調整時會痛，或者發現老師施力很大力時，建議當場拒絕調整骨頭，以免受傷。
                        </p>
                    </div>
                </div>

            </div>
        </div>

    </div>


</section>`,

    map: `<section class="map">

    <div class="map_title">
        <h1>Location</h1>
        <h2>工作室位置</h2>
    </div>

    <div class="map_top">
        <div class="left_map">
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3614.800210231939!2d121.5481593287673!3d25.040853385560638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjXCsDAyJzI3LjAiTiAxMjHCsDMzJzAyLjUiRQ!5e0!3m2!1szh-TW!2stw!4v1796684155549!5m2!1szh-TW!2stw"
                width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"></iframe>

            <a class="map_nav" href="https://maps.app.goo.gl/kjuQ96zy2eDDtFC16" target="_blank">
                開啟 Google Maps 地圖導航
            </a>

        </div>

        <div class="right_map">
            <h3>交通資訊</h3>

            <div class="map_addr">
                <h4>工作室地址</h4>
                <p>台北市大安區忠孝東路四段170巷6弄2號2樓之1 B室</p>
            </div>



            <div class="map_MRT">
                <h4>捷運移動路線</h4>
                <p>忠孝敦化3號出口（明曜百貨）
                    → 右迴轉（騎樓下）
                    → 看到MANGO服飾店左轉
                    → 普諾麵包坊對面鐵門／
                    全家便利超商旁邊鐵門
                </p>

            </div>

            <div class="mar_exit">
                <h4>捷運出口說明</h4>
                <p>3號出口－手扶梯上下都有</p>
                <p>4號出口－沒有手扶梯</p>
                <p>5號出口－手扶梯只有往上</p>
                <p>路線簡單，可自由選擇出口。</p>
            </div>
        </div>
    </div>


    <div class="map_down">
        <div class="map_guide">
            <h1>Route Guide</h1>
            <h2>實際路線指引</h2>
            <p>點擊圖片即可放大觀看</p>
        </div>


        <div class="img_list">
            <div class="route_card">
                <img src="../路線圖/LINE_ALBUM_地址、路線圖_261120_3.jpg" alt="路線圖1">
                <span>STEP 01</span>
                <p>尋找3號出口</p>
            </div>

            <div class="route_card">
                <img src="../路線圖/LINE_ALBUM_地址、路線圖_261120_4.jpg" alt="路線圖2">
                <span>STEP 02</span>
                <p>搭乘兩段手扶梯 ＊手扶梯有兩段唷</p>
            </div>

            <div class="route_card">
                <img src="../路線圖/LINE_ALBUM_地址、路線圖_261120_5.jpg" alt="路線圖3">
                <span>STEP 03</span>
                <p>出站後右迴轉 ＊走騎樓不用曬太陽</p>
            </div>

            <div class="route_card">
                <img src="../路線圖/LINE_ALBUM_地址、路線圖_261120_6.jpg" alt="路線圖4">
                <span>STEP 04</span>
                <p>MANGO服飾店前的巷子左轉</p>
            </div>

            <div class="route_card">
                <img src="../路線圖/LINE_ALBUM_地址、路線圖_261120_7.jpg" alt="路線圖5">
                <span>STEP 05</span>
                <p>一直走到全家</p>
            </div>

            <div class="route_card">
                <img src="../路線圖/LINE_ALBUM_地址、路線圖_261120_8.jpg" alt="路線圖6">
                <span>STEP 06</span>
                <p>全家旁的鐵門就是囉</p>
            </div>

            <div class="route_card">
                <img src="../路線圖/LINE_ALBUM_地址、路線圖_261120_9.jpg" alt="路線圖7">
                <span>STEP 07</span>
                <p>按下白色門鈴</p>
            </div>

        </div>
    </div>



    <div class="big_img" id="bigImg" hidden>
        <span class="img_cls" id="imgCls">
            Ｘ
        </span>

        <img id="openImg" alt="放大路線圖">

    </div>



</section>`,

    reservation: `<section class="reservation_page">

    <div class="reservation_title">
        <h1>Reservation</h1>
        <h2>立即預約</h2>
    </div>

    <div class="reservation_content">
        <h3>預約方式</h3>
        <p>預約主要以時間長短為主，時間內可以跟里昂老師
            討論適合您的課程組合。</p>

        <p>若只想針對部分部位進行服務，
            也提供部位性的收費方式。
            若有任何疑問，歡迎直接與老師討論！
        </p>
    </div>


    <div class="reservation_call">
        <div class="lyon_phone">

            <svg class="phone_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
                aria-hidden="true">

                <path d="M22 16.92v3a2 2 0 0 1-2.18 2
             19.79 19.79 0 0 1-8.63-3.07
             19.5 19.5 0 0 1-6-6
             19.79 19.79 0 0 1-3.07-8.67
             A2 2 0 0 1 4.11 2h3
             a2 2 0 0 1 2 1.72
             12.84 12.84 0 0 0 .7 2.81
             2 2 0 0 1-.45 2.11L8.09 9.91
             a16 16 0 0 0 6 6l1.27-1.27
             a2 2 0 0 1 2.11-.45
             12.84 12.84 0 0 0 2.81.7
             A2 2 0 0 1 22 16.92z">
                </path>

            </svg>

            <h3>電話預約</h3>
            <p>里昂老師</p>
            <a class="phone_num" href="tel:0930689599">
                0930-689-599
            </a>

            <a class="phone_btn" href="tel:0930689599">
                立即撥打電話
            </a>

        </div>


        <div class="lyon_line">
            <h3>LINE 預約</h3>
            <a class="lyon_QR" href="line://ti/p/~@537ateau">
                <img src="../課程介紹.收費.預約方式/LINE_QR.png" alt="">
            </a>

            <p>LINE ID:@537ateau</p>

            <a class="lyon_line_btn" href="line://ti/p/~@537ateau">
                加入 LINE 好友
            </a>

            <span>點擊或掃描 QR Code</span>
        </div>
    </div>


</section>`
};



