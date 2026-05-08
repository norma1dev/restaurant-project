import foodImg from "./Food.jpg";
export default function homeDisplay (){
    const contentDiv = document.querySelector("#content");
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

