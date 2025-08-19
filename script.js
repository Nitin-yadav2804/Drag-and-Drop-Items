const objects = document.querySelectorAll('.object');
objects.forEach(object => {
    object.addEventListener('dragstart', (event) => {
        window.draggedObject = event.target;
    });
});
const container = document.querySelectorAll('.container');

container.forEach(container => {
    container.addEventListener('drop', (event) => {
        event.preventDefault(); // prevent default behavior
    });
    container.addEventListener('dragover', (event) => {
        container.appendChild(draggedObject);
    });
});

const allObjects = document.getElementById('allObjects');
objects.forEach(object => {
    object.addEventListener('dblclick', (event) => {
        console.log('double clicked'); 
        allObjects.appendChild(event.target);
        console.log(event.target);
    });
});
