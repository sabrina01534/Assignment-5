console.log(document);

function getElement(id){
    const element=document.getElementById(id);
    return element;
}

const cartbtn=document.getElementsByClassName("cart-btn")
console.log(cartbtn);


getElement("card-box").addEventListener("click",function(e){
  console.log(e.target)
  if(e.target.className.includes("cart-btn")) {
    alert("card clicked")
    console.log(cartbtn)

    const cartBtn=e.target;

    const productTitle=cartButton.parentNode.parentNode.children[0].innerText
    // console.log(productTitle)

    const callNumber=cartButton.parentNode.parentNode.children[1].innerText

     const cartContainer=getElement("cart-container")

  

  cartContainer.append(newCart);
  const Time=getElement('time').innerText
  } 
})

 
  // console.log(Time)




