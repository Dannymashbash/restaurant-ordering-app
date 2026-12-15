import { menuArray } from './data.js'

const menuSection = document.getElementById("menu-section")

function render() {
    menuArray.forEach(function (menuItem) {
        const { name, ingredients, id, price, emoji } = menuItem
        menuSection.innerHTML += `
             <article class="menu-item">
            <div class="item-box">
                <div>
                    <h1 class="item-graphic">${emoji}</h1>
                </div>
                <div>
                    <p class="item-title">${name}</p>
                    <p class="item-description">${ingredients}</p>
                    <p class="item-price">R ${price}</p>
                </div>
            </div>
            <button class="add-btn" data-id="${id}" aria-label="Add ${name}">+</button>
        </article>
        
        `
    })
}

 menuSection.addEventListener('click',function(event){
        if (event.target.classList.contains("add-btn")) {
        const itemId = event.target.dataset.id;

        console.log("Add item:", itemId);
    }
 })

render()