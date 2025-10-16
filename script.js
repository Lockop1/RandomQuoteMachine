const quotes = [
  { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Don’t let yesterday take up too much of today.", author: "Will Rogers" },
  { text: "It’s not whether you get knocked down, it’s whether you get up.", author: "Vince Lombardi" },
  { text: "If you are working on something exciting, it will keep you motivated.", author: "Steve Jobs" },
  { text: "Success is not final; failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Hard times don’t create heroes. It is during the hard times when the hero within us is revealed.", author: "Bob Riley" },
  { text: "The harder you work for something, the greater you’ll feel when you achieve it.", author: "Unknown" },
  { text: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "Don’t wait for opportunity. Create it.", author: "George Bernard Shaw" },
  { text: "Don’t limit your challenges. Challenge your limits.", author: "Jerry Dunn" },
  { text: "Work hard in silence, let your success make the noise.", author: "Frank Ocean" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Doubt kills more dreams than failure ever will.", author: "Suzy Kassem" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "Believe you can and you’re halfway there.", author: "Theodore Roosevelt" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "Quality is not an act, it is a habit.", author: "Aristotle" },
  { text: "Don’t be pushed around by the fears in your mind. Be led by the dreams in your heart.", author: "Roy T. Bennett" },
  { text: "You don’t have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "Opportunities don’t happen. You create them.", author: "Chris Grosser" },
  { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
  { text: "Go the extra mile. It’s never crowded.", author: "Wayne Dyer" },
  { text: "Keep your eyes on the stars and your feet on the ground.", author: "Theodore Roosevelt" },
  { text: "You miss 100% of the shots you don’t take.", author: "Wayne Gretzky" },
  { text: "The man who moves a mountain begins by carrying away small stones.", author: "Confucius" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "Don’t wish it were easier. Wish you were better.", author: "Jim Rohn" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis" },
  { text: "Everything you’ve ever wanted is on the other side of fear.", author: "George Addair" },
  { text: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Perseverance is not a long race; it is many short races one after another.", author: "Walter Elliot" },
  { text: "Fall seven times, stand up eight.", author: "Japanese Proverb" },
  { text: "The only place where success comes before work is in the dictionary.", author: "Vidal Sassoon" },
  { text: "Whether you think you can or think you can’t, you’re right.", author: "Henry Ford" },
  { text: "Failure will never overtake me if my determination to succeed is strong enough.", author: "Og Mandino" },
  { text: "We may encounter many defeats, but we must not be defeated.", author: "Maya Angelou" },
  { text: "Your passion is waiting for your courage to catch up.", author: "Isabelle Lafleche" },
  { text: "Magic is believing in yourself; if you can do that, you can make anything happen.", author: "Johann Wolfgang von Goethe" },
  { text: "If you want to fly, you have to give up the things that weigh you down.", author: "Toni Morrison" }
];
const textEl = document.getElementById("text");
const authorEl = document.getElementById("author");
const quotationEl = document.getElementById("quotation-mark");

const quoteBoxEl = document.getElementById("quote-box");
const newBtnEl   = document.getElementById("new-quote");
const tweetEl    = document.getElementById("tweet-quote");




function GenerateQuote(){
    //Start fade
    textEl.classList.add("fade");
    authorEl.classList.add("fade");
    quotationEl.classList.add("fade");

    setTimeout(() => {
        //Get quote
        const index = Math.floor(Math.random() * quotes.length);
        const {text, author} = quotes[index];
        
        //Set quote
        textEl.textContent = text;
        authorEl.textContent = "— " + author;

        //Configure Tweet
        const tweetText = "\"" + text + "\" — " + author;
        document.getElementById('tweet-quote').href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(tweetText);


        //Change bg color
        const theme = pickTheme();
        applyTheme(theme);
        
        requestAnimationFrame(() => {
            textEl.classList.remove("fade");
            authorEl.classList.remove("fade");
            quotationEl.classList.remove("fade");
        });
    }, 500);
}

function pickTheme() {
  // one random hue → coordinated palette
  const h = Math.floor(Math.random() * 360);
  return {
    body: `hsl(${h} 70% 60%)`,  // page background
    card: `hsl(${h} 60% 35%)`,  // quote-box background (darker)
    accent: `hsl(${h} 80% 50%)` // buttons/icons
  };
}

function applyTheme(theme) {
  document.body.style.backgroundColor = theme.body;
  quoteBoxEl.style.backgroundColor = theme.card;
  newBtnEl.style.backgroundColor = theme.accent;
}

GenerateQuote();

document.getElementById("new-quote").addEventListener('click', GenerateQuote);