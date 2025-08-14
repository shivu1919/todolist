let count = 1

document.getElementById('time').innerHTML = Date().slice(0,15)

function addTask(){
    let text = document.getElementById('inp').value

    if(text.trim()==''){
        alert("Please enter a task")
    }
    else{
        let item = document.createElement('div')
        item.id = count
        item.className = "task"
        count++

        let s = document.createElement('span')
        s.innerHTML = text
        let img = document.createElement('img')
        img.src = "remove.png"

        

        item.appendChild(s)
        item.appendChild(img)

        document.getElementById('list').appendChild(item)
        document.getElementById('inp').value = ''
        count++
    }
    
}

