const data = {
  pastDeals: [
    {
      id: 1,
      pair: "NEAR/USDT",
      type: "SPOT · 1 мин. назад",
      profit: "58.6286%",
      date: "06.10.2023",
      goal: "Цель 4",
    },
    {
      id: 2,
      pair: "BTC/USDT",
      type: "SPOT · 1 мин. назад",
      profit: "6.82%",
      date: "06.10.2023",
      goal: "Цель 3",
    },
    {
      id: 3,
      pair: "ETH/USDT",
      type: "SPOT · 1 мин. назад",
      profit: "16.3%",
      date: "06.10.2023",
      goal: "Цель 4",
    },
    {
      id: 4,
      pair: "NEAR/USDT",
      type: "SPOT · 1 мин. назад",
      profit: "0.963%",
      date: "06.10.2023",
      goal: "Цель 4",
    },
    {
      id: 5,
      pair: "NEAR/USDT",
      type: "SPOT · 1 мин. назад",
      profit: "58.62%",
      date: "06.10.2023",
      goal: "Цель 4",
    },
  ],
};

// =========swiper===============

const dealsWrapper = document.querySelector(".deals-wrapper");

const renderDealCard = (deal) => {
  return `
    <div class="swiper-slide deal-card">
        <div class="deal-header">
            <span class="deal-pair">${deal.pair}</span>
            <span class="deal-type">${deal.type}</span>
        </div>

        <div class="deal-profit">
             <span class="deal-type">Прибыль</span> 
             <span class="profit-value">${deal.profit}</span>

            <div class="deal_container">
                <span class="deal-type"> ${deal.goal}</span>

                <div>
                    <span class="profit-date">Дата входа</span>
                    <span class="profit-date">${deal.date}</span>
                </div>
            </div>
        </div>
    </div>
  `;
};

if (dealsWrapper && data.pastDeals) {
  dealsWrapper.innerHTML = data.pastDeals.map(renderDealCard).join("");

  new Swiper(".deals-slider", {
    slidesPerView: "auto",
    spaceBetween: 20,
    scrollbar: {
      el: ".swiper-scrollbar",
      draggable: true,
    },

    freeMode: true,
    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 10,
      },

      359: {
        slidesPerView: 1.5,
        spaceBetween: 10,
      },
      480: {
        slidesPerView: 2,
        spaceBetween: 10,
      },
      640: {
        slidesPerView: 2.5,
        spaceBetween: 10,
      },
      940: {
        slidesPerView: 3.5,
        spaceBetween: 20,
      },
      1200: {
        slidesPerView: 4,
        spaceBetween: 20,
      },
      1440: {
        slidesPerView: 4.5,
        spaceBetween: 30,
      },
    },
  });
}

renderDealCard(data);