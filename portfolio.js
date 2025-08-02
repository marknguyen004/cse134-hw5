const LOCAL_STORAGE_KEY = "myProjects";
const REMOTE_URL = "https://my-json-server.typicode.com/marknguyen004/project-card/projects"; 

const defaultProjects = [
    {
        "title": "Binary Search Tree",
        "img": "/image/binarytreestock.jpg",
        "alt": "Visualization of a binary search tree",
        "desc": "Implementation of Binary Search Tree (BST) and showcasing its elements",
        "url": "https://github.com/marknguyen004/Binary-Search-Tree.git"
    },
    {
        "title": "Bloom Filters & Count-Min Sketch",
        "img": "/image/keystock.jpg",
        "alt": "Bloom Filter key illustration",
        "desc": "Demonstrating Hasing Data Structures with a Bloom Filter and Count-Min Sketch",
        "url": "https://github.com/marknguyen004/Hashing.git"
    },
    {
        "title": "Burrows-Wheeler Transform",
        "img": "/image/stringdoll.jpg",
        "alt": "String transformation illustration",
        "desc": "Illustrating fast string searching with Burrows-Wheeler Transform",
        "url": "https://github.com/marknguyen004/Burrows-Wheeler-Transform.git"
    }
];

if (!localStorage.getItem(LOCAL_STORAGE_KEY)) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(defaultProjects));
}

function renderProjects(projects) {
    const container = document.querySelector(".cards-container");
    container.innerHTML = ""; 

    projects.forEach(proj => {
        const card = document.createElement("project-card");
        card.innerHTML = `
        <h2>${proj.title}</h2>
        <picture>
            <img src="${proj.img}" alt="${proj.alt}">
        </picture>
        <p>${proj.desc}</p>
        <a href="${proj.url}" target="_blank">View Source Code</a>
        `;
        container.append(card);
    });
}


document.getElementById("load-local").addEventListener("click", () => {
    const localData = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || "[]");
    renderProjects(localData);
});


document.getElementById("load-remote").addEventListener("click", async () => {
    try {
        const res = await fetch(REMOTE_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const projects = await res.json();  
        renderProjects(projects);
    } catch (err) {
        alert("Failed to fetch remote data: " + err.message);
    }
});

document.getElementById("load-local").click();
