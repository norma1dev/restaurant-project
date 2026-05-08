function aboutDisplay(){
    
    const contentDiv = document.querySelector("#content");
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

    export {aboutDisplay as nn};