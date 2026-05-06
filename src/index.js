console.log("Yo!! mida");
import foodImg from "./Food.jpg";
import "./styles.css";

const contentDiv = document.querySelector("#content");
const homeBtn = document.querySelector(".home-btn");
const menuBtn = document.querySelector(".menu-btn");
const aboutBtn = document.querySelector(".about-btn");


function homeDisplay (){
    contentDiv.innerHTML="";

    const imgDiv = document.createElement("div");
    const img = document.createElement("img");
    img.src= foodImg;


    const heading1 = document.createElement("h1");
    heading1.textContent = "FIBRARE";

    const para1 = document.createElement("p");
    const spanP1 = document.createElement("span");
    spanP1.classList.add("p-content");
    spanP1.textContent = `Lorem, ipsum dolor sit amet
             consectetur adipisicing elit. 
             Pariatur numquam sapiente praesentium
              sunt voluptates alias nemo exercitationem
               nesciunt ipsa ratione. Praesentium aliquam
                ratione, laborum suscipit assumenda
                 eligendi aliquid officiis illo?`;


    imgDiv.appendChild(img);
    para1.appendChild(spanP1);

    contentDiv.append(imgDiv, heading1, para1);
}

homeBtn.addEventListener("click", homeDisplay);

function menuDisplay(){
    contentDiv.innerHTML = '';
     const menuItemsDiv = document.createElement("div");
     const item1Div = document.createElement("div");
     const item1Heading = document.createElement("h2");
     const item1Text = document.createElement("span");
     const item1Price = document.createElement("span");

    item1Div.setAttribute("id", "item");
    item1Div.classList.add("1");
    item1Text.classList.add("item", "1", "text");
    item1Price.classList.add("item", "1", "price");

    item1Heading.textContent= "Goat Meat suya";
    item1Text.textContent = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quasi est autem in neque reiciendis nesciunt, amet maiores exercitationem provident sed eum! Doloremque a eligendi expedita dolores, repudiandae dolorem. Dolor sint quisquam accusamus quasi voluptatum repellat maiores adipisci dolores sequi et. Ipsa temporibus quisquam, tenetur laborum corporis perspiciatis blanditiis quidem error.";
    item1Price.textContent = "$4.00";

    item1Div.append(item1Heading, item1Text,item1Price);



    const item2Div = document.createElement("div");
     const item2Heading = document.createElement("h2");
     const item2Text = document.createElement("span");
     const item2Price = document.createElement("span");

    item2Div.setAttribute("id", "item");
    item2Div.classList.add("1");
    item2Text.classList.add("item", "1", "text");
    item2Price.classList.add("item", "1", "price");

    item2Heading.textContent= "Goat Meat suya";
    item2Text.textContent = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quasi est autem in neque reiciendis nesciunt, amet maiores exercitationem provident sed eum! Doloremque a eligendi expedita dolores, repudiandae dolorem. Dolor sint quisquam accusamus quasi voluptatum repellat maiores adipisci dolores sequi et. Ipsa temporibus quisquam, tenetur laborum corporis perspiciatis blanditiis quidem error.";
    item2Price.textContent = "$4.00";

    item2Div.append(item2Heading, item2Text,item2Price);


    const item3Div = document.createElement("div");
     const item3Heading = document.createElement("h2");
     const item3Text = document.createElement("span");
     const item3Price = document.createElement("span");

    item3Div.setAttribute("id", "item");
    item3Div.classList.add("1");
    item3Text.classList.add("item", "1", "text");
    item3Price.classList.add("item", "1", "price");

    item3Heading.textContent= "Goat Meat suya";
    item3Text.textContent = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quasi est autem in neque reiciendis nesciunt, amet maiores exercitationem provident sed eum! Doloremque a eligendi expedita dolores, repudiandae dolorem. Dolor sint quisquam accusamus quasi voluptatum repellat maiores adipisci dolores sequi et. Ipsa temporibus quisquam, tenetur laborum corporis perspiciatis blanditiis quidem error.";
    item3Price.textContent = "$4.00";

    item3Div.append(item3Heading, item3Text,item3Price);

    menuItemsDiv.id = "menu-items";
    menuItemsDiv.append(item1Div, item2Div,item3Div);

    contentDiv.appendChild(menuItemsDiv);

}

menuBtn.addEventListener("click", menuDisplay);

function aboutDisplay(){
    contentDiv.innerHTML= "";

    const aboutDiv = document.createElement("div");
    const infoDiv = document.createElement("div");
    const infoHeading = document.createElement("h2");
    const infoPara = document.createElement("p");
    
    aboutDiv.className += " about-div";
    infoDiv.className += " info-div";

    infoHeading.textContent= "About";
    infoPara.textContent= "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates modi voluptatibus ratione sapiente illum laboriosam fugit quos quaerat inventore, quasi nesciunt ut, ducimus dolor hic, nulla voluptatem distinctio. Est modi totam id ducimus, laudantium alias quia ab voluptas nostrum deleniti esse ut quod natus amet, sequi perferendis laboriosam nesciunt? Minima quod sunt maxime, fugit reiciendis explicabo, aliquam dolor, fugiat quis voluptatum ipsam. Vel, ratione officia!";

    infoDiv.append(infoHeading, infoPara);

    const contactDiv = document.createElement("div");
    const contactText= document.createElement("span");
    const contactNumber= document.createElement("span");

    contactDiv.className += " contact-div";
    contactText.className += " contact-text";
    contactNumber.className += " numbers";

    contactText.textContent= "Are you ready to order?";
    contactNumber.textContent= "0123456789";

    contactDiv.append(contactText, contactNumber);

    aboutDiv.append(infoDiv, contactDiv);

    contentDiv.appendChild(aboutDiv);
}

aboutBtn.addEventListener("click", aboutDisplay);