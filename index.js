let array = [];
let showdata = document.getElementById("data");

function showlist() {
    showdata.innerHTML = "";
    for (let i = 0; i < array.length; i++) {
        showdata.innerHTML += `
        <div class ="list">
            <p>${array[i].fname}</p>
            <p>${array[i].lname}</p>
            <button onclick="remove(${i})">delete</button>
            <button onclick="edit(${i})">Edit</button>
        </div>`;
    }
}

function add1() {

    let finput = document.getElementById("fname").value;
    let linput = document.getElementById("lname").value;

    
    if (finput === "" || linput === "") {
        alert("Please fill both fields!");
        return;
    }
    let obj1 = { fname: finput, lname: linput };
    array.push(obj1);
    console.log(array);
    showlist();
}

function remove(i) {
    console.log("remove = " + i);
    array = array.filter((value, index) => i != index);
    console.log(array);
    showlist();
}

function edit(i) {
    let userfname = prompt("enter your first name");
    let userlname = prompt("enter your Last name");

    array[i].fname = userfname;
    array[i].lname = userlname;

    alert("Edited Successfully");
    showlist();
}