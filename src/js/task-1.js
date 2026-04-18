const categoriesList = document.querySelector("#categories");
const categoryItems = categoriesList.querySelectorAll("li.item");

console.log(`У списку ${categoryItems.length} категорії.`);

categoryItems.forEach((category) => {
  const categoryTitle = category.querySelector("h2");
  const categoryElements = category.querySelector('ul').children;

  console.log(`Категорія: ${categoryTitle.textContent}`);
  console.log(`Кількість елементів: ${categoryElements.length}`);
});
