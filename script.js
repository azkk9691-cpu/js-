const userName = prompt('ismingizni kiriting?');

const nameElement = document.createElement('div')

nameElement.textContent  = 'ism:'  +'   '+  userName;

nameElement.style.fontSize = '30px'
nameElement.style.color = 'yellow'
nameElement.style.textAlign = 'center'
nameElement.style.position = 'absolute'
nameElement.style.top = '50%'
nameElement.style.left = '10%'

document.body.appendChild(nameElement)

//

const userage = prompt('familiyangi nima ?');

const ageElement = document.createElement('div')

ageElement.textContent  = 'familiya:' +' '+ userage;

ageElement.style.fontSize = '30px'
ageElement.style.color = 'black'
ageElement.style.textAlign = 'center'
ageElement.style.position = 'absolute'
ageElement.style.top = '50%'
ageElement.style.left = '25%'

document.body.appendChild(ageElement) 

// 

const userCtiy = prompt('qayerda yashaysiz ?');

const cityElement = document.createElement('div')

cityElement.textContent  = 'yashaydigan shaxar:' +' '+ userCtiy;

cityElement.style.fontSize = '30px'
cityElement.style.color = 'aqua'
cityElement.style.textAlign = 'center'
cityElement.style.position = 'absolute'
cityElement.style.top = '50%'
cityElement.style.left = '45%'

document.body.appendChild(cityElement) 