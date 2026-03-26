const sectionContainer = document.querySelector('.section-outer-container');
const ingredientsSection = document.querySelector('.section-container');
const dishHeading = document.querySelector('.dish-heading');
const dishInstructions = document.querySelector('.section-instructions');
const url = 'https://dummyjson.com/recipes';


async function fetchData() {
    try {
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            data.recipes.forEach(recipe => {
                showFood(recipe.name);
            });
            document.querySelectorAll('.buttons').forEach((btn, index) => {
                btn.addEventListener('click', () => {
                    addingredients(data, index);
                    dishHead(data, index);
                    addInstructions(data, index);
                })

            });
        }
    } catch (error) {
        console.log(error);
    }
}

fetchData();

//show Data
function showFood(recipeName) {
    const name = document.createElement('button');
    name.classList.add('buttons');
    name.textContent = recipeName;
    sectionContainer.append(name);
}
//dish heading
function dishHead(data, index) {
    dishHeading.innerHTML = "";
    const dishInfo = document.createElement('div');
    const img = document.createElement('img');
    const dishName = document.createElement('h1');
    img.src = data.recipes[index].image;
    dishName.textContent = data.recipes[index].name;
    dishInfo.appendChild(img);
    dishInfo.appendChild(dishName);
    dishHeading.append(dishInfo);
}

//Ingredients
function addingredients(data, index) {
    ingredientsSection.innerHTML = "";
    const ingredientsContainer = document.createElement('div');
    const ingredientHeading = document.createElement('h1');
    ingredientHeading.textContent = "Ingredients";
    const ingredientsList = document.createElement('ul');
    ingredientsContainer.appendChild(ingredientHeading);
    data.recipes[index].ingredients.forEach(item => {
        const list = document.createElement('li');
        list.textContent = item;
        ingredientsList.appendChild(list);
    })
    ingredientsContainer.appendChild(ingredientsList);
    ingredientsSection.append(ingredientsContainer);
}

function addInstructions(data, index) {
    dishInstructions.innerHTML = "";
    const instructionsContainer = document.createElement('div');
    const instructionHeading = document.createElement('h1');
    instructionHeading.textContent = "Instructions";
    const instructionList = document.createElement('ul');
    instructionsContainer.appendChild(instructionHeading);
    data.recipes[index].instructions.forEach((items) => {
        const list = document.createElement('li');
        list.textContent = items;
        instructionList.appendChild(list);
    })
    instructionsContainer.appendChild(instructionList);
    
    dishInstructions.append(instructionsContainer)
}
