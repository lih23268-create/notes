function getNotes(){
const data = localStorage.getItem("notes")
return data ? JSON.parse(data) : []
}

function saveNote(){
const input = document.getElementById("noteInput")
const text = input.value.trim()

if(!text) return

let notes = getNotes()

notes.unshift({
text:text,
time:Date.now()
})

localStorage.setItem("notes", JSON.stringify(notes))

input.value=""

renderNotes()
}

function deleteNote(index){
let notes = getNotes()

notes.splice(index,1)

localStorage.setItem("notes", JSON.stringify(notes))

renderNotes()
}

function renderNotes(){

const notes = getNotes()

const container = document.getElementById("notesContainer")

container.innerHTML=""

notes.forEach((note,i)=>{

container.innerHTML += `
<div class="note-card">
<div class="delete-btn" onclick="deleteNote(${i})">×</div>
<div class="content">${note.text}</div>
</div>
`

})

}

function searchNotes(){

const query = document.getElementById("search").value.toLowerCase()

const cards = document.querySelectorAll(".note-card")

cards.forEach(card=>{

const content = card.querySelector(".content")
const rawText = content.innerText

if(query){

const regex = new RegExp(`(${query})`,"gi")

if(rawText.toLowerCase().includes(query)){

content.innerHTML = rawText.replace(regex,"<mark>$1</mark>")
card.style.display="block"

}else{

card.style.display="none"

}

}else{

content.innerHTML = rawText
card.style.display="block"

}

})

}

window.onload = renderNotes