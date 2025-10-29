// src/index.js
import "./style.css";
import { greeting } from "./greeting.js";
import {Menu, Contact, Home } from "./app.js";

let getButtons = document.querySelectorAll("ul button");

console.log(getButtons);
console.log(greeting);

for(let i = 0;i < getButtons.length;i++){
    getButtons[i].addEventListener('click',()=>{
        switch(getButtons[i].textContent){
            case 'Home':
                Home();
                break;
            case 'Contact':
                Contact();
                break;
            case 'Menu':
                Menu();
                break;

            default:
                alert("does not exist!");
        }
    });
}