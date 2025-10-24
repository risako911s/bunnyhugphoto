// 穴埋め形式です。空いている箇所を埋めて実装してください

$(function () {
  /*=================================================
  ハンバーガ―メニュー
  ===================================================*/
  // ハンバーガーメニューをクリックした時
  $(".toggle_btn").on("click", function () {
    $("header").toggleClass("open");
  });
  // メニューのリンクをクリックした時
  $("nav a").on("click", function () {
    $("header").toggleClass("open");
  });

  /*=================================================
  Inview（画面に表示されたタイミングで処理を実行）
  ===================================================*/
  $(window).scroll(function () {
    $(".slide-left").each(function () {

      var scroll = $(window).scrollTop();

      var target = $(this).offset().top;

      var windowHeight = $(window).height();

      if (scroll > target - windowHeight + $(this).outerHeight()) {
        // outerHeight()はpaddingを含めた高さを取得する
        $(this).addClass("reason-slide-left");
      }
    });
  });

  $(window).scroll(function () {
    $(".slide-right").each(function () {

      var scroll = $(window).scrollTop();

      var target = $(this).offset().top;

      var windowHeight = $(window).height();

      if (scroll > target - windowHeight + $(this).outerHeight()) {
        // outerHeight()はpaddingを含めた高さを取得する
        $(this).addClass("reason-slide-right");
      }
    });
  });

  $(window).scroll(function () {
    $(".inview-balloon").each(function () {

      var scroll = $(window).scrollTop();

      var target = $(this).offset().top;

      var windowHeight = $(window).height();

      if (scroll > target - windowHeight + $(this).outerHeight()) {
        // outerHeight()はpaddingを含めた高さを取得する
        $(this).addClass("voice-inview-balloon");
      }
    });
  });
  // これを複数使う


  // アコーディオン
    // タイトルをクリックすると
    $(".js-accordion-title").on("click", function () {
      // クリックした次の要素を開閉
      $(this).next().slideToggle(300);
      // タイトルにopenクラスを付け外しして矢印の向きを変更
      $(this).toggleClass("open", 300);
    });


    // slick

    $(".slick-items").slick({
      arrows: false,
      autoplay: true, // 自動再生
      autoplaySpeed: 4000, // 再生速度（ミリ秒設定） 1000ミリ秒=1秒
      infinite: true, // 無限スライド
      slidesToShow: 3 ,
      centerPadding: "50px",
    });
  
    
  // $(".slick-area").slick({
  //   arrows: false,
  //   centerMode: true,
  //   responsive: [
  //     {
  //       breakpoint: 600,
  //       settings: {
  //         centerPadding: "50px",
  //         slidesToShow: 1,
  //       },
  //     },
  //   ],
  // });

});






