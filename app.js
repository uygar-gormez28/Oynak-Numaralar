//html de number sınıfa sahip tüm clslar se.ilip diziye yerleştirildi

const items = [...document.querySelectorAll(".number")];

//sayıları güncelleme functionu

const updateCount = (el) => {
  //verilen öğrenin "data-value özelliğini kullnarak hedef sayıyı al"
  const value = parseInt(el.dataset.value);

  //sayının kaç birimlik artacağını hesapla
  const increment = Math.ceil(value / 1000);

  let intialValue = 0; //başlangıç değeri

  //sayıyı artırmak için
  const increaseCount = setInterval(() => {
    intialValue += increment;

    //eğer başlangıç değeri hedef değerinden büyükse
    if (intialValue > value) {
      el.textContent = `${value}`;
      clearInterval(increaseCount);
      return;
    }

    //öğenin metnini güncelle

    el.textContent = `${intialValue} +`;
  }, 1);
};

items.forEach((item) => {
  updateCount(item);
});
