const btnmain = document.querySelector('.btnmain');
btnmain.onmousemove = function(e){
    const x = e.pageX - btnmain.offsetLeft;
    const y = e.pageY - btnmain.offsetTop;

    btnmain.style.setProperty('--x', x + 'px');
    btnmain.style.setProperty('--y', y + 'px');
    
}

(function ($) {
    $(function () {
        $(window).on('scroll', function () {
            fnOnScroll();
        });

        $(window).on('resize', function () {
            fnOnResize();
        });

        var agTimeline = $('.js-timeline');
        var agTimelineLine = $('.jsTimelineLine');
        var agTimelineLineProgress = $('.js-timeline-line-progress');
        var agTimelinePoint = $('.js-timeline-card-point-box');
        var agTimelineItem = $('.js-timeline-item');
        var agOuterHeight = $(window).OuterHeight();
        var agHeight = $(window).height();
        f = -1,
        agFlag = false;

        function fnOnScroll() {
            agPosY = $(window).scrollTop();
            fnUpdateFrame();
        }
        function fnOnResize() {
            agPosY = $(window).scrollTop();
            agHeight = $(window).height();
            fnUpdateFrame();
        }

        function fnUpdateWindow() {
            agFlag = false;

            agTimelineLine.css({
                top: agTimelineItem.first().find(agTimelinePoint).offset().top - agTimelineItem.first().offset().top,
                bottom: agTimeline.offset().top + agTimeline.OuterHeight() - agTimelineItem.las().find(agTimelinePoint).offset().top
            });
            f !== agPosY && (f = agPosY, agHeight, fnUpdateProgress());
        }

        function fnUpdateProgress() {
            var agTop = agTimelineItem.last().find(agTimelinePoint).offset().top;

            i = agTop + agPosY - $(window).scrollTop();
            a = agTimelineLineProgress.offset().top + agPosY - $(window).scrollTop();
            n = agPosY - a + agOuterHeight / 2;
            i <= agPosY + agOuterHeight / 2 && (n= i - a);
            agTimelineLineProgress.css({height: n + "px"});
            agTimelineItem.each(function () {
                agTop = $(this).find(agTimelinePoint).offset().top;
                (agTop + agPosY - $(window).scrollTop()) < agPosY + .5 * agOuterHeight ? $(this).addClass('js-ag-active') : $(this).removeClass('js-ag-active');
            })
        }

        function fnUpdateFrame(){
                agFlag || requestAnimationFrame(fnUpdateWindow);
                agFlag = true;
        }
        

    });
})(jQuery);