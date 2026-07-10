const inputBox = document.querySelector(".inputBox");
const searchBtn = document.querySelector(".searchBtn");
const watchLater = document.querySelector(".watchLater");
const container = document.querySelector(".container");

const getAnime = async (name) => {
    container.innerHTML = "<h2>Fetching Anime...</h2>";
    try{
        const data = await fetch(`https://api.jikan.moe/v4/anime?q=${name}`);
        const response = await data.json();
        container.innerHTML = '';
        console.log(container.textContent);
        response.data.forEach(anime => {
            const animeList = document.createElement('div');
            animeList.classList.add('animeList');
            animeList.innerHTML = `
                                  <img src="${anime.images.jpg.image_url}" alt="${anime.title} class='animeImg'">
                                  <h3>${anime.title}</h3>
                                  <p><span>Episodes:</span> ${anime.episodes}</p>
                                  <p><span>Genre:</span> ${anime.genre}</p>
            `;
            // console.log(anime);
    
            const addBtn = document.createElement('button');
            addBtn.textContent = "Add";
            addBtn.classList.add('addBtn');
            animeList.appendChild(addBtn);
            container.appendChild(animeList);
            
            addBtn.addEventListener('click', () => {
                watchList(anime.title);
                watchListPanel.style.display = 'none';
                // 
                console.log("added:", anime.title);
            });
        });
    }catch(error){
        container.innerHTML = "<h2>Error in fetching anime....</h2>";
    }
}


// function saveToLocal(animeName){
//     const save = [];
//     animeName.forEach(name=>{
//         save.push(name.title);
//     });
//     localStorage.setItem('animeName', JSON.stringify(save));
// }

    const watchListPanel = document.createElement('div');
    watchListPanel.classList.add('watchListPanel');

    let watchListUl = document.createElement('ul');
    watchListUl.classList.add('watchListUl');

    
    let crossBtn = document.createElement('button');
    crossBtn.textContent = 'X';
    crossBtn.classList.add('crossBtn');

    watchListPanel.appendChild(crossBtn);
    watchListPanel.appendChild(watchListUl);
    document.body.appendChild(watchListPanel);

    watchListPanel.style.display = 'none';
    
    crossBtn.addEventListener("click", () => {
      watchListPanel.style.display = "none";
    });

    function watchList(animeTitle){
        watchListPanel.style.display = 'block';

        const li = document.createElement('li');
        li.classList.add('watchLaterItem');

        const titleSpan = document.createElement('span');
        titleSpan.textContent = animeTitle;

        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.classList.add('removeBtn');

        removeBtn.addEventListener('click', ()=>{
            li.remove();
        });

        if(animeTitle){
            li.appendChild(titleSpan);
            li.appendChild(removeBtn);
            watchListUl.appendChild(li);
        }else{
            return;
        }

        saveToLocal(animeTitle);
        
    }

    // console.log(watchListUl.children.length);


watchLater.addEventListener('click', (anime)=>{
    watchList(anime.title);
});



searchBtn.addEventListener('click', ()=>{
    const animeName = inputBox.value.trim();
    if(!animeName){
        container.innerHTML = '<h2>Please search for valid anime in the search box...</h2>';
        return;
    }
    getAnime(animeName);
    inputBox.value = '';

});

inputBox.addEventListener('keydown', (e)=>{
    if(e.key === "Enter"){
        getAnime(inputBox.value.trim());
        inputBox.value = '';
    }
});

