/**
 * NutriPlan - Main Entry Point
 *
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */



//1: الجزء ده خاص بي اخفاء و ظهور اجزاء في الصفحه 
let save = JSON.parse(localStorage.getItem("AllMeal")) || []
calculateTotalCalories()

document.querySelector("#Meals_and_Recipes").addEventListener('click', function () {

  // ده جزء لينكات ال ناف بار
  document.querySelector('#Meals_and_Recipes').classList.add('bg-emerald-50', 'text-emerald-700')
  document.querySelector('#Meals_and_Recipes').classList.remove('text-gray-600', 'hover:bg-gray-50')

  document.querySelector('#Product_Scanner').classList.remove('bg-emerald-50', 'text-emerald-700')
  document.querySelector('#Product_Scanner').classList.add('text-gray-600', 'hover:bg-gray-50')

  document.querySelector('#Food_Log').classList.remove('bg-emerald-50', 'text-emerald-700')
  document.querySelector('#Food_Log').classList.add('text-gray-600', 'hover:bg-gray-50')



  //  sections ده الجزء الخاص بي ال 
  document.querySelector('#products-section').classList.add('hidden')
  document.querySelector('#foodlog-section').classList.add('hidden')
  document.querySelector('#meal-details').classList.add('hidden')
  document.querySelector('#home-section').classList.remove('hidden')

  console.log("ahmed")
})

document.querySelector("#Product_Scanner").addEventListener('click', function () {

  // ده جزء لينكات ال ناف بار
  document.querySelector('#Product_Scanner').classList.add('bg-emerald-50', 'text-emerald-700')
  document.querySelector('#Product_Scanner').classList.remove('text-gray-600', 'hover:bg-gray-50')

  document.querySelector('#Meals_and_Recipes').classList.remove('bg-emerald-50', 'text-emerald-700')
  document.querySelector('#Meals_and_Recipes').classList.add('text-gray-600', 'hover:bg-gray-50')

  document.querySelector('#Food_Log').classList.remove('bg-emerald-50', 'text-emerald-700')
  document.querySelector('#Food_Log').classList.add('text-gray-600', 'hover:bg-gray-50')

  //  sections ده الجزء الخاص بي ال 
  document.querySelector('#products-section').classList.remove('hidden')
  document.querySelector('#home-section').classList.add('hidden')
  document.querySelector('#foodlog-section').classList.add('hidden')
  document.querySelector('#meal-details').classList.add('hidden')

  console.log("ahmed")
})

document.querySelector("#Food_Log").addEventListener('click', function () {
  // ده جزء لينكات ال ناف بار
  document.querySelector('#Food_Log').classList.add('bg-emerald-50', 'text-emerald-700')
  document.querySelector('#Food_Log').classList.remove('text-gray-600', 'hover:bg-gray-50')

  document.querySelector('#Meals_and_Recipes').classList.remove('bg-emerald-50', 'text-emerald-700')
  document.querySelector('#Meals_and_Recipes').classList.add('text-gray-600', 'hover:bg-gray-50')

  document.querySelector('#Product_Scanner').classList.remove('bg-emerald-50', 'text-emerald-700')
  document.querySelector('#Product_Scanner').classList.add('text-gray-600', 'hover:bg-gray-50')

  //  sections ده الجزء الخاص بي ال 
  document.querySelector('#foodlog-section').classList.remove('hidden')
  document.querySelector('#products-section').classList.add('hidden')
  document.querySelector('#home-section').classList.add('hidden')
  document.querySelector('#meal-details').classList.add('hidden')

  // console.log("ahmed")
})

//2   ده جزء لعرض اي وجبات

function disblay(arr) {

  let htmlMarkup = ''

  for (let i = 0; i < arr.length; i++) {

    htmlMarkup += `<div
              class=" my_meal recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${arr[i].id}">
              <div class="relative h-48 overflow-hidden">
                <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${arr[i].thumbnail}"
                  alt="Teriyaki Chicken Casserole" loading="lazy" />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                    ${arr[i].category}
                  </span>
                  <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                    ${arr[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                  ${arr[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${arr[i].instructions[1]}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                     ${arr[i].category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                     ${arr[i].area}
                  </span>
                </div>
              </div>
            </div>`

  }

  document.querySelector('#recipes-grid').innerHTML = htmlMarkup
  Click_meal()



}


//3  ده جزء خاص بعرض 25 وجبه عشوائيه  

async function getMeal() {
  try {

    let response = await fetch(`https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25`)
    let data = await response.json()

    if (data.results) {

      disblay(data.results)
    }
    else {

    }

    // console.log(data.results)
  }
  catch {
    console.log('error(getMeal())')
  } finally {
    document.querySelector("#app-loading-overlay").classList.add('loading')
  }
}
getMeal()


//4  ده الجزء الخاص بي السيرش علي الوجبات
document.querySelector('#search-input').addEventListener('input', async function (x) {
  if (x.target.value.length != 1) {
    try {
      document.querySelector('#recipes-grid').innerHTML = `
          <div id="sidebar-overlay" class="sidebar-overlay">
                  <div class="flex items-center justify-center py-12">
                    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
                  </div>
                </div>`

      let response = await fetch(`https://nutriplan-api.vercel.app/api/meals/search?q=${x.target.value}`)
      var data = await response.json()
      disblay(data.results)

      document.querySelector('#recipes-count').innerHTML = `Showing ${data.results.length} recipes for "${x.target.value}"`

      if (x.target.value.length == 0) {
        document.querySelector('#recipes-count').innerHTML = `Showing ${data.results.length} recipes`
      }

      if (data.results.length == 0) {
        document.querySelector('#recipes-grid').innerHTML = `
                <div class="flex flex-col items-center justify-center py-12 text-center">
                  <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
                  </div>
                    <p class="text-gray-500 text-lg">No recipes found</p>
                    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
                </div>`
      }

    }
    catch {
      console.log('error')
    }
  }
})


//5  ده الجزء الخاص بي عرض الوجبات حسب البلاد

let my_btn = document.querySelectorAll('.my_button')

//  بس مش وقت فذلكه forEach ممكن اعملها ب ال 
for (let i = 0; i < my_btn.length; i++) {

  my_btn[i].addEventListener("click", async function (x) {

    document.querySelector('#recipes-grid').innerHTML = `
          <div id="sidebar-overlay" class="sidebar-overlay">
                  <div class="flex items-center justify-center py-12">
                    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
                  </div>
                </div>`


    for (let j = 0; j < my_btn.length; j++) {
      my_btn[j].classList.remove("bg-emerald-600", "text-white");
      my_btn[j].classList.add("bg-gray-100", "text-gray-700");
    }

    x.target.classList.remove("bg-gray-100", "text-gray-700")
    x.target.classList.add("bg-emerald-600", "text-white")
    if (x.target.innerText == "All Recipes") {
      document.querySelector('#recipes-count').innerHTML = `Showing 25 recipes`
      // console.log("اشتغلتتت")
      getMeal()
      return

    }

    let response = await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?area=${x.target.innerText}`)
    let data = await response.json()
    disblay(data.results)

    document.querySelector('#recipes-count').innerHTML = `Showing ${data.results.length} ${x.target.innerText} recipes`
    // console.log(x.target.innerText)
  })

}

//6  html في ال  category ده الجزء الخاص بي عرص ال 


const categoryColors = [
  'bg-red-50 border-red-200 hover:border-red-400 text-red-700 icon:bg-red-500',
  'bg-orange-50 border-orange-200 hover:border-orange-400 text-orange-700 icon:bg-orange-500',
  'bg-red-50 border-red-200 hover:border-red-400 text-red-700 icon:bg-red-500',
  'bg-amber-50 border-amber-200 hover:border-amber-400 text-amber-700 icon:bg-amber-500',
  'bg-gray-50 border-gray-200 hover:border-gray-400 text-gray-700 icon:bg-gray-500',
  'bg-orange-50 border-orange-200 hover:border-yellow-400 text-yellow-700 icon:bg-yellow-500',
  'bg-gray-50 border-gray-200 hover:border-gray-400 text-gray-700 icon:bg-gray-500',
  'bg-blue-50 border-blue-200 hover:border-blue-400 text-blue-700 icon:bg-blue-500',
  'bg-purple-50 border-purple-200 hover:border-green-400 text-green-700 icon:bg-green-500',
  'bg-orange-50 border-orange-200 hover:border-orange-400 text-orange-700 icon:bg-orange-500',
  'bg-emerald-50 border-emerald-200 hover:border-emerald-400 text-emerald-700 icon:bg-emerald-500',
  'from-emerald-50 border-emerald-200 hover:border-lime-400 text-lime-700 icon:bg-lime-500',
];
const gradientColors = [
  'from-emerald-400 to-green-500',     // أخضر
  'from-blue-400 to-indigo-500',       // أزرق
  'from-red-400 to-rose-500',          // أحمر
  'from-orange-400 to-amber-500',      // برتقالي
  'from-yellow-400 to-yellow-500',     // أصفر
  'from-purple-400 to-violet-500',     // بنفسجي
  'from-pink-400 to-rose-500',         // وردي
  'from-cyan-400 to-sky-500',          // سماوي
  'from-lime-400 to-green-500',        // أخضر فاتح
  'from-teal-400 to-emerald-500'       // تيـل
];



async function category_html() {

  let response = await fetch('https://nutriplan-api.vercel.app/api/meals/categories')
  let data = await response.json()

  let htmlMarkup = ''
  for (let i = 0; i < data.results.length; i++) {

    let color = categoryColors[i % categoryColors.length];
    let color_icon = gradientColors[i % gradientColors.length]

    htmlMarkup += `<div
              class="category-card bg-gradient-to-br ${color}    rounded-xl  p-3 border hover:shadow-md cursor-pointer transition-all group"
              data-category="${data.results[i].name}">
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br ${color_icon} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                  <i class="fa-solid fa-drumstick-bite"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${data.results[i].name}</h3>
                </div>
              </div>
            </div>`
  }

  document.querySelector('#categories-grid').innerHTML = htmlMarkup

  addCategoryEvents()

}
category_html()


//7  category ده الجزء الخاص ب عرض الوجبات حسب ال 

function addCategoryEvents() {

  let my_category = document.querySelectorAll('.category-card')

  for (let i = 0; i < my_category.length; i++) {

    my_category[i].addEventListener('click', async function (x) {

      document.querySelector('#recipes-grid').innerHTML = `
          <div id="sidebar-overlay" class="sidebar-overlay">
                  <div class="flex items-center justify-center py-12">
                    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
                  </div>
                </div>`


      // console.log('شغال يا رايق')

      let response = await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?category=${x.currentTarget.dataset.category}`)
      let data = await response.json()
      disblay(data.results)
      document.querySelector('#recipes-count').innerHTML = `Showing ${data.results.length} ${x.target.innerText} recipes`
    })

  }

}


//8   علي الوجبات click ده الجزء بتاع ال 

function Click_meal() {

  document.querySelector('#meal-details').innerHTML = `
         <div id="app-loading-overlay"
    class=" fixed inset-0 bg-white z-[100] flex items-center justify-center transition-opacity duration-500">
    <div class="text-center">
      <div class="relative w-20 h-20 mx-auto mb-6">
        <div class="absolute inset-0 rounded-xl bg-linear-to-br from-emerald-400 to-teal-600 animate-pulse"></div>
        <div class="absolute inset-0 flex items-center justify-center">
          <i class="fa-solid fa-leaf text-white text-3xl animate-bounce"></i>
        </div>
      </div>
      <h2 class="text-2xl font-bold text-gray-900 mb-2">NutriPlan</h2>
      <p class="text-gray-500 mb-4">Loading your wellness journey...</p>
      <div class="flex items-center justify-center gap-1">
        <div class="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style="animation-delay: 0ms"></div>
        <div class="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style="animation-delay: 150ms"></div>
        <div class="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style="animation-delay: 300ms"></div>
      </div>
    </div>
  </div>`

  let my_meal = document.querySelectorAll('.my_meal')

  for (let i = 0; i < my_meal.length; i++) {

    my_meal[i].addEventListener('click', async function (x) {

      document.querySelector('#meal-details').classList.remove('hidden')
      document.querySelector('#home-section').classList.add('hidden')

      let id_meal = x.currentTarget.dataset.mealId

      let response = await fetch(`https://nutriplan-api.vercel.app/api/meals/${id_meal}`)
      let data = await response.json()


      // console.log(data.result)

      disblay_meal_details(data.result)
    })


  }
}


function back_meals() {

  document.querySelector('#back-to-meals-btn').addEventListener('click', function () {

    document.querySelector('#meal-details').classList.add('hidden')
    document.querySelector('#home-section').classList.remove('hidden')

  })
}


//9    ده جزء عرض البيانات جوا ال
async function disblay_meal_details(arr) {
  let youtubeURL = arr.youtube;
  let videoId = youtubeURL.split('v=')[1];
  let embedURL = `https://www.youtube.com/embed/${videoId}`;

  let htmlMarkup_ = ''
  let ingredients_ = []

  for (let i = 0; i < arr.ingredients.length; i++) {
    htmlMarkup_ += `<div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                  <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
                  <span class="text-gray-700">
                    <span class="font-medium text-gray-900">${arr.ingredients[i].measure}</span> ${arr.ingredients[i].ingredient}
                    
                  </span>
                </div>`

    ingredients_.push(`${arr.ingredients[i].measure} ${arr.ingredients[i].ingredient}`)
  }
  // console.log(ingredients_)
  let htmlMarkup__ = ''
  for (let i = 0; i < arr.instructions.length; i++) {
    htmlMarkup__ += `
                <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                  <div
                    class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
                    ${i + 1}
                  </div>
                  <p class="text-gray-700 leading-relaxed pt-2">
                    ${arr.instructions[i]}
                  </p>
                </div>`
  }

  // console.log(htmlMarkup__)

  let response = await fetch('https://nutriplan-api.vercel.app/api/nutrition/analyze', {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": "usmatUkfEJff1k1fn9fq3Hcb0n0skHpOFVJbYsII"
    },

    body: JSON.stringify({
      recipeName: `${arr.name}`,
      ingredients: ingredients_
    })

  })
  let data = await response.json();
  console.log(data);

  document.querySelector('#meal-details').innerHTML = `<div class="max-w-7xl mx-auto">
        <!-- Back Button -->
        <button id="back-to-meals-btn"
          class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors">
          <i class="fa-solid fa-arrow-left"></i>
          <span>Back to Recipes</span>
        </button>

        <!-- Hero Section -->
        <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div class="relative h-80 md:h-96">
            <img src="${arr.thumbnail}"
              alt="Teriyaki Chicken Casserole" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
            <div class="absolute bottom-0 left-0 right-0 p-8">
              <div class="flex items-center gap-3 mb-3">
                <span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">${arr.category}</span>
                <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">${arr.area}</span>
              </div>
              <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                ${arr.name}
              </h1>
              <div class="flex items-center gap-6 text-white/90">
                <span class="flex items-center gap-2">
                  <i class="fa-solid fa-clock"></i>
                  <span>30 min</span>
                </span>
                <span class="flex items-center gap-2">
                  <i class="fa-solid fa-utensils"></i>
                  <span id="hero-servings">4 servings</span>
                </span>
                <span class="flex items-center gap-2">
                  <i class="fa-solid fa-fire"></i>
                  <span id="hero-calories">${data.data.perServing.calories} cal/serving</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div id="log-meal--btn" class="flex flex-wrap gap-3 mb-8">
          <button id="log-meal-btn"
            class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
            data-meal-id="${arr.id}">
            <i class="fa-solid fa-clipboard-list"></i>
            <span>Log This Meal</span>
          </button>
        </div>

        <!-- Main Content Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Left Column - Ingredients & Instructions -->
          <div class="lg:col-span-2 space-y-8">
            <!-- Ingredients -->
            <div class="bg-white rounded-2xl shadow-lg p-6">
              <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i class="fa-solid fa-list-check text-emerald-600"></i>
                Ingredients
                <span class="text-sm font-normal text-gray-500 ml-auto">${arr.ingredients.length} items</span>
              </h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${htmlMarkup_}
              </div>
            </div>

            <!-- Instructions -->
            <div class="bg-white rounded-2xl shadow-lg p-6">
              <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                Instructions
              </h2>
              <div class="space-y-4">
                ${htmlMarkup__}
              </div>
            </div>

            <!-- Video Section -->
            <div class="bg-white rounded-2xl shadow-lg p-6">
              <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i class="fa-solid fa-video text-red-500"></i>
                Video Tutorial
              </h2>
              <div class="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
                <iframe src="${embedURL}" class="absolute inset-0 w-full h-full"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen>
                </iframe>
              </div>
            </div>
          </div>

          <!-- Right Column - Nutrition -->
          <div class="space-y-6">
            <!-- Nutrition Facts -->
            <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                Nutrition Facts
              </h2>
              <div id="nutrition-facts-container">
                <p class="text-sm text-gray-500 mb-4">Per serving</p>

                <div class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
                  <p class="text-sm text-gray-600">Calories per serving</p>
                  <p class="text-4xl font-bold text-emerald-600">${data.data.perServing.calories}</p>
                  <p class="text-xs text-gray-500 mt-1">Total:${data.data.totals.calories} cal</p>
                </div>

                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                      <span class="text-gray-700">Protein</span>
                    </div>
                    <span class="font-bold text-gray-900">${data.data.perServing.protein}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div class="bg-emerald-500 h-2 rounded-full" style="width: ${(data.data.perServing.protein / 50) * 100}%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                      <span class="text-gray-700">Carbs</span>
                    </div>
                    <span class="font-bold text-gray-900">${data.data.perServing.carbs}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div class="bg-blue-500 h-2 rounded-full" style="width:${(data.data.perServing.carbs / 298.8) * 100}%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                      <span class="text-gray-700">Fat</span>
                    </div>
                    <span class="font-bold text-gray-900">${data.data.perServing.fat}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div class="bg-purple-500 h-2 rounded-full" style="width: ${(data.data.perServing.fat / 65) * 100}%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                      <span class="text-gray-700">Fiber</span>
                    </div>
                    <span class="font-bold text-gray-900">${data.data.perServing.fiber}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div class="bg-orange-500 h-2 rounded-full" style="width: ${(data.data.perServing.fiber / 28) * 100}%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                      <span class="text-gray-700">Sugar</span>
                    </div>
                    <span class="font-bold text-gray-900">${data.data.perServing.sugar}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div class="bg-pink-500 h-2 rounded-full" style="width:${(data.data.perServing.sugar / 50) * 100}%"></div>
                  </div>


                   <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-red-500"></div>
                      <span class="text-gray-700">Saturated Fat</span>
                    </div>
                    <span class="font-bold text-gray-900">${data.data.perServing.saturatedFat}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div class="bg-red-500 h-2 rounded-full" style="width:${(data.data.perServing.saturatedFat / 20) * 100}%"></div>
                  </div>

                </div>

                <div class="mt-6 pt-6 border-t border-gray-100">
                  <h3 class="text-sm font-semibold text-gray-900 mb-3">
                    Other
                  </h3>
                  <div class="grid grid-cols-2 gap-3 text-sm">
                    <div class="flex justify-between">
                      <span class="text-gray-600">Cholesterol</span>
                      <span class="font-medium">${data.data.perServing.cholesterol}mg</span>
                    </div>

                  <div class="grid grid-cols-2 gap-3 text-sm">
                    <div class="flex justify-between">
                      <span class="text-gray-600">Sodium</span>
                      <span class="font-medium">${data.data.perServing.sodium}mg</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`

  back_meals()
  save_meal_araay()
}


//10  LocalStorage  الي هتتحفظ في ال araay اول حاجه هنجهز ال 


displayLoggedMeals()
var totals

function save_meal_araay() {

  document.querySelector('#log-meal-btn').addEventListener('click', async function (x) {


    document.querySelector('#log-meal--btn').innerHTML = `
    <button id="log-meal-btn"
        class="flex items-center justify-between gap-3 px-6 py-3 
           bg-gray-200 text-gray-800 rounded-xl font-semibold
            hover:bg-gray-300 transition-all"
             data-meal-id="74848">
             <span class="flex items-center gap-2">
                <i class="fa-solid fa-clipboard-list"></i>
                  Log This Meal
              </span>

                <!-- Spinner -->
               <i class="fa-solid fa-spinner animate-spin text-gray-600"></i>
    </button>

`
    try {
      let response = await fetch(`https://nutriplan-api.vercel.app/api/meals/${x.currentTarget.dataset.mealId}`)
      var data = await response.json()

      let ingredients_ = []

      for (let i = 0; i < data.result.ingredients.length; i++) {

        ingredients_.push(`${data.result.ingredients[i].measure} ${data.result.ingredients[i].ingredient}`)
      }

      let response_1 = await fetch('https://nutriplan-api.vercel.app/api/nutrition/analyze', {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "OZCe24fLtiJJT2nAypNxYB9cRkBbi0o5yhhtl9Xw"
        },

        body: JSON.stringify({
          recipeName: `${data.result.name}`,
          ingredients: ingredients_
        })

      })
      var data_1 = await response_1.json();

      function getCurrentTime() { // دي انا جبتها من شات جيبتي 
        const now = new Date();
        let hours = now.getHours();
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12; // تحويل 24 ساعة لـ 12 ساعة
        return `${hours}:${minutes} ${ampm}`;
      }



      save.push(
        {
          id: Date.now(),
          name: data.result.name,
          img: data.result.thumbnail,
          Protein: data_1.data.perServing.protein,
          calories: data_1.data.perServing.calories,
          carbs: data_1.data.perServing.carbs,
          fat: data_1.data.perServing.fat,
          time: getCurrentTime(),

        }

      )


      calculateTotalCalories()
      console.log("Totals:", totals);


    }
    catch {
      console.log("خربان يا معلم")
    }
    finally {
      document.querySelector('#log-meal--btn').innerHTML = `
    <button id="log-meal-btn"
            class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
            data-meal-id="76488">
            <i class="fa-solid fa-clipboard-list"></i>
            <span>Log This Meal</span>
          </button>
          
`

      Swal.fire({
        title: "Meal Logged!",
        icon: "success",
        draggable: false,
        timer: 2000,
        showConfirmButton: false,
        html: `
    <div style="font-weight:600; text-align:center;">
      <span style="color:#ef4444;">${data.result.name}</span><br>
      <span style="color:#16a34a;">Calories: ${data_1.data.perServing.calories}</span>
    </div>
  `
      });
    }
    saveIntoLocalStorage()
    displayLoggedMeals()
    console.log(save)
  })
}

function calculateTotalCalories() {
  totals = save.reduce((acc, meal) => {
    acc.calories += meal.calories;
    acc.protein += meal.Protein;
    acc.carbs += meal.carbs;
    acc.fat += meal.fat;
    return acc;
  }, { calories: 0, protein: 0, carbs: 0, fat: 0 });

}

//11   لما ادوس ع الزرار LocalStorage   ده جزء حفظ الوجبه في ال 

function saveIntoLocalStorage() {

  localStorage.setItem("AllMeal", JSON.stringify(save))

}

//12  ده جزء عرض الوجبات المحفوظه
function displayLoggedMeals() {

  let htmlMarkup = ''

  for (let i = 0; i < save.length; i++) {
    htmlMarkup += `<div
              class="w-full border border-gray-300 rounded-lg p-4 flex items-center justify-between  bg-gray-100 hover:bg-gray-200 transition-colors duration-200">


              <!-- Left section -->
              <div class="flex items-center gap-4">
                <!-- Image -->
                <img src="${save[i].img}" class="w-12 h-12 rounded-md object-cover" alt="" />

                <!-- Text -->
                <div>
                  <h3 class="font-semibold text-gray-800">${save[i].name}</h3>
                  <p class="text-sm text-gray-500">
                    1 serving · <span class="text-green-600 cursor-pointer">Recipe</span>
                  </p>
                  <p class="text-xs text-gray-400">${save[i].time}</p>
                </div>
              </div>

              <!-- Right section -->
              <div class="flex items-center gap-4">
                <!-- Calories -->
                <div class="text-right">
                  <p class="text-green-600 font-bold text-lg">${save[i].calories}</p>
                  <p class="text-xs text-gray-500">kcal</p>
                </div>

                <!-- Macros -->
                <div class="flex gap-2 text-sm">
                  <span class="px-2 py-1 bg-gray-100 rounded">${save[i].Protein}g P</span>
                  <span class="px-2 py-1 bg-yellow-100 rounded">${save[i].carbs}g C</span>
                  <span class="px-2 py-1 bg-purple-100 rounded">${save[i].fat}g F</span>
                </div>

                <!-- Delete icon -->
                <button  onclick="Delete(${save[i].id})" data-meal-id="${save[i].id}" class="text-gray-400 hover:text-red-500 transition-colors duration-200 text-lg">
                  <i class="fas fa-trash"></i>
                </button>



              </div>

            </div>`

  }
  document.querySelector('#logged-items-list').innerHTML = htmlMarkup

  if (document.querySelector('#logged-items-list').innerHTML == '') {
    document.querySelector('#logged-items-list').innerHTML = `<div class="text-center py-8 text-gray-500">
    <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
    <p class="font-medium">No meals logged today</p>
    <p class="text-sm">
    Add meals from the Meals page or scan products
    </p>
    </div>`

  }

  function getFormattedDate() {
    const today = new Date();

    return today.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric"
    });
  }

  document.querySelector('#Calories').innerHTML = `
   <div  class="bg-emerald-500 h-2.5 rounded-full " style="width:${(totals.calories / 2000) * 100}%"></div>
  
  `
  document.querySelector("#my_kcal").innerHTML = `${totals.calories} / 2000 kcal`

  document.querySelector('#Protein').innerHTML = `
    <div class="bg-blue-500 h-2.5 rounded-full" style="width:${(totals.protein / 50) * 100}%"></div>
  `
  document.querySelector("#my_Protein").innerHTML = `${totals.protein} / 50 g`

  document.querySelector('#Carbs').innerHTML = `
                    <div class="bg-amber-500 h-2.5 rounded-full" style="width:${(totals.carbs / 250) * 100}%"></div>

  `
  document.querySelector("#muy_Carbs").innerHTML = `${totals.carbs} / 250 g`

  document.querySelector('#fat').innerHTML = `
                <div class="bg-purple-500 h-2.5 rounded-full" style="width:${(totals.fat / 65) * 100}%"></div>
  `
  document.querySelector("#my_fat").innerHTML = `${totals.fat} / 65 g`

  document.querySelector("#Logged_Items").innerHTML = `Logged Items (${save.length})`

  document.querySelector("#foodlog-date").innerHTML = getFormattedDate()


}

//13 ده جزء مسح الوجبات حسب الاخيتار 

function Delete(id) {
  save = save.filter(function (meal) {
    return meal.id != id
  })
  console.log(id)
  saveIntoLocalStorage()
  calculateTotalCalories()
  console.log("Totals after delete:", totals);
  displayLoggedMeals()
}

//14  Food Log ده جزء الزراير الموجوده في اخر صفحه ال

document.querySelector("#btn_log_meal").addEventListener('click', function () {

  document.querySelector('#Meals_and_Recipes').classList.add('bg-emerald-50', 'text-emerald-700')
  document.querySelector('#Meals_and_Recipes').classList.remove('text-gray-600', 'hover:bg-gray-50')

  document.querySelector('#Product_Scanner').classList.remove('bg-emerald-50', 'text-emerald-700')
  document.querySelector('#Product_Scanner').classList.add('text-gray-600', 'hover:bg-gray-50')

  document.querySelector('#Food_Log').classList.remove('bg-emerald-50', 'text-emerald-700')
  document.querySelector('#Food_Log').classList.add('text-gray-600', 'hover:bg-gray-50')

  document.querySelector('#products-section').classList.add('hidden')
  document.querySelector('#foodlog-section').classList.add('hidden')
  document.querySelector('#meal-details').classList.add('hidden')
  document.querySelector('#home-section').classList.remove('hidden')
})


document.querySelector("#Scan_Product").addEventListener('click', function () {

  // ده جزء لينكات ال ناف بار
  document.querySelector('#Product_Scanner').classList.add('bg-emerald-50', 'text-emerald-700')
  document.querySelector('#Product_Scanner').classList.remove('text-gray-600', 'hover:bg-gray-50')

  document.querySelector('#Meals_and_Recipes').classList.remove('bg-emerald-50', 'text-emerald-700')
  document.querySelector('#Meals_and_Recipes').classList.add('text-gray-600', 'hover:bg-gray-50')

  document.querySelector('#Food_Log').classList.remove('bg-emerald-50', 'text-emerald-700')
  document.querySelector('#Food_Log').classList.add('text-gray-600', 'hover:bg-gray-50')

  //  sections ده الجزء الخاص بي ال 
  document.querySelector('#products-section').classList.remove('hidden')
  document.querySelector('#home-section').classList.add('hidden')
  document.querySelector('#foodlog-section').classList.add('hidden')
  document.querySelector('#meal-details').classList.add('hidden')
})


//15   Product Scanner ده جزء السيرش في
document.querySelector("#search-product-btn").addEventListener('click', async function () {

  let search = document.querySelector("#product-search-input").value

  if (search.length > 0) {
    try {

      document.querySelector("#products-grid").innerHTML = `
        <div id="sidebar-overlay" class="sidebar-overlay">
                  <div class="flex items-center justify-center py-12">
                    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
                  </div>
                </div>
       
       `

      let response = await fetch(`https://nutriplan-api.vercel.app/api/products/search?q=${search}`)
      let data = await response.json()
      console.log(data.results)
      disblay_Product_Scanner(data.results)
    }
    catch {
      console.log("ده برضو خربان يا معلم")
    }


  }



})


//16  Product Scannerده جزء العرض في ال  
function disblay_Product_Scanner(arr) {

  let htmlMarkup = ''

  for (let i = 0; i < arr.length; i++) {
    htmlMarkup += `
    <div
              class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-barcode="${arr[i].barcode}">
              <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                <img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  src="${arr[i].image}"
                  alt="Product Name" loading="lazy" />

                <!-- Nutri-Score Badge -->
                <div
                  class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                  Nutri-Score ${arr[i].nutritionGrade}
                </div>

                <!-- NOVA Badge -->
                <div
                  class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                  title="NOVA 2">
                  ${arr[i].novaGroup}
                </div>
              </div>

              <div class="p-4">
                <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
                  ${arr[i].brand}
                </p>
                <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                  ${arr[i].name}
                </h3>

                <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <span><i class="fa-solid fa-weight-scale mr-1"></i>250g</span>
                  <span><i class="fa-solid fa-fire mr-1"></i>${arr[i].nutrients.calories} kcal/100g</span>
                </div>

                <!-- Mini Nutrition -->
                <div class="grid grid-cols-4 gap-1 text-center">
                  <div class="bg-emerald-50 rounded p-1.5">
                    <p class="text-xs font-bold text-emerald-700">${arr[i].nutrients.protein}g</p>
                    <p class="text-[10px] text-gray-500">Protein</p>
                  </div>
                  <div class="bg-blue-50 rounded p-1.5">
                    <p class="text-xs font-bold text-blue-700">${arr[i].nutrients.carbs}g</p>
                    <p class="text-[10px] text-gray-500">Carbs</p>
                  </div>
                  <div class="bg-purple-50 rounded p-1.5">
                    <p class="text-xs font-bold text-purple-700">${arr[i].nutrients.fat}g</p>
                    <p class="text-[10px] text-gray-500">Fat</p>
                  </div>
                  <div class="bg-orange-50 rounded p-1.5">
                    <p class="text-xs font-bold text-orange-700">${arr[i].nutrients.sugar}g</p>
                    <p class="text-[10px] text-gray-500">Sugar</p>
                  </div>
                </div>
              </div>



              <div id="log-meal-${i}-btn" class="flex flex-wrap  p-4 mb-3">
                 <button 
                   class=" log-meal-btn-2   flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
                   data-meal-id="${arr[i].barcode}">
                   <i class="fa-solid fa-clipboard-list"></i>
                   <span>Log This Meal</span>
                  </button>
               </div>
            </div>
    
    
    `
  }
  document.querySelector("#products-grid").innerHTML = htmlMarkup
  if (htmlMarkup == '') {
    document.querySelector("#products-grid").innerHTML = `  <div class="flex flex-col items-center justify-center py-12 text-center">
              <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
              </div>
              <p class="text-gray-500 text-lg">No recipes found</p>
              <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
            </div>`
  }
  click_log_meal_btn_2()
}


//17  Product Scannerده جزء الباركود في ال 

document.querySelector("#lookup-barcode-btn").addEventListener('click', async function () {

  let barcode = document.querySelector("#barcode-input").value

  try {

    document.querySelector("#products-grid").innerHTML = `
        <div id="sidebar-overlay" class="sidebar-overlay">
                  <div class="flex items-center justify-center py-12">
                    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
                  </div>
                </div>
       
       `

    let response = await fetch(`https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`)
    let data = await response.json()
    disblay_Product_Scanner([data.result])
    console.log(data.result)
  }
  catch {
    document.querySelector("#products-grid").innerHTML = `  <div class="flex flex-col items-center justify-center py-12 text-center">
              <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
              </div>
              <p class="text-gray-500 text-lg">No recipes found</p>
              <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
            </div>`
  }
})

//18  Category ده الجزء الخاص بي ال 
let ptn_Scanner = document.querySelectorAll(".product-category-btn")
for (let i = 0; i < ptn_Scanner.length; i++) {
  ptn_Scanner[i].addEventListener('click', async function (x) {

    try {
      document.querySelector("#products-grid").innerHTML = `
        <div id="sidebar-overlay" class="sidebar-overlay">
                  <div class="flex items-center justify-center py-12">
                    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
                  </div>
                </div>
       
       `
      let response = await fetch(`https://nutriplan-api.vercel.app/api/products/category/${x.target.innerText}`)
      let data = await response.json()
      disblay_Product_Scanner(data.results)

    }
    catch {

      console.log("لسه مش شغال")

    }







  })

}


//19  عشان احفظها Array ده جزء تجهيز ال 

function click_log_meal_btn_2() {

  let btn = document.querySelectorAll('.log-meal-btn-2')

  for (let i = 0; i < btn.length; i++) {

    btn[i].addEventListener('click', async function (x) {
      document.querySelector(`#log-meal-${i}-btn`).innerHTML = `
    <button id="log-meal-btn"
        class="flex items-center justify-between gap-3 px-6 py-3 
           bg-gray-200 text-gray-800 rounded-xl font-semibold
            hover:bg-gray-300 transition-all"
             data-meal-id="74848">
             <span class="flex items-center gap-2">
                <i class="fa-solid fa-clipboard-list"></i>
                  Log This Meal
              </span>

                <!-- Spinner -->
               <i class="fa-solid fa-spinner animate-spin text-gray-600"></i>
    </button>

`

      function getCurrentTime() { // دي انا جبتها من شات جيبتي 
        const now = new Date();
        let hours = now.getHours();
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12; // تحويل 24 ساعة لـ 12 ساعة
        return `${hours}:${minutes} ${ampm}`;
      }

      try{
        let response = await fetch(`https://nutriplan-api.vercel.app/api/products/barcode/${x.currentTarget.dataset.mealId}`)
      let data = await response.json()


       save.push(
        {
          id: Date.now(),
          name: data.result.name,
          img: data.result.image,
          Protein: data.result.nutrients.protein,
          calories: data.result.nutrients.calories,
          carbs:data.result.nutrients.carbs,
          fat:data.result.nutrients.fat,
          time: getCurrentTime(),

        }

      )

       calculateTotalCalories()
      console.log("Totals:", totals);
      saveIntoLocalStorage()
      displayLoggedMeals()

      }
      catch{
        console.log('مشكله')
      }
      finally{
        document.querySelector(`#log-meal-${i}-btn`).innerHTML = `<button 
                   class=" log-meal-btn-2   flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
                   data-meal-id="5666">
                   <i class="fa-solid fa-clipboard-list"></i>
                   <span>Log This Meal</span>
                  </button>`

      }


      
    })

  }




}

const sidebar = document.getElementById("sidebar");
const openBtn = document.getElementById("header-menu-btn");
const closeBtn = document.getElementById("sidebar-close-btn");

// فتح السايدبار
openBtn.addEventListener("click", () => {
  sidebar.classList.add("open");
  console.log('sidebar opened');
});

// غلق السايدبار
closeBtn.addEventListener("click", () => {
  sidebar.classList.remove("open");
  console.log('sidebar closed');
});



