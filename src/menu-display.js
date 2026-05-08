function menuDisplay(){
     const contentDiv = document.querySelector("#content");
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

export {menuDisplay};