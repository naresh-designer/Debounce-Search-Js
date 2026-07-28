const API_URL=`https://pokeapi.co/api/v2/pokemon`
const inputElm = document.querySelector('.input')
const inputContainerElm = document.querySelector('.input-container')
const btnElm = document.querySelector('.btn')
const listCounterElm = document.querySelector('.listContainer')
const loadingElm = document.querySelector('.loading')


const state = {
    pokmeonList : [],
    filterSearch : [],
    timerId : '',
}

// Debounce 
const debounce = (fun,delay) => {

    return (...args)=>{
        clearTimeout(state.timerId)

        state.timerId = setTimeout(()=>{
            fun(...args)
        },delay)
    }
}


// Fetch Json
const fetchJson = async(url)=>{
    try {
        const res = await fetch(url)
        if(!res.ok) throw new Error('failed to fetch api')
        return res.json()
    } catch (error) {
        console.error(error.message);
    }
}

// Search INput

const handleSearch = (e) => {
    const value = e.target.value
    removeDropDown()

    if(!value){
        btnElm.classList.add('active')
        return
    }else{
        btnElm.classList.remove('active')
    }

    state.pokmeonList.filter((curElm)=>{
        if(curElm.slice(0,value.length) === value){
            state.filterSearch.push(curElm)
        }
    })

    createDropDown(state.filterSearch);
    console.log(state.filterSearch);
    
    
}

const createDropDown = (filterSearch)=>{
    const parentDiv = document.createElement('div')
    parentDiv.classList.add('list')
    
    filterSearch.forEach((curElm)=>{
        const childDiv = document.createElement('div')
        childDiv.innerHTML = curElm
        childDiv.addEventListener('click',handleList)
        parentDiv.appendChild(childDiv)
        inputContainerElm.appendChild(parentDiv)
    })
}

// Remove DropDown
const removeDropDown = () => {
    const listElm = document.querySelector('.list')
    if(listElm) return listElm.remove()
}

// Hanlde List
const handleList = (e) => {
    e.preventDefault()
    inputElm.value = e.target.innerHTML
    removeDropDown()
}

inputElm.addEventListener('input',debounce(handleSearch, 500))


// Handle Btn
const handleBtn = async()=>{
    const valueElm = inputElm.value


    try {

        loadingElm.textContent = "Loading...";

        const pokemon = await fetchJson(`${API_URL}/${valueElm}`);

        loadingElm.textContent = "";

        listCounterElm.innerHTML = `
            <h2>${pokemon.name}</h2>
            <p>ID : ${pokemon.id}</p>
            <p>Height : ${pokemon.height}</p>
            <p>Weight : ${pokemon.weight}</p>
        `;

    } catch {

        loadingElm.textContent = "";

        listCounterElm.innerHTML = `<p>Pokemon not found.</p>`;
    }

    inputElm.value = ''
}

btnElm.addEventListener('click',handleBtn)

// Fetch Data
const fetchData = async()=>{
    try {
        const data = await fetchJson(`${API_URL}/?limit=100`)
        const results = data.results
        state.pokmeonList = results.map((curElm)=>{
        return curElm.name
        })
        
    } catch (error) {
        console.error(error.message);
        
    }
}


fetchData()