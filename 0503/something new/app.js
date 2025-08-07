const form = document.querySelector('#form');
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    getmovies();
});

const getmovies = async()=>{
    let s = document.querySelector('#text').value;
    const res = await axios(`https://api.tvmaze.com/search/shows?q=${s}`);
    console.log(res.data);
    getimags(res.data);
}
const getimags = (AM)=>{
    for(let x of AM){
        const img = document.createElement('IMG');
        img.src = x.show.image.medium;
        document.body.appendChild(img);
        const p = document.createElement('p');
        p.innerText = x.show.name;
        document.body.appendChild(p);
    }
}