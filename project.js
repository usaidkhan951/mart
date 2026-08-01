let themeBtn = document.getElementById("theme-btn");
themeBtn.addEventListener("click", function(){
    document.body.classList.toggle("dark");
});

let cards = document.querySelectorAll(".card");

cards.forEach(card => {
    let minusBtn = card.querySelector(".minus");
    let plusBtn = card.querySelector(".plus");
    let countSpan = card.querySelector(".count"); 
    let buyBtn = card.querySelector(".buy");
    let productName = card.querySelector("h2").innerText;

    let count = 1;

    plusBtn.addEventListener("click", function(){
        count++;
        countSpan.innerText = count;
    });

    minusBtn.addEventListener("click", function(){
        if(count > 1){
            count--;
            countSpan.innerText = count;
        }
    });

    buyBtn.addEventListener("click", function(){
        alert("✅ " + count + " x " + productName + "\nProduct Added to Cart!");
    });
});