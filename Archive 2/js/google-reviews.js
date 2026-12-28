(function ($) {
  "use strict";

  $(function () {
    var $section = $(".google-reviews");
    if (!$section.length) {
      return;
    }

    var $track = $section.find(".gr-track");
    if (!$track.length || !$.fn.slick) {
      return;
    }

    var prevArrow =
      '<button type="button" class="gr-arrow gr-arrow-prev" aria-label="Previous reviews">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path>' +
      "</svg>" +
      "</button>";

    var nextArrow =
      '<button type="button" class="gr-arrow gr-arrow-next" aria-label="Next reviews">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M8.59 16.59 10 18l6-6-6-6-1.41 1.41L13.17 12z"></path>' +
      "</svg>" +
      "</button>";

    function syncExpandedState() {
      $track.toggleClass("gr-has-expanded", $section.find('.gr-read-more[aria-expanded="true"]').length > 0);
    }

    function setExpanded($button, expand) {
      var body = $button.closest(".gr-card").find(".gr-review-body").get(0);
      if (!body) {
        return false;
      }

      $button.attr("aria-expanded", expand ? "true" : "false").text(expand ? "Read less" : "Read more");
      body.classList.toggle("gr-collapsed", !expand);
      return true;
    }

    function collapseInactiveExpanded() {
      var changed = false;

      $section.find('.gr-read-more[aria-expanded="true"]').each(function () {
        var $button = $(this);
        if (!$button.closest(".slick-slide").hasClass("slick-active")) {
          setExpanded($button, false);
          changed = true;
        }
      });

      if (changed) {
        syncExpandedState();
        $track.slick("setPosition");
      }
    }

    function setupReadMore() {
      $section.find(".gr-review").each(function () {
        var $review = $(this);
        var body = $review.find(".gr-review-body").get(0);
        var $button = $review.find(".gr-read-more");

        if (!body || !$button.length) {
          return;
        }

        var isExpanded = $button.attr("aria-expanded") === "true";

        body.classList.add("gr-collapsed");
        var hasOverflow = body.scrollHeight - body.clientHeight > 2;

        if (!hasOverflow) {
          body.classList.remove("gr-collapsed");
          if (!isExpanded) {
            $button.prop("hidden", true).attr("aria-expanded", "false").text("Read more");
          }
          return;
        }

        $button.prop("hidden", false);
        if (isExpanded) {
          body.classList.remove("gr-collapsed");
        }
      });

      syncExpandedState();
    }

    $track.on("init", function () {
      window.requestAnimationFrame(function () {
        setupReadMore();
        $track.slick("setPosition");
      });
    });

    $track.slick({
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: true,
      prevArrow: prevArrow,
      nextArrow: nextArrow,
      appendArrows: $section.find(".gr-arrows"),
      dots: true,
      appendDots: $section.find(".gr-dots"),
      infinite: false,
      autoplay: false,
      speed: 500,
      cssEase: "cubic-bezier(0.22, 1, 0.36, 1)",
      swipe: true,
      draggable: true,
      touchMove: true,
      swipeToSlide: true,
      focusOnSelect: false,
      waitForAnimate: false,
      responsive: [
        {
          breakpoint: 1199,
          settings: {
            slidesToShow: 2
          }
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1
          }
        }
      ]
    });

    $track.on("afterChange", collapseInactiveExpanded);

    $section.on("click", ".gr-read-more", function () {
      var $button = $(this);
      var expand = $button.attr("aria-expanded") !== "true";

      if (!setExpanded($button, expand)) {
        return;
      }

      syncExpandedState();
      $track.slick("setPosition");
    });

    var resizeTimer;

    $(window).on("resize orientationchange", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        setupReadMore();
        collapseInactiveExpanded();
        $track.slick("setPosition");
      }, 150);
    });

    $(window).on("load", function () {
      setupReadMore();
      $track.slick("setPosition");
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        setupReadMore();
        $track.slick("setPosition");
      });
    }
  });
})(jQuery);
