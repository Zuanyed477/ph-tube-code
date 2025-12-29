function lodCategories() {
  fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    .then((res) => res.json())
    .then((data) => displayCategories(data.categories));
}
function loadVideos(){
    fetch("https://openapi.programming-hero.com/api/phero-tube/videos")
        .then((res) => res.json())
        .then((data) => displayVideos(data.videos));
}

const loadCategoryVideos = (category_id) => {
   
    const url =`https://openapi.programming-hero.com/api/phero-tube/category/${category_id}`;
     console.log(url);

    fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const clickedButton = document.getElementById(`btn-${category_id}`);
      clickedButton.classList.add("active");
      console.log(clickedButton);
      displayVideos(data.category);
    });
}

// {
//     "category_id": "1001",
//     "category": "Music"
// }



function displayCategories(categories) {
// get the container
const categorContiner = document.getElementById("categor-continer");
// loop operation on array of obj
for(let category of categories){
    console.log(category);
    // creat elemant
const categoryDiv = document.createElement("div");

categoryDiv.innerHTML = `
    <button id="btn-${category.category_id}" onclick="loadCategoryVideos('${category.category_id}')" class="btn btn-sm hover:bg-red-500">${category.category}</button>

`;
// append child
categorContiner.appendChild(categoryDiv);
}

}
function displayVideos(videos) {        
    const videosContainer = document.getElementById("videos-container");

videosContainer.innerHTML = "";

if(videos.length == 0){
    videosContainer.innerHTML = `
    <div class="col-span-4 flex flex-col justify-center items-center gap-4 py-18">
    <img src="./asate/Icon.png" alt="">
    <h2 class="text-2xl font-bold">Oops!! Sorry, There is no content here</h2>
</div>
    `
return;
}

videos.forEach((video) => {
    console.log(video);
    const videoDiv = document.createElement("div");
    videoDiv.innerHTML = `
 <div class="card bg-base-100 ">
  <figure class="relative">
    <img class="w-full h-48 object-cover"
      src="${video.thumbnail}"
      alt="Shoes" />
      <span class="absolute bottom-2 right-2 text-sm text-white bg-black bg-opacity-70 px-2 rounded">3hrs 56 min ago</span>
  </figure>


  <div class=" flex gap-3 px-0">
    <div class="profile">
      <div class="avatar">
  <div class="ring-primary ring-offset-base-100 w-6 rounded-full ring-2 ring-offset-2">
    <img src="${video.authors[0].profile_picture}" />
  </div>
</div>
    </div>


    <div class="intro">
      <h2 class="text-sm font-semibold">Building a Winning UX Strategy Using the Kano Model</h2>
      <p class="text-sm text-gray-500 flex gap-1">${video.authors[0].profile_name}
        <img class="w-5 h-5" src="https://img.icons8.com/?size=48&id=SRJUuaAShjVD&format=png" alt="">
      </p>
      <p class="text-sm text-gray-500">${video.others.views} views</p>
    </div>
    </div>
  </div>
    `
videosContainer.appendChild(videoDiv);
});

};

lodCategories();

