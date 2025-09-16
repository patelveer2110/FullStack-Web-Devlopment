

const votes = {
    javascript: 0,
    python: 0,
    java: 0,
}

function vote(language) {
console.log(language);

    votes[language] += 1;
    updateVotes ();
    console.log(`Votes for ${language}: ${votes[language]}`);
    
}

const updateVotes = () => {
    console.log(`Votes: ${JSON.stringify(votes)}`);
     // Update the vote counts in the HTML
    
    document.getElementById('js-votes').textContent = votes.javascript;
     document.getElementById('py-votes').textContent= votes.python;
     document.getElementById('java-votes').textContent=votes.java;
}


setInterval( () => {
    console.log('Updating votes...');
    const languages = Object.keys(votes);
    const randomLanguage = languages[Math.floor(Math.random() * languages.length)];
    vote(randomLanguage);
    updateVotes();
},2000);