let playMusic = document.getElementById('playBtn')
let pauseMusic = document.getElementById('pauseBtn')
let playPauseMusic = document.getElementById('playPauseBtn')


let audio = new Audio ('audio/SB_Live_-_Mixtape_2.mp3')

// console.log(playMusic, pauseMusic, playPauseMusic);

playMusic.addEventListener('click', ()=>{
    audio.play()
})

pauseMusic.addEventListener('click', ()=>{
    audio.pause()
})

playPauseMusic.addEventListener('click', ()=>{
    audio.paused ? audio.play() : audio.pause()
})


let studentDetails = {
    name: 'John Doe',
    gender: 'Male',
    faculty: 'Engineering',
    department: 'Mechanical Engineering',
    studentID: '202456',
    email: 'johndoe23@gmail.com',
    address : {
        stressAddress: 'Eric Moore Street',
        city: 'Ibadan',
    },
    country: 'Nigeria'
}

// Using Dot Notation and Bracket (Square Bracket) Notation
console.log(studentDetails.address.city);
console.log(studentDetails['gender']);

studentDetails.name = 'Usman Umar'
console.log(studentDetails);


let {name, gender, faculty} = studentDetails
console.log(name);


let fruits = ['Paw Paw', 'Apple', 'Water Melon', 'Orange', 'Pine Apple']
console.log(fruits.length);
console.log(fruits.indexOf('Apple'));


newFruits = ['Straw Berry', 'Guava', 'Grape', 'Lime', 'Banana', fruits]
console.log(newFruits);