
var products = {
    'white': {
        
        'plain': {
            'unit_price': 5.12,
            'photo': 'img/v-white.jpg' 
        },
        'printed': {
            'unit_price': 8.95,
            'photo': 'img/v-white-personalized.jpg' 
        }
    },
    
    'colored': {
        'plain': {
            'unit_price': 6.04,
            'photo': 'img/v-color.jpg' 
        },
        'printed': {
            'unit_price': 9.47,
            'photo': 'img/v-color-personalized.png' 
        }
    }
}


// Search params

var search_params = {
    "quantity": "",
    "color": "",
    "quality": "",
    "style": "",
}




// Solution:

// changing the shits according to quality

// function when the coloursed are picked
var whiteButton = document.getElementById("white");
var colouredButton = document.getElementById("colored");
var clickedBtnColor="#4B6584"
var unclickedBtnColor="white"
var textClickedColor="white"
var textUnclickedColor="black"
var selelectedOption = document.getElementById("style");
var imageSelected = document.getElementById("photo-product");
var whitePickedBtn=false;
var colouredPickedBtn=false
var pickedOption="printed";
var selectedQuantity = document.getElementById("quantity");
var unitPrice;
var pickedQuantity=document.getElementById("quantity").value;
var basicQualityId = document.getElementById("q150");
var highQualityId = document.getElementById("q190");
var BasicQualityBtn=true;
var HighQualityBtn=false;
var resultQuality = document.getElementById("result-quality");

//function: When button is clicked it activate the basicquality
function basicQuality(){
    BasicQualityBtn=true;
    HighQualityBtn=false;
    basicQualityId.style["background-color"]=clickedBtnColor;
    basicQualityId.style.color=textClickedColor
    highQualityId.style["background-color"]=unclickedBtnColor;
    highQualityId.style.color=textUnclickedColor;
    resultQuality.innerHTML = "Basic";
    if (whiteButton == true) {
        if (pickedOption == "plain") {
            var photoPlain = products.white.plain.photo;
            document.getElementById("result-style").innerHTML = pickedOption
            document.getElementById("result-color").innerHTML = whiteButton.innerHTML;
            if (BasicQualityBtn == true) {
                pickedPrice = products.white.plain.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateBasicPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            else {
                pickedPrice = products.white.plain.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }

            return imageSelected.src = photoPlain;
        }
        else {
            var photoColoured = products.white.printed.photo;
            document.getElementById("result-style").innerHTML = pickedOption
            document.getElementById("result-color").innerHTML = whiteButton.innerHTML;
            if (BasicQualityBtn == true) {
                pickedPrice = products.white.printed.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateBasicPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            else {
                pickedPrice = products.white.printed.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            return imageSelected.src = photoColoured;
        }
    }
    else {
        if (pickedOption == "plain") {
            var photoPlain = products.colored.plain.photo;
            document.getElementById("result-style").innerHTML = pickedOption
            document.getElementById("result-color").innerHTML = colouredButton.innerHTML;
            if (BasicQualityBtn == true) {
                pickedPrice = products.colored.plain.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateBasicPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            else {
                pickedPrice = products.colored.plain.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            return imageSelected.src = photoPlain;
        }
        else {
            var photoColoured = products.colored.printed.photo;
            var photoPlain = products.white.plain.photo;
            document.getElementById("result-style").innerHTML = pickedOption
            document.getElementById("result-color").innerHTML = colouredButton.innerHTML;
            if (BasicQualityBtn == true) {
                pickedPrice = products.colored.printed.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateBasicPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            else {
                pickedPrice = products.colored.printed.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))

            }
            return imageSelected.src = photoColoured;
        }
    }

}
//function: When button is clicked it activate the highquality
function highQuality() {
    BasicQualityBtn = false;
    HighQualityBtn = true;
    resultQuality.innerHTML="High";
    basicQualityId.style["background-color"]=unclickedBtnColor;
    basicQualityId.style.color=textUnclickedColor
    highQualityId.style["background-color"]=clickedBtnColor;
    highQualityId.style.color=textClickedColor;

    if (whiteButton==true){
        if (pickedOption == "plain") {
            var photoPlain = products.white.plain.photo;
            document.getElementById("result-style").innerHTML = pickedOption
            document.getElementById("result-color").innerHTML = whiteButton.innerHTML;
            if (BasicQualityBtn == true) {
                pickedPrice = products.white.plain.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateBasicPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            else {
                pickedPrice = products.white.plain.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }

            return imageSelected.src = photoPlain;
        }
        else {
            var photoColoured = products.white.printed.photo;
            document.getElementById("result-style").innerHTML = pickedOption
            document.getElementById("result-color").innerHTML = whiteButton.innerHTML;
            if (BasicQualityBtn == true) {
                pickedPrice = products.white.printed.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateBasicPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            else {
                pickedPrice = products.white.printed.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            return imageSelected.src = photoColoured;
        }
    }
    else{
        if (pickedOption == "plain") {
            var photoPlain = products.colored.plain.photo;
            document.getElementById("result-style").innerHTML = pickedOption
            document.getElementById("result-color").innerHTML = colouredButton.innerHTML;
            if (BasicQualityBtn == true) {
                pickedPrice = products.colored.plain.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateBasicPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            else {
                pickedPrice = products.colored.plain.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            return imageSelected.src = photoPlain;
        }
        else {
            var photoColoured = products.colored.printed.photo;
            var photoPlain = products.white.plain.photo;
            document.getElementById("result-style").innerHTML = pickedOption
            document.getElementById("result-color").innerHTML = colouredButton.innerHTML;
            if (BasicQualityBtn == true) {
                pickedPrice = products.colored.printed.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateBasicPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            else {
                pickedPrice = products.colored.printed.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))

            }
            return imageSelected.src = photoColoured;
        }
    }

}
// Function to calculate basic price
function calculateBasicPrice(Unit,Quantity){
    amount=Unit*Quantity;
    if (Quantity >= 1000) {
        discount = amount - (0.2 * amount);
        return discount.toFixed(2)
    }
    else if (Quantity >= 500) {
        discount = amount - (0.12 * amount);
        return discount.toFixed(2)
    }
    else if (Quantity >= 100) {
        discount = amount - (0.05 * amount);
        return discount.toFixed(2)
    }
    else {
        return amount.toFixed(2)
    }
}
// 2. Apply the following discounts for higher quantities:
// 1: above 1.000 units - 20% discount
// 2: above 500 units - 12% discount
// 3: above 100 units - 5% discount
function calculateHighPrice(Unit, Quantity) {
    amount = Unit * Quantity;
    amount+=(0.12*amount);
    amount=amount.toFixed(2);
    if (Quantity>=1000){
        discount=amount -(0.2*amount);
        return discount.toFixed(2)
    }
    else if (Quantity>=500){
        discount = amount - (0.12 * amount);
        return discount.toFixed(2)
    }
    else if (Quantity>=100){
        discount = amount - (0.05 * amount);
        return discount.toFixed(2)
    }
    else{
        return amount
    }
}


// Both button actions when clicked
basicQualityId.addEventListener("click",basicQuality)
highQualityId.addEventListener("click", highQuality)

function whiteBtn(){
    whitePickedBtn=true;
    colouredPickedBtn=false;
    if (pickedOption=="plain"){
        var photoPlain=products.white.plain.photo;
        document.getElementById("result-style").innerHTML=pickedOption
        document.getElementById("result-color").innerHTML=whiteButton.innerHTML;
        if (BasicQualityBtn==true){
            pickedPrice=products.white.plain.unit_price;
            document.getElementById("result-quantity").innerHTML=pickedQuantity;
            document.getElementById("total-price").innerHTML=calculateBasicPrice(parseFloat(pickedPrice),parseInt(pickedQuantity))  
        }
        else{
            pickedPrice = products.white.plain.unit_price;
            document.getElementById("result-quantity").innerHTML = pickedQuantity;
            document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
        }

        return imageSelected.src=photoPlain;   
    }
    else{
        var photoColoured=products.white.printed.photo;
        document.getElementById("result-style").innerHTML = pickedOption
        document.getElementById("result-color").innerHTML = whiteButton.innerHTML;
        if (BasicQualityBtn == true) {
            pickedPrice = products.white.printed.unit_price;
            document.getElementById("result-quantity").innerHTML = pickedQuantity;
            document.getElementById("total-price").innerHTML = calculateBasicPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
        }
        else {
            pickedPrice = products.white.printed.unit_price;
            document.getElementById("result-quantity").innerHTML = pickedQuantity;
            document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
        }
        return imageSelected.src = photoColoured;
    }

}

function colouredBtn() {
    whitePickedBtn = false;
    colouredPickedBtn = true;
    if (pickedOption == "plain") {
        var photoPlain = products.colored.plain.photo;
        document.getElementById("result-style").innerHTML = pickedOption
        document.getElementById("result-color").innerHTML = colouredButton.innerHTML;
        if (BasicQualityBtn == true) {
            pickedPrice = products.colored.plain.unit_price;
            document.getElementById("result-quantity").innerHTML = pickedQuantity;
            document.getElementById("total-price").innerHTML = calculateBasicPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
        }
        else {
            pickedPrice = products.colored.plain.unit_price;
            document.getElementById("result-quantity").innerHTML = pickedQuantity;
            document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
        }
        return imageSelected.src = photoPlain;
    }
    else {
        var photoColoured = products.colored.printed.photo;
        var photoPlain = products.white.plain.photo;
        document.getElementById("result-style").innerHTML = pickedOption
        document.getElementById("result-color").innerHTML = colouredButton.innerHTML;
        if (BasicQualityBtn == true) {
            pickedPrice = products.colored.printed.unit_price;
            document.getElementById("result-quantity").innerHTML = pickedQuantity;
            document.getElementById("total-price").innerHTML = calculateBasicPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
        }
        else {
            pickedPrice = products.colored.printed.unit_price;
            document.getElementById("result-quantity").innerHTML = pickedQuantity;
            document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
        
        }
        return imageSelected.src = photoColoured;
    }
}

whiteButton.addEventListener("click",whiteBtn);
colouredButton.addEventListener("click", colouredBtn)

selelectedOption.onchange=function(){
    pickedOption=this.value;
    console.log(pickedOption)
    if (pickedOption=="plain" && whitePickedBtn==true){
        whiteBtn();
        return imageSelected.src=products.white.plain.photo;
    }
    else if (pickedOption == "plain" && colouredPickedBtn == true ){
        colouredBtn();
        return imageSelected.src = products.colored.plain.photo;
    }
    else if (pickedOption == "printed" && whitePickedBtn == true) {
        whiteBtn();
        return imageSelected.src = products.white.printed.photo;
    }    
    else if (pickedOption == "printed" && colouredPickedBtn == true) {
        colouredBtn();
        return imageSelected.src = products.colored.printed.photo;
    }
}


// Additional pricing rules:

// 1. The prices above are for Basic quality (q150).
// The high quality shirt (190g/m2) has a 12% increase in the unit price.





selectedQuantity.onchange=function(){
    pickedQuantity=this.value;
    if (whitePickedBtn == true) {
        if (pickedOption == "plain") {
            var photoPlain = products.white.plain.photo;
            document.getElementById("result-style").innerHTML = pickedOption
            document.getElementById("result-color").innerHTML = whiteButton.innerHTML;
            if (BasicQualityBtn == true) {
                pickedPrice = products.white.plain.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateBasicPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            else {
                pickedPrice = products.white.plain.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }

            return imageSelected.src = photoPlain;
        }
        else {
            var photoColoured = products.white.printed.photo;
            document.getElementById("result-style").innerHTML = pickedOption
            document.getElementById("result-color").innerHTML = whiteButton.innerHTML;
            if (BasicQualityBtn == true) {
                pickedPrice = products.white.printed.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateBasicPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            else {
                pickedPrice = products.white.printed.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            return imageSelected.src = photoColoured;
        }
    }
    else {
        if (pickedOption == "plain") {
            var photoPlain = products.colored.plain.photo;
            document.getElementById("result-style").innerHTML = pickedOption
            document.getElementById("result-color").innerHTML = colouredButton.innerHTML;
            if (BasicQualityBtn == true) {
                pickedPrice = products.colored.plain.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateBasicPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            else {
                pickedPrice = products.colored.plain.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            return imageSelected.src = photoPlain;
        }
        else {
            var photoColoured = products.colored.printed.photo;
            var photoPlain = products.white.plain.photo;
            document.getElementById("result-style").innerHTML = pickedOption
            document.getElementById("result-color").innerHTML = colouredButton.innerHTML;
            if (BasicQualityBtn == true) {
                pickedPrice = products.colored.printed.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateBasicPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))
            }
            else {
                pickedPrice = products.colored.printed.unit_price;
                document.getElementById("result-quantity").innerHTML = pickedQuantity;
                document.getElementById("total-price").innerHTML = calculateHighPrice(parseFloat(pickedPrice), parseInt(pickedQuantity))

            }
            return imageSelected.src = photoColoured;
        }
    }
}
