let quotesArray = [
    {
        qoute: "The best revenge is massive success.",
        author: "--Frank Sinatra",
    },
    {
        qoute: "It's not what happens to you, but how you react to it that matters.",
        author: "--Epictetus",
    },
    {
        qoute: "The best revenge is massive success.",
        author: "--Frank Sinatra",
    },
    {
        qoute: "Resentment is like drinking poison and waiting for your enemies to die.",
        author: "--Nelson Mandela",
    },
    {
        qoute: "Do not take life too seriously. You will not get out alive.",
        author: "--Frank Sinatra",
    },
    {
        qoute: "Resentment is like drinking poison and waiting for your enemies to die.",
        author: "--Frank Sinatra",
    },
    {
        qoute: "Resentment is like drinking poison and waiting for your enemies to die.",
        author: "--Frank Sinatra",
    },
    {
        qoute: "Resentment is like drinking poison and waiting for your enemies to die.",
        author: "Epictetus",
    },
];



let oldRandom = -1

function generateQuote() {

    let currentRandom;
    do {

        currentRandom = Math.floor(Math.random() * quotesArray.length)

    } while (oldRandom === currentRandom);

    let qoute = quotesArray[currentRandom]
    oldRandom = currentRandom

 document.getElementById('quote').innerHTML = qoute.qoute
 document.getElementById('author').innerHTML = qoute.author
document.querySelector('article').classList.remove('d-none')
}