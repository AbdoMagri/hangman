let letters = document.querySelector('.letters')
let gameOver = document.querySelector(".gameOver");
let alpha = Array.from("abcdefghijklmnopqrstuvwxyz");
let draw = document.querySelector(".draw");
alpha.forEach(element => {
    let letter = document.createElement("span");
    letter.classList.add("letter-box")
    letter.innerHTML = element.toUpperCase();
    letters.appendChild(letter)
});
const hangmanWords = {
    fruits: [
        "apple", "banana", "orange", "grape", "mango",
        "strawberry", "pineapple", "watermelon", "kiwi", "blueberry"
    ],
    animals: [
        "elephant", "giraffe", "dolphin", "kangaroo", "penguin",
        "butterfly", "rhinoceros", "chameleon", "octopus", "platypus"
    ],
    countries: [
        "canada", "brazil", "egypt", "japan", "australia",
        "germany", "morocco", "italy", "thailand", "argentina"
    ],
    programming: [
        "javascript", "function", "variable", "algorithm", "database",
        "framework", "compiler", "syntax", "iteration", "recursion"
    ],
    movies: [
        "inception", "avatar", "gladiator", "casablanca", "gravity",
        "jaws", "titanic", "matrix", "frozen", "parasite"
    ],
    sports: [
        "basketball", "swimming", "gymnastics", "volleyball", "badminton",
        "wrestling", "skateboarding", "archery", "fencing", "snowboarding"
    ],

    famousLandmarks: [
        "eiffel tower", "great wall", "statue of liberty", "taj mahal",
        "pyramids of giza", "colosseum", "mount rushmore", "stonehenge",
        "big ben", "christ the redeemer"
    ],

    movieTitles: [
        "star wars", "lord of the rings", "harry potter", "pulp fiction",
        "forrest gump", "fight club", "the godfather", "schindlers list",
        "the dark knight", "back to the future"
    ],

    scienceTerms: [
        "quantum mechanics", "photosynthesis", "periodic table", "black hole",
        "dna sequencing", "solar system", "global warming", "artificial intelligence",
        "renewable energy", "neural network"
    ],

    musicalInstruments: [
        "grand piano", "electric guitar", "french horn", "acoustic guitar",
        "bass guitar", "tenor saxophone", "double bass", "xylophone",
        "harmonica", "bagpipes"
    ],

    foodDishes: [
        "spaghetti bolognese", "chicken tikka masala", "beef bourguignon",
        "caesar salad", "fish and chips", "pad thai", "sushi rolls",
        "chocolate mousse", "apple pie", "garlic bread"
    ],

    famousPeople: [
        "albert einstein", "martin luther king", "marie curie", "nelson mandela",
        "william shakespeare", "cleopatra", "leonardo da vinci", "michael jordan",
        "queen elizabeth", "steve jobs"
    ],

    spaceAndAstronomy: [
        "milky way", "hubble telescope", "solar eclipse", "international space station",
        "red planet", "asteroid belt", "northern lights", "space shuttle",
        "dwarf planet", "light year"
    ],

    geography: [
        "amazon river", "rocky mountains", "sahara desert", "pacific ocean",
        "grand canyon", "great barrier reef", "nile river", "mount everest",
        "dead sea", "antarctica"
    ],

    boardGames: [
        "monopoly", "scrabble", "chess", "checkers", "risk",
        "clue", "battleship", "catan", "pictionary", "twister"
    ],

    tvShows: [
        "game of thrones", "stranger things", "the office", "friends",
        "breaking bad", "the simpsons", "black mirror", "the crown",
        "the mandalorian", "the big bang theory"
    ],

    bookTitles: [
        "to kill a mockingbird", "pride and prejudice", "the great gatsby",
        "harry potter", "the hobbit", "war and peace", "the catcher in the rye",
        "the alchemist", "one hundred years of solitude", "the lord of the rings"
    ],

    videoGames: [
        "the legend of zelda", "super mario bros", "minecraft", "grand theft auto",
        "fortnite", "call of duty", "red dead redemption", "the witcher",
        "final fantasy", "pokemon"
    ],

    carBrands: [
        "mercedes benz", "lamborghini", "ferrari", "rolls royce",
        "aston martin", "porsche", "tesla", "jaguar",
        "maserati", "bugatti"
    ],

    disneyMovies: [
        "the lion king", "frozen", "aladdin", "beauty and the beast",
        "toy story", "finding nemo", "mulan", "pocahontas",
        "the little mermaid", "moana"
    ]
};




let allKeys = Object.keys(hangmanWords);
let randomNumber = Math.floor(Math.random() * allKeys.length);
let randomCategory = allKeys[randomNumber];
// get category display
let category = document.querySelector('.from-category');
category.innerHTML = randomCategory;
let randomNumberWord = Math.floor(Math.random() * randomCategory.length);
let randomWordValue = hangmanWords[randomCategory][randomNumberWord];
// get answer block
let answer = document.querySelector(".answer");
// full answer place with bockses
for (let i = 0; i < randomWordValue.length; i++) {
    let span = document.createElement("span");
    if (randomWordValue[i] === ' ') {
        span.classList.add('space');
        span.innerHTML = " "
    }
    else {
        span.classList.add('ch');
    }
    answer.appendChild(span);
};
let letter = document.querySelector(".letter-box")
let rem = document.querySelector('.rem');
answer.children[0].innerHTML = randomWordValue[0].toUpperCase()
answer.children[randomWordValue.length - 1].innerHTML = randomWordValue[randomWordValue.length - 1].toUpperCase()
let wrong = 0;
let suc = 0;
let success = document.querySelector('.success');
document.addEventListener("click",(el) => {
    if (el.target.className === 'letter-box') {

        
            
            let clickedLetter = el.target.innerHTML.toUpperCase();
            
            let isThere = false;
    
            for (let i = 0; i < randomWordValue.length; i++) {
                let wordLetter = randomWordValue[i].toUpperCase();
    
                if (clickedLetter === wordLetter) {
                    isThere = true;
                    answer.children[i].innerHTML = clickedLetter;
                }
            }
        if (isThere === false) {
            wrong++;
            draw.classList.add(`wrong-${wrong}`);
            if (wrong === 9) {
                gameOver.classList.add("end");
                let showAnswer = document.createElement('span');
                showAnswer.innerHTML = randomWordValue;
                rem.appendChild(showAnswer);
                document.querySelectorAll('.letter-box').forEach(button => {
        button.style.pointerEvents = 'none';
        button.style.opacity = '0.5';
    });
            }
        }
        else {
            
                    let allRevealed = true;
    for (let i = 0; i < answer.children.length; i++) {
        if (answer.children[i].innerHTML === '' ) {
            allRevealed = false;
            break;
        }
    }
    
    if (allRevealed) {
        success.classList.add("end");
        document.querySelectorAll('.letter-box').forEach(button => {
        button.style.pointerEvents = 'none';
        button.style.opacity = '0.5';
    });
    }
                    
                
            }
            el.target.style.pointerEvents = 'none';
            el.target.style.opacity = '0.5';
        }
    }
)
let tryAgain = document.querySelectorAll('.try-again');
tryAgain[0].addEventListener("click", function() {
    location.reload();
})
tryAgain[1].addEventListener("click", function() {
    location.reload();
})

