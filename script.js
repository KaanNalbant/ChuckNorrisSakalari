async function getJoke() {
    const jokeElement = document.getElementById('joke');

    try {
        const response = await fetch('https://api.chucknorris.io/jokes/random');
        const data = await response.json();
        jokeElement.innerText = data.value;
    } catch (error) {
        jokeElement.innerText = "Bir hata oluştu. Lütfen tekrar deneyin.";
        console.error("Şaka getirilirken hata oluştu:", error);
    }
}

window.addEventListener('DOMContentLoaded', getJoke);
