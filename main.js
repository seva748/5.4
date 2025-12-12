let elCountryList = document.querySelector(".country-list")
let countySelect = document.querySelector(".country-select")
let searchInput = document.querySelector(".search-input")
let likeCl = document.querySelector(".likeCl")
let saveCl = document.querySelector(".saveCl")



if (!elCountryList) {
    console.error('Element ".country-list" not found in DOM')
}

function renderSelectOptions(arr, list){
    let countryResult = arr.reduce((prevValue, item) => {
        if(!prevValue.includes(item.region)){
            prevValue.push(item.region)
        }
        return prevValue
    },[])
countryResult.forEach(item => {
    let elOption = document.createElement('option')
    elOption.text = item
    elOption.value = item.toLowerCase()
    list.appendChild(elOption)
})
}

renderSelectOptions(countries, countySelect )

countySelect.addEventListener("change" , (evt) => {
    if(evt.target.value == "all"){
        renderCountryList(countries, elCountryList)
    }
    else{
        const selecedList = countries.filter(item => item.region.toLowerCase() == evt.target.value)
renderCountryList(selecedList, elCountryList)
    }

})


function renderCountryList(arr, list){
    list.innerHTML = null
    arr.forEach(item => {
        let elItem = document.createElement('li')
        elItem.className = "w-[300px] rounded-md bg-slate-400 overflow-hidden"
        elItem.innerHTML = `<img class="w-[200] h-[300]" src="${item.img}" alt="${item.name}" width="300" height="200">
                        <div class="p-5">
                            <p>Country: ${item.name}</p>
                            <p>Capital: ${item.capital}</p>
                            <p>Population: ${item.population}</p>
                            <p>region: ${item.region}</p>
                            <div class="p-2 flex justify-between">
                            <button onclick="handleLikeBtnClick(${item.id})" class="${item.active ? " text-red-500" : ""}" ><i class="fi fi-sr-heart"></i></button>
                            <button  onclick="handleSaveBtnClick(${item.id})" class="${item.saved ? " text-blue-400" : ""}" ><i class="fi fi-sr-bookmark"></i></button>
                            <button><i class="fi fi-rr-refresh"></i></button>
                            <button><i class="fi fi-sr-multiple"></i></button>
                            <button><i class="fi fi-rr-trash"></i></button>
                            </div>
                        </div>`
        if (!list) return
        list.appendChild(elItem)
    })
    likeCl.children[0].textContent = countries.filter(item => item.active).length
    saveCl.children[0].textContent = countries.filter(item => item.saved).length
    
}

elCountryList.addEventListener("click", (evt) => {
    if(evt.target.closest(".clicked-btn")) {
        evt.target.closest(".clicked-btn").classList.toggle("bg-red-500")
    }
})


renderCountryList(countries, elCountryList)



searchInput.addEventListener("input", (evt) => {
    const searchedList = countries.filter(item => item.name.toLowerCase().includes(evt.target.value.toLowerCase()) || item.capital.toLowerCase().includes(evt.target.value.toLowerCase()))
    renderCountryList(searchedList, elCountryList)
})

function handleLikeBtnClick(id) {
    const findedObj = countries.find(item => item.id == id)
    findedObj.active = !findedObj.active
renderCountryList(countries, elCountryList)
}

function handleSaveBtnClick(id) {
    const findedObj = countries.find(item => item.id == id)
    findedObj.saved = !findedObj.saved
renderCountryList(countries, elCountryList)
}

