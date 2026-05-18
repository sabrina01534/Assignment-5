console.log(document);

function getElement(id) {
  const element = document.getElementById(id);
  return element;
}

const cartbtn = document.getElementsByClassName("card");
console.log(cartbtn);

for (let cartButton of cartbtn) {
  console.log(cartButton);

  const callButton = cartButton.querySelector(".cart-btn")
 const heartButton = cartButton.querySelector(".fa-heart")
 console.log(heartButton.parentElement)
heartButton.parentElement.addEventListener("click",function(){
  const quantity=getElement("total-quantity").innerText
    console.log(quantity);

    const currentQuantity=Number(quantity)+1;
    getElement("total-quantity").innerText=currentQuantity
})

  // const Coin=cartButton.querySelector("coin-btn")
  // console.log(Coin)

  // Coin.addEventListener("click",function(){
  //     const count=getElement("coin").innerText
  //   console.log(count)
   
  //   const currentcount=Number(count)-20;
  //   getElement("coin").innerText=currentcount;
  // })

  callButton.addEventListener("click", function () {
    const cardTitle =cartButton.querySelector(".card-title").innerText;
    console.log(cardTitle);
    
    const callNumber=cartButton.querySelector(".call-number")
    console.log(callNumber);

    const number=parseFloat(callNumber.innerText);
    console.log(number)

    const cardContainer=getElement("cart-container")

    const newCard=document.createElement("div")
    newCard.innerHTML=`
    <div class="bg-gray-200 col-span-3 rounded-xl p-2 m-y-2 flex justify-between">
   <div>
    <h2 class="font-bold">${cardTitle}</h2>
    <h2 class="">${number}</h2>
   </div>
    <div>
     <h2>11:36:58 AM</h2>
    </div>
    </div>`;

    cardContainer.append(newCard);

  
  });

}

  // const cardContainer=getElement("cart-container");
  // cardContainer.innerTex="";

 // <h2 class="">${Time}</h2>
//  getElement("card-box").addEventListener("click",function(e){
//   // console.log(e.target)
//   if(e.target.className.includes("cart-btn")) {
//     alert("card clicked")
//     console.log(cartbtn)

//     const cartBtn=e.target;

//     const productTitle=cartButton.parentNode.parentNode.children[0].innerText
//     // console.log(productTitle)

//     const callNumber=cartButton.parentNode.parentNode.children[1].innerText

//      const cartContainer=getElement("cart-container")

//   cartContainer.append(newCart);
//   const Time=getElement('time').innerText
//   }
// })
//   // console.log(Time)
