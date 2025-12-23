let student = JSON.parse(localStorage.getItem("student")) || [];

let edit = null;

const form = document.getElementById('form');

const tableBody = document.getElementById('tablebody');

form.addEventListener("submit", (e) => {

    e.preventDefault();

    let name = document.getElementById("name").value;
    let mark = document.getElementById("mark").value;



    if (edit === null) {
        student.push({
            id: Date.now(),
            name,
            mark
        })
        notification("Record added successfully", "success")
    } else {
        student[edit].name = name;
        student[edit].mark = mark;
        edit = null;
        notification("Record updated successfully", "update")
    }

    localStorage.setItem("student", JSON.stringify(student))

    form.reset()

    table();
})



function table() {
    tableBody.innerHTML = "";

    student.forEach((student, index) => {
        tableBody.innerHTML += `
      <tr>
        <td>${student.name}</td>
        <td>${student.mark}</td>
        <td>
          <button class="action-btn" id="edit-btn" onclick="editStudent(${index})">Edit</button>
          <button class="action-btn" id="delete-btn" onclick="deleteStudent(${student.id})">Delete</button>
        </td>
      </tr>
    `
    })
}



function deleteStudent(id) {
    let confirms = window.confirm("Do you really want to remove this record?")
    if (confirms) {
        student = student.filter((student) => student.id !== id)
        localStorage.setItem("student", JSON.stringify(student))
    }
    table()
    console.log("deleteStudent");
    notification("Record deleted successfully", "delete")
}



function editStudent(index) {
    document.getElementById('name').value = student[index].name;
    document.getElementById('mark').value = student[index].mark;
    edit = index;
    table()
    console.log("editStudent");
}



function notification(message, type) {
    const notify = document.getElementById('notification')

    notify.textContent = message;
    notify.className = `notification ${type}`
    notify.style.display = "block"

    setTimeout(() => {
        notify.style.display = "none"
    }, 2000)
}

table()