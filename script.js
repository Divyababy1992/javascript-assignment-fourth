let list = document.getElementById('list')

function addContact() {
  let name = document.getElementById('name').value;
  let phone = document.getElementById('phone').value;
  let deleteBtn=document.getElementById('delete');
  if (name === "" ) {
    alert("Please enter the name");
    return;}
    else if(phone=== ""){
      alert('please enter the phone number');
      return;
    
  }
  let li = document.createElement('li');
  li.innerHTML = `${name}- ${phone}`;

  list.appendChild(li);
}

async function fetchData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users")

    const data = await response.json();


    data.forEach(user => {
      let li = document.createElement('li');
      li.innerHTML = `${user.name}-${user.phone}`;

      list.appendChild(li);

    });

  } catch (error) { console.error(error) }
}


fetchData();
function deleteBtn(){
  list.innerHTML=""
};