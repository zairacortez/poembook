const flipSound = new Audio("pageflip.mp3");
flipSound.volume = 0.15;

const modeToggle = document.getElementById("mode-toggle");

modeToggle.addEventListener("change", () => {
    document.body.classList.toggle("dark-mode", modeToggle.checked);
    localStorage.setItem("readingMode", modeToggle.checked);
});

if (localStorage.getItem("readingMode") === "true") {
    modeToggle.checked = true;
    document.body.classList.add("dark-mode");
}

const pages = [
    { type: "cover", 
        title: "Every Thought of You", 
        subtitle: "A Collection of Poems", 
        author: "By Zaira" },
    { type: "acknowledgement", 
        title: "Dedication", 
        content: "Thank you for the late night talks, \nthe games, the shared screens, and the quiet \ncomfort of simply being there.\nThis book is written with love,\nfor the one who unknowingly inspired\nevery word, every pause, and every feeling.\n\nThank you for existing." },
    { type: "poem", 
        title: "A Shade of You", 
        content: "Red is my favorite color\nbut I never thought it will be a person someday.\nNow it laughs, it lingers, it loves\nand somehow,\nit looks exactly like you." },
    { type: "poem", 
        title: "Learning You", 
        content: "8.1 billion people in the world, and you’re the one I choose.\nSo many languages exist, yet I only want to learn yours\nto speak your love language fluently,\nto understand your heart and your soul,\nand to love you\nthe way you’ve always deserved to be loved." },
    { type: "poem", 
        title: "Held in Words", 
        content: "If you were a poem,\nI’d memorize every line.\nI’d read you slowly,\nover and over,\nletting every line\nfall in love with me." },
    { type: "poem", 
        title: "Misread Love", 
        content: "I still make mistakes when reading.\nYou wrote me “good morning,”\nand I read it as “I love you.”\nLove teaches me to misread,\nand in every mistake, I find you." },
    { type: "poem", 
        title: "All In", 
        content: "I would lose myself for you,\nwalk willingly into ruin,\njust to feel your heart\nbreak against mine.\nI want you\nnot safely,\nnot gently,\nbut completely." },
    { type: "poem",
        title: "Markup of Love", 
        content: "In HTML, you’re my structure.\nIn CSS, my style.\nEven the simplest page\nfeels complete\nwhen you’re in it." },
    { type: "poem",
        title: "Runtime Heart", 
        content: "You crash my system like JavaScript at midnight,\nunpredictable, asynchronous,\nyet every action you take\nalways resolves to a smile." },
    { type: "poem",
        title: "Let It Live", 
        content: "Even when we are apart,\nI hope you feel me there,\nnot as ache,\nbut as comfort,\na presence that reminds you\nyou are never alone.\nI do not ask for forever,\nonly for a small place in your soul\nwhere my love can stay,\nuntouched by time,\nuntouched by distance." },
    { type: "poem", 
        title: "Between Maybe", 
        content: "I’ve always been indecisive in life,\nstanding between maybe and might.\nBut this time my heart speaks true,\nI know what I want, and it’s you." },
    { type: "poem", 
        title: "Favorite Duo", 
        content: "We’re duos on the map, side by side\ncovering corners, taking every stride.\nNot just in-game, but in all I do,\nlife’s a better game whenever it’s with you.\nFrom spike plants to late-night chats,\nyou’ve got my back through all life’s stats.\nEvery round, every moment, every cue,\nMy favorite duo will always be you." },
    { type: "poem", 
        title: "More Than Stars", 
        content: "Even with a million stars in view,\nnothing in heaven compares to you.\nLet the universe fade and fall,\nyour eyes alone outshine it all." },
    { type: "poem",
        title: "Fading Doubts", 
        content: "Hearing you makes my day,\nlike no work on a holiday.\nYour laugh, your gentle way,\nmakes all my doubts just fade away." },
    { type: "poem",
        title: "Night Ache", 
        content: "The storms in my head have destroyed\nthe garden my soul once held,\nleaving only ruin, silence, and shadows \nwhere beauty once dwelled.\nI want you in the dead of the night,\nwhen the world goes still and the dark feels alive." },
    { type: "poem", 
        title: "In Bloom", 
        content: "If I had a flower for every thought of you,\nI’d grow a garden infinite and wild,\nwhere every step reminds me\nhow much I want you." },
    { type: "poem",
        title: "Quiet Strength", 
        content: "You fought so hard to be you today,\nand I admire you more with each passing day.\nThrough all the struggles you’ve been through,\neven when loss appears out of the blue,\nI hope, with all my heart, your dreams come true." },
    { type: "poem",
        title: "Sacred Want", 
        content: "If wanting you is my undoing,\nthen let ruin be my devotion.\nIn you,\nmy wandering heart finds reverence,\nand my longing learns how to pray." },
    { type: "poem",
        title: "Lost in Code", 
        content: "Your soul is as beautiful as programming.\nThey never have time to understand the beauty of it.\nI, on the other hand\nwouldn’t mind getting lost in your code,\nand maybe sneaking in a little mischief along the way."},
    { type: "poem",
        title: "On Your Screen", 
        content: "You’re on the screen,\nheadset on, voice soft,\neyes on the screen,\nstreaming your game, \nthe coolest I’ve seen.\nEvery move, every play, \nI watch with a grin"},
    { type: "poem",
        title: "Unbroken", 
        content: "I want to return you\nto the version of yourself\nwho laughed without holding back,\nwho dreamed without trembling,\nwho believed without fear."},
    { type: "poem",
        title: "Soft Shine", 
        content: "When darkness falls upon your side,\nI’ll shine for you, your quiet guide.\nNot to dazzle, not to blind,\nbut bring the calm you seek to find."},
    { type: "poem",
        title: "Unbearable Wanting", 
        content: "The world blurs,\ntime forgets how to move,\nand all that remains\nis this unbearable wanting.\n\nEverything changes,\nbecause suddenly\nevery future I imagine\nhas your name written inside it."},
    { type: "poem",
        title: "Spiderman?", 
        content: "If Peter Parker was bitten by a spider \nand became Spider-Man, \ncan I bite you \nso you can be my man?"},
    { type: "poem",
        title: "Debugging Love", 
        content: "Programming is hard to understand at first sight, \nlines look confusing, nothing feels right.\nBut spend time with the code, be patient and true,\nand slowly, it starts making sense like you.\n\nLove works the same, not instant or fast,\nit’s learned through effort, through time that lasts.\nSo I’m here debugging my heart every day,\nbecause you’re worth the time it takes to stay."},
    { type: "poem",
        title: "Taught Gently", 
        content: "You showed me how to hold the line,\nto aim, to move, to read the sign.\nI may miss headshots, fumble and fall,\nbut your patience and laughter taught me it all.\nI’m thankful, truly baby all because of you."},
    { type: "poem",
        title: "Where s Meet", 
        content: "Even if the world hides you,\neven if the night keeps you from me,\nI will search, I will follow,\nI will want you endlessly.\nUntil every corner of you is known,\nand every piece of my heart\nfinds its echo in yours."},
    { type: "poem",
        title: "Worth It", 
        content: "I keep offering my heart,\nevery broken fragment, every hidden light,\nbecause wanting you\nis worth being undone a thousand times."},
    { type: "poem",
        title: "Joy Carried", 
        content: "I want to kiss your smile,\nto learn its shape, to make it mine.\nTo carry your laughter inside me,\nto hold your joy where no one else can reach,\nand let it consume me completely."},
    { type: "poem",
        title: "Heart.py", 
        content: "I coded my heart in Python, clean and true,\nevery function somehow leads to you.\nYou’re my final commit, no undo in sight,\nforever running in my heart day and night."},
    { type: "poem",
        title: "Inner Battles", 
        content: "I see the cracks you try to hide,\nthe battles fought on the inside.\nYet every flaw, every scar, every tear,\nmakes me admire you more, my dear."},
    { type: "poem",
        title: "Warm Voice", 
        content: "Your voice is like a cozy song,\nSoft and warm, it feels like home.\nEvery “hello” makes me smile wide,\nI’d press play on you all the while."},
    {type: "final",
        content: `If you reached the end,\nthank you for reading me.\nConsider this book a small deployment of everything \nmy heart has been processing.\n\nSome feelings are easier to write\nthan to say out loud.`
}
];

const hamburger = document.getElementById("hamburger");
const tocDiv = document.getElementById("toc");
const poemDisplay = document.getElementById("poem-display");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

let currentPage = 0;

function displayPage(index) {
    const page = pages[index];
    const pageInner = poemDisplay.querySelector(".page-inner");
    if (!pageInner) return;

    if (page.type === "poem") {
        hamburger.classList.remove("hidden");
        pageInner.style.overflowY = "auto";
    } else {
        hamburger.classList.add("hidden");
        pageInner.style.overflowY = "hidden"; 
    }

    if (page.type === "cover") {
        pageInner.innerHTML = `
            <div class="cover">
                <h1>${page.title}</h1>
                <h2>${page.subtitle}</h2>
                <p class="author">${page.author}</p>
            </div>
        `;
    } else if (page.type === "acknowledgement") {
        pageInner.innerHTML = `
            <div class="acknowledgement ack-text">
               <h2>${page.title}</h2>
               <p>${page.content.replace(/\n/g, "<br>")}</p>
            </div>
        `;
    } else if (page.type === "final") {
    pageInner.innerHTML = `
        <div class="final-page">
            <div class="shimmer"></div>
            <p class="glow-text">${page.content.replace(/\n/g, "<br>")}</p>
            <div class="hearts-container">
                <span>♥</span>
                <span>♥</span>
                <span>♥</span>
                <span>♥</span>
                <span>♥</span>
            </div>
        </div>
    `;
    } else if (page.type === "poem") {
        pageInner.innerHTML = `
            <div class="poem-title">${page.title}</div>
            <div class="poem-content">${page.content.replace(/\n/g, "<br>")}</div>
        `;
    } if (page.type === "poem") {
    const pageNumber = document.createElement("div");
    pageNumber.classList.add("page-number");

    const poemPages = pages.filter(p => p.type === "poem");
    const currentPoemIndex = poemPages.findIndex(
        p => p.title === page.title
    );

    pageNumber.textContent = currentPoemIndex + 1;
    pageInner.appendChild(pageNumber);
}
     prevBtn.style.visibility = index === 0 ? "hidden" : "visible";
     nextBtn.style.visibility = index === pages.length - 1 ? "hidden" : "visible";
}

function flipToPage(newIndex, direction) {
    const pageEl = poemDisplay; 
    const pageInner = pageEl.querySelector(".page-inner");

    flipSound.currentTime = 0;
    flipSound.play();
    pageEl.classList.add(direction === "next" ? "flip-next" : "flip-prev");

    setTimeout(() => {
        displayPage(newIndex);
        currentPage = newIndex;

        pageEl.classList.remove("flip-next", "flip-prev");
    }, 400); 
}

function showTOC() {
    tocDiv.innerHTML = "";
    const title = document.createElement("h3");
    title.textContent = "List of Poems";
    const ul = document.createElement("ul");

    let poemNumber = 1;
    pages.forEach((page, index) => {
        if (page.type === "poem") {
            const li = document.createElement("li");
            li.textContent = `${poemNumber}. ${page.title}`;
            li.addEventListener("click", () => {
                currentPage = index;
                displayPage(currentPage);
                tocDiv.classList.add("hidden");
            });
            ul.appendChild(li);
            poemNumber++;
        }
    });

    tocDiv.appendChild(title);
    tocDiv.appendChild(ul);
    tocDiv.classList.toggle("hidden");
}

hamburger.addEventListener("click", showTOC);

prevBtn.addEventListener("click", () => {
    if (currentPage > 0) {
        flipToPage(currentPage - 1, "prev");
    }
});

nextBtn.addEventListener("click", () => {
    if (currentPage < pages.length - 1) {
        flipToPage(currentPage + 1, "next");
    }
});

document.addEventListener("DOMContentLoaded", () => displayPage(currentPage));
