const button = document.getElementById("generateBtn");

const input = document.getElementById("storyInput");

const storyList = document.getElementById("storyList");
const episodeOutput = document.getElementById("episodeOutput");
let stories = JSON.parse(localStorage.getItem("stories")) || [];

displayStories();

button.addEventListener("click", () => {

    const story = input.value.trim();

    if(story===""){

        alert("Please enter a story idea.");

        return;

    }

    stories.push(story);

    localStorage.setItem("stories", JSON.stringify(stories));

    input.value="";

    displayStories();

});

function displayStories(){

    storyList.innerHTML="";

    stories.forEach((story,index)=>{

        storyList.innerHTML +=`

        <div class="storyCard">

            <h3>Story ${index+1}</h3>

            <p>${story}</p>

            <button onclick="generateEpisode(${index})">

🎬 Generate Episode

</button>

<button onclick="deleteStory(${index})">

🗑 Delete

</button>
        </div>

        `;

    });

}

function deleteStory(index){

    stories.splice(index,1);

    localStorage.setItem("stories", JSON.stringify(stories));

    displayStories();

}
function generateEpisode(index){

    const idea = stories[index];

    episodeOutput.innerHTML = `

    <div class="outputCard">

        <h2>🎬 Episode Plan</h2>

        <h3>Title</h3>

        <p>${idea}</p>

        <h3>Main Character</h3>

        <ul>

            <li>Sunny</li>

            <li>Coco Teddy</li>

            <li>Bubbles Bunny</li>

        </ul>

        <h3>Scenes</h3>

        <ol>

            <li>Wake up</li>

            <li>Adventure begins</li>

            <li>Learning moment</li>

            <li>Song time</li>

            <li>Happy ending</li>

        </ol>

        <h3>Song Theme</h3>

        <p>Fun educational nursery rhyme.</p>

        <h3>Video Prompt</h3>

        <p>

        Pixar-quality 3D animation,

        colorful nursery,

        expressive toddler,

        warm lighting,

        magical atmosphere,

        educational cartoon,

        cinematic camera,

        ultra detailed.

        </p>

    </div>

    `;

}