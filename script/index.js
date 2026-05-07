console.log(document);

function getElement(id){
    const element=document.getElementById(id);
    return element;
}


// document.getElementById("cart-btn").addEventListener('click',function(){
// const title=getElement("card-title").innerText;
// const number=getElement("call-number").innerText;
// console.log(title,number)
// })


const cartbtn=document.getElementsByClassName("cart-btn")
console.log(cartbtn);


for (let cartButton of cartbtn){
// console.log(cartButton)
cartButton.addEventListener("click", function (){
  // console.log("button clicked")
  const title=cartButton.parentNode.parentNode.childNodes[0].childNodes[0].innerText
  console.log(title)
})
  
}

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




