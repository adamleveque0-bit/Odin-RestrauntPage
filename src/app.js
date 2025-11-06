// function Storing
let getContent = document.querySelectorAll('.content');
let getHome = document.querySelectorAll('.home');
let getContact = document.querySelectorAll('.Contact');
let getMenu = document.querySelectorAll('.Menu');
console.log(getHome);

export function Home(a){
    console.log("you selected Home!");
    for(let i = 0; i < getContent.length; i++){
        getContent[i].style.display = 'none';
    }
    for(let i = 0; i < getHome.length; i++){
        getHome[i].style.display = 'block';
    }
}
export function Contact(a){
    console.log("you selected Contact!");
    for(let i = 0; i < getContent.length; i++){
        getContent[i].style.display = 'none';
    }
    for(let i = 0; i < getContact.length; i++){
        getContact[i].style.display = 'block';
    }
}
export function Menu(a){
    console.log("you selected Menu!");
    for(let i = 0; i < getContent.length; i++){
        getContent[i].style.display = 'none';
    }
    for(let i = 0; i < getMenu.length; i++){
        getMenu[i].style.display = 'block';
    }
}