console.log("Yo!! mida");

import "./styles.css";
import homeDisplay from "./home-btn.js";
import { menuDisplay } from "./menu-display.js";
import {nn as aboutDisplay} from "./about-btn.js"

const contentDiv = document.querySelector("#content");
const homeBtn = document.querySelector(".home-btn");
const menuBtn = document.querySelector(".menu-btn");
const aboutBtn = document.querySelector(".about-btn");



homeBtn.addEventListener("click", () =>{
    contentDiv.innerHTML = "";
    homeDisplay();
});

menuBtn.addEventListener("click", () =>{
    contentDiv.innerHTML = "";
    menuDisplay();
});

aboutBtn.addEventListener("click", () =>{
    contentDiv.innerHTML = "";
    aboutDisplay();
});