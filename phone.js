const products = [
  // 1
  { name: "Xiaomi Redmi Note 14 Pro",
     price: "3 296 084 so'm",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-29/v7EZI19OSbVEPuFg3F3xS5iRIjNAjnYsATd8HmHQKrMXvIU4RpwlKiISLVd8.jpg" 
    },
// 2
  { name: "iPhone 15 Pro Max",
     price: "16 295 000 so'm",
      image: "https://olcha.uz/image/266x355/products/cdn_1/supplier/stores/1/2024-11-28/PK439EIN2oVAvX6ezVPJYOJF8X5v1kzGlRvGhIRy7Nwht9h7qbyRFx89dDVn.png" 
    },
// 3
  { name: "Redmi Note 14",
     price: "2 232 000 so'm",
     image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-29/OY5ohuZDkmuAxX40VGTlmr5cDP5HAR64EKCzNmOtXJqdA6rv9N7QkDmCghj9.jpg"
     },
// 4
  { name: "Samsung Galaxy S25 Ultra",
     price: "14 500 000 so'm",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-29/L7O3ewA0ayVVjHl0ZtukkDGBDpr2a0DiG9hb62v4QqfUBiEDWRDvBTQ6Foww.jpg"
     },
// 5
  { name: "Samsung Galaxy A55",
     price: "4 553 800 so'm", 
     image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-29/97ckzjNsRYY2xIFDrv7C6SYqD84nq4iXBjwlg2ILGVVgjiOYkCcu0zuc793S.jpg" 
    },
// 6
  { name: "Apple iPhone 16 Pro Max",
     price: "17 800 000 so'm", 
     image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-04-23/ABacr2NI4l5hkxlswKgANn8aBCZ0oU1cvb8eYW4AX5GS7AxrmJP4NbSVYAyi.jpg" 
    },
// 7
  { name: "Samsung Galaxy A16",
     price: "2 250 000 so'm",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-29/aC7oCEK8puWMKfaKeSLXA1lYrhL4YzMZlielrLpFr7CEjHvtsg5GLto7Q4CS.jpg" 
    },
// 8
  { name: "Samsung Galaxy A06",
     price: "1 704 800 so'm",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-29/pmb1oRujJ6jborxYlx6LMVTAey54qGYSQWrae3oUN9BKYccclwfX5MZkGkjj.jpg" 
    },
// 9
  { name: "Apple iPhone 15 Pro",
     price: "16 013 800 so'm",
      image: "https://olcha.uz/image/266x355/products/cdn_1/supplier/stores/1/2024-10-29/igxSauEdydM2GgnumKjD6WjPFpzBNROgGM1KPuR7KZLaNYhrAeskeMehymWL.jpg" 
    },
// 10
  { name: "Samsung Galaxy S24",
     price: "9 089 537 so'm",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-30/H2mcBZnQ6IIvA8k1ms5lzpN849kI8s1Kbn0nhS9fLqOjgSq1K4quLCK0wq3C.jpg" 
    },
  // 11
  { name: "Намлатгич Xiaomi Mi Smart Sterilization Humidifier ",
     price: "1  511  960 сўм",
      image: "https://olcha.uz/image/220x220/products/67MUFURwbTj1C0y3fbtYD0RZbGlwRXzmM3pOs6SpUNMKsFhcyOqev1xNJNTG.jpg" 
    },
// 12
  { name: "Кондиционер Artel Everest ARTSID3AW09BE Inv (09)",
     price: "4  625  000 сўм",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-10/2fTEtfD4m0ytLgCy0mCxlNdZlwvtGp1bW9fdxQjTCpxOgEAiJ6LRwQOMc0nh.jpg"
     },
// 13
  { name: "Кондиционер Artel Everest 12 Inverter ARTSID3AW12BE",
     price: " 4  892  000 сўм",
      image: "https://olcha.uz/image/220x220/products/2022-04-18/konditsioner-artel-everest-12-inverter-48040-0.jpeg" 
    },
// 14
  { name: "Кондиционер Rulls Sirius 12 Inverter",
     price: "3  578  000 сўм",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-06-26/ZDUN7ksZqx7XiVUcTvQQqXRkcoOSSUCDhlv32KRSYKJZRSAOHBnNV8jiNiVX.jpg" 
    },
// 15
  { name: " Кондиционер Ziffler Vigo 12 Inverter",
     price: "4  064  000 сўм",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-06-26/ymSgWtKjEvU7ZnXCehuumAWmH6rOJeXsnVEfVOWfGfzzOCKlo3GijOs8X2mT.jpg" 
    },
//  16
 { name: " Уй ҳайвонларини озиқлантирувчи Xiaomi Smart Pet Food Feeder",
     price: "1  170  833 сўм",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-05-21/qlgoJJMXJ00tG2Q80AT4iQ3AX1jNKTb55SngaDCZ8vxJbvCyEJk8YCxat2xo.jpg" 
    },
    // 17
     { name: " Уй ҳайвонларини озиқлантирувчи Xiaomi Smart Pet Food Feeder",
     price: "1 237 500 сўм",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-05-21/JY1UCJRKcHEzRQq7LkX3BvsM5kNRQso83MlzHI7PUTthI8cgU1Fq4VKlOah2.jpg",
     },
// 18
       { name: " Радар-детектор Neoline X-COP 7700s Black",
     price: "1 680 000 сум",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-07/jdQQlLwyBqRwbfHoKtBSGjkM0CvG5roLC3RGBCHlo2zjCH7mzb82ODbB3He3.jpg",
     },
    //  19
         { name: " адар детектор Neoline X-COP 7800s WiFI Black",
     price: "1 920 000 сум",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-07/RdJxc6HJoXodAUp98xd1u2QXUxEuEZgRlijMpjej9CIiY5j4rSwQMGHZO8Mx.jpg",
     },
    //  20
          { name: " Радар-детектор Neoline X-COP 8800S Wi-Fi Black",
     price: "2 280 000 сум",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-07/BNZKWUc7H81qHbWjaoQqForyXrKLI8L18FWOHEbhW4YQuquOIrcanzhyhLVo.jpg",
     },
// 21
          { name: " Видеорегистратор с радар-детектором Neoline",
     price: "2 820 000 сум",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-07/WpQah1iCO6puwPxVAT0PVM6t1YyQmapW1YaEl0aCy4TI5Pb0TTEhrciMJluL.jpg",
     },
    //  22
         { name: " Радар детектор Inspector Star Air",
     price: "2 535 000 сум",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-07/6BbzlC3vRAlX25Z10j3IK9R1egNtG61Um3xO5m4snkM3L3XF5jYPyKuuuyqf.jpg",
     },
    //  23
     { name: "Радар-детектор Inspector Split Air с LNA усилителем",
     price: "2 802 800 сум",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-07/VVchpHMms7wk82m6sn9Rm24MHKtF930CW9Zk1HQvIEwHU6Fp6yqjdVlSSACF.jpg",
     },
    //  24
     { name: "Видеорегистратор с радар-детектором Inspector Marlin S ",
     price: "2 519 000 сум",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-07/PZVlUORpAsYIS0nYE8flS9JmMbqJLV0fscTXsnANIImkmJZDDFZKC6TxGvO9.jpg",
     },
    //  25
       { name: "Видеорегистратор с радар-детектором Inspector Mike S",
     price: "3 200 689 сум",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-07/nI4JjB74J3Pfydk4fFfY40AQAksrrxBYx5U0fjWH6LPf6Ea9NXHenRzJY8kj.jpg",
     },
    //  26
       { name: "Радар детектор Inspector Scout LNA усилителем",
     price: "1 511 000 сум",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-07/Fkl4isDetRXYOGEz4k10lNnneUXRQKSdPGw2Asafe2ydLno5cy8xrbt0W2q2.jpg"
     },
    //  27
        { name: "Radar detektor SilverStone F1 Doppler Pro Wi-Fi",
     price: "2 694 999 сум",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-07/1aP6S6rQt1UStZTJXpXzZ0Ydsf3HZte6C3P1MYLzcRGC5WRNPuZ8vmt45gwh.jpg"
     },
    //  28
       { name: "Elliptik trenajyori Powergym E131",
     price: "3 900 000 so'm",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-01/MXfgxMAeiy8TwFebmZLt1jTOtjcbjSLd1zEMzpNEO0Ac4ECx9JN0QhPPHCc9.jpg"
     },
    //  29
       { name: "Yugurish yo‘lagi PowerGym PG-575 (15 DYuM)",
     price: "13 200 000 so'm",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-01/THZIBkgHvYWb9gBVyd2LmvfRleLGUcAWLceQrD0tlNSTsHA7xwv3IdO95s6W.jpg"
     },
    //  30
       { name: "Smart halqa A663",
     price: "510 000 so'm",
      image: "https://olcha.uz/image/266x355/products//supplier/stores/26447/pg17%2Fimage-photoroom.png"
     },
    //  31
         { name: "Eshkak eshish mashinasi PowerGym 1H",
     price: "4 800 000 so'm",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-02-06/JlIPCli8QjKMlQSjvftfMgVzUtDaJ0recGoVlUOk0h8xugg97I3BCTi2wdTa.jpg"
     },
    //  32
       { name: "Universal quvvat dastgohi «DDS-1104»",
     price: "1 600 000 so'm",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2024-03-23/22FAnnPW2uWcXshNVuHT3nRMljPuiEvNCm1AWriRtPtXp5qXnB39Q2hWdnON.jpg"
     },
    //  33
       { name: "Sozlanishi mumkin bo‘lgan gantel Feierdun",
     price: "770 000 so'm",
      image: "https://olcha.uz/image/220x220/products/MyY62VUB24AaxujcxrV5LacygN2Wuc47bZ9x560SSRc28SGivr5jE46Z8bcp.jpg"
     },
    //  34
       { name: "Yugurish yo‘lagi PowerGym PG-250M",
     price: "4 700 000 so'm",
      image: "https://olcha.uz/image/220x220/products/bmUBEBTXtEazeIS1Xe10Zrt6Mqk2JL1Oju5d0cgEYEy8exP581nefSd3AS7o.jpg"
     },
    //  35
       { name: "Noutbuk MSI Raider GE77HX 12UHS-082US i9-12900HX",
     price: "67 080 874 so'm",
      image: "https://olcha.uz/image/220x220/products/fJUCbjhIo15C5srsC1cWoTcWqPcpSCjtHodfP6MSA7NT8DDE24EsJZRo6Naf.jpg"
     },
    //  36
      { name: "Naushniki Sony WH-CH720N Black",
     price: "1 477 043 so'm",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2024-06-07/tqGChmLwX0hSVWVgVE9w74jCJgOuFRwgDQ0FXQLMA1mWoJhRi1zG9iOlaKtG.JPG"
     },
    //  37
      { name: "Besprovodnie naushniki Samsung Galaxy Buds 2 Pro",
     price: "1 500 000 so'm",
      image: "https://olcha.uz/image/220x220/products/VyPgqUqD96sheF0OHYCf3rk14n9rMUyBrMaG9zFreCRAepW4k78ktVxIbd8f.jpg"
     },
    //  38
        { name: "Apple Magic mouse 3",
     price: "1 511 000 сум",
      image: "https://olcha.uz/image/220x220/products/oeOsArYZhSFQeIFhNzxJpcrKS6IIfgYx8UAor7Qk51Y9xjkUY3t8zJdu29ve.jpg"
     },
    //  39
      { name: "Смарт-часы Apple Watch Ultra",
     price: "12  505  000 сум",
      image: "https://olcha.uz/image/220x220/products/2022-12-20/smart-chasy-apple-watch-ultra-183720-0.jpeg"
     },
    //  40
       { name: "Беспроводные наушники Apple Airpods 3",
     price: "1 918 955 сум",
      image: "https://olcha.uz/image/220x220/products/2021-10-28/besprovodnye-naushniki-apple-airpods-3-26384-0.jpeg"
     },
    //  41
      { name: "Беспроводные наушники Apple AirPods Max",
     price: "7 313 798 сум",
      image: "https://olcha.uz/image/220x220/products/2022-06-14/besprovodnye-naushniki-apple-airpods-max-white-58621-0.jpeg"
     },
    //  42
      { name: "Умная колонка Apple HomePod mini White",
     price: "2 229 360 сум",
      image: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2024-05-24/PICza77c6oC9pwoP6duGBCRYUtZIAYbfSOyPStAJE82gGRCIzkOpevYlTjOB.jpg"
     },
    //  43
       { name: "Apple Watch Series 8 45mm Silver",
     price: "5 675 000 сум",
      image: "https://olcha.uz/image/220x220/products/2022-11-14/apple-watch-series-8-45mm-silver-168582-0.jpeg"
     },




];

// claslarni joy
const openModalBtn = document.getElementById("openModal");
const closeModalBtn = document.getElementById("closeModal");
const modal = document.getElementById("modal");
const searchInput = document.getElementById("searchInput");
const container = document.getElementById("productsContainer");

// akoskani onchangelish
openModalBtn.addEventListener("click", () => {
  modal.classList.remove("hidden");
  searchInput.focus();
});

// akoshkani yoplishi
closeModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
  searchInput.value = "";
  render(products);
});

// akoshkani yopadigan joy
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modal.classList.add("hidden");
    searchInput.value = "";
    render(products);
  }
});

// karta chiqish joy
function render(list) {
  container.innerHTML = "";
  list.forEach(item => {
    container.innerHTML += `
      <div class="bg-white p-3 rounded-lg shadow hover:shadow-md transition">
        <img src="${item.image}" class="w-full h-[150px] object-contain mb-2">
        <p class="text-sm font-medium">${item.name}</p>
        <p class="text-red-600 font-semibold">${item.price}</p>
      </div>
    `;
  });
}
// hamma products lar
render(products);

// filterlidgan joy
searchInput.addEventListener("input", () => {
  const text = searchInput.value.toLowerCase();
  const filtered = products.filter(item =>
    item.name.toLowerCase().includes(text)
  );
  render(filtered);
});
