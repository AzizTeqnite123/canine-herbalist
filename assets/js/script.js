document.addEventListener("DOMContentLoaded", function () {
    function faqsAccordion() {
        var accordionSections = document.querySelectorAll(".accordion-item");

        if (accordionSections.length > 0) {
            var firstAccordionItemHeader = accordionSections[0].querySelector(
                ".accordion-item-header"
            );
            var firstAccordionItemBody =
                firstAccordionItemHeader.nextElementSibling;

            if (firstAccordionItemBody) {
                firstAccordionItemHeader.classList.add("active");
                firstAccordionItemBody.style.maxHeight =
                    firstAccordionItemBody.scrollHeight + "px";
            }

            for (let i = 1; i < accordionSections.length; i++) {
                var otherHeader = accordionSections[i].querySelector(
                    ".accordion-item-header"
                );
                var otherBody = otherHeader.nextElementSibling;

                if (otherBody) {
                    otherHeader.classList.remove("active");
                    otherBody.style.maxHeight = "0";
                }
            }
        }

        accordionSections.forEach((section) => {
            var accordionItemHeaders = section.querySelector(
                ".accordion-item-header"
            );
            var accordionItemBody = section.querySelector(".accordion-item-body");

            accordionItemHeaders.addEventListener("click", function () {
                var currentlyActiveHeader = document.querySelector(
                    ".accordion-item-header.active"
                );
                var currentlyActiveBody = currentlyActiveHeader
                    ? currentlyActiveHeader.nextElementSibling
                    : null;

                if (currentlyActiveHeader && currentlyActiveBody) {
                    currentlyActiveHeader.classList.remove("active");
                    currentlyActiveBody.style.maxHeight = 0;
                }

                if (accordionItemHeaders !== currentlyActiveHeader) {
                    accordionItemHeaders.classList.add("active");
                    accordionItemBody.style.maxHeight =
                        accordionItemBody.scrollHeight + "px";
                } else {
                    accordionItemHeaders.classList.remove("active");
                    accordionItemBody.style.maxHeight = 0;
                }
            });
        });
    }

    faqsAccordion();
});

document.addEventListener("DOMContentLoaded", () => {
    const loadMoreBtn = document.querySelector(".loadMoreReviews .faqsLoadingBtn");
    const spinner = document.querySelector(".load-more_spinner");
    const items = document.querySelectorAll(".faqMainRow .accordion-item");
    const faqWrapper = document.querySelector(".faqMainRow");

    let total = items.length;
    let visibleCount = 0;

    if (total === 1) {
        items[0].style.display = "block";

        faqWrapper.classList.add("single-item");

        if (loadMoreBtn) {
            loadMoreBtn.parentElement.style.display = "none";
        }
        return;
    }

    if (total <= 5) {
        visibleCount = total - 1;
    } else {
        visibleCount = 5;
    }

    items.forEach((item, index) => {
        item.style.display = index < visibleCount ? "block" : "none";
    });

    if (visibleCount >= total) {
        loadMoreBtn.parentElement.style.display = "none";
        return;
    }

    loadMoreBtn.addEventListener("click", () => {
        loadMoreBtn.style.display = "none";
        spinner.style.display = "block";

        setTimeout(() => {
            let remaining = total - visibleCount;

            if (total <= 5) {
                for (let i = visibleCount; i < total; i++) {
                    items[i].style.display = "block";
                }
                visibleCount = total;
            } else {
                let showCount = Math.min(5, remaining);

                for (let i = visibleCount; i < visibleCount + showCount; i++) {
                    items[i].style.display = "block";
                }
                visibleCount += showCount;
            }

            if (visibleCount >= total) {
                loadMoreBtn.parentElement.style.display = "none";
            } else {
                loadMoreBtn.style.display = "inline-block";
                spinner.style.display = "none";
            }
        }, 600);
    });
});

  document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("current-year").innerText = new Date().getFullYear();
  });