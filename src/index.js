// src/index.js
import "./style.css";
import { greeting } from "./greeting.js";
import {Menu, Contact, Home } from "./app.js";

export let getButtons = document.querySelectorAll("ul button");
let currentSelected = [true, false, false];

console.log(getButtons);
console.log(greeting);

for(let i = 0;i < getButtons.length;i++){
    getButtons[i].addEventListener('click',()=>{
        switch(getButtons[i].textContent){
            case 'Home':
                currentSelected[0] = true;
                currentSelected[1] = false;
                currentSelected[2] = false;
                Home(currentSelected[0]);
                break;
            case 'Contact':
                currentSelected[1] = true;
                currentSelected[0] = false;
                currentSelected[2] = false;
                Contact(currentSelected[1]);
                break;
            case 'Menu':
                currentSelected[2] = true;
                currentSelected[1] = false;
                currentSelected[0] = false;
                Menu(currentSelected[2]);
                break;

            default:
                alert("does not exist!");
        }
    });
}