function Pet(name, age, breed, gender, service) {
    this.name = name;
    this.age = age;
    this.breed = breed;
    this.gender = gender;
    this.service = service;
}

let pet4 = new Pet("Luna", 2, "Siberian Husky", "Female", "Grooming");  
let pet5 = new Pet("Charlie", 4, "Beagle", "Male", "Vaccination");
let pet6 = new Pet("Max", 1, "Poodle", "Male", "Check-up");

let petsList = [pet4, pet5, pet6];

function displayPetsTable() {
    let rowsHTML = "";
    
    for (let i = 0; i < petsList.length; i++) {

        rowsHTML = rowsHTML + "<tr>" +
            "<td>" + petsList[i].name + "</td>" +
            "<td>" + petsList[i].age + "</td>" +
            "<td>" + petsList[i].gender + "</td>" +
            "<td>" + petsList[i].service + "</td>" +
            "<td>" + petsList[i].breed + "</td>" +
            
            "<td><button class='btn-delete' onclick='deletePet(" + i + ")'>Delete</button></td>" +
        "</tr>";
    }
    document.getElementById("petTableBody").innerHTML = rowsHTML;
}  

function registerPet() {
    let nameValue = document.getElementById("inputName").value;
    let ageValue = document.getElementById("inputAge").value;
    let breedValue = document.getElementById("inputBreed").value;
    let genderValue = document.getElementById("inputGender").value;
    let serviceValue = document.getElementById("inputService").value;
    
    let newPet = new Pet(nameValue, ageValue, breedValue, genderValue, serviceValue);
    petsList.push(newPet);
    displayPetsTable();
    resetForm();
}

function deletePet(targetIndex) {
    petsList.splice(targetIndex, 1);
    displayPetsTable();
}

function resetForm() {
    document.getElementById("inputName").value = "";
    document.getElementById("inputAge").value = "";
    document.getElementById("inputBreed").value = "";
    document.getElementById("inputGender").value = "";
    document.getElementById("inputService").value = "";
}
displayPetsTable();