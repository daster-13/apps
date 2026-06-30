const DEFAULT = 0
let counter = DEFAULT

window.addEventListener('DOMContentLoaded', function(){
    document.querySelector('#btnDecr').addEventListener('click', () => onDecreaseClicked())
    document.querySelector('#btnReset').addEventListener('click', () =>
    onResetClicked())
    document.querySelector('#btnIncr').addEventListener('click', () =>
    onIncreasedClicked())
    render()
})


// Controllers
function onDecreaseClicked(){
    //Validation
    decreaseCounter()
}

function onResetClicked(){
    //Validation
    resetCounter()
}

function onIncreasedClicked(){
    //Validation
    increaseCounter()
}

//Model
function decreaseCounter(){
   if (counter > -10) {
        counter--;
        render();
    } else {
        console.warn("Το κατώτατο όριο είναι (-10)!");
    }
    // counter--;
    // render()
}

function resetCounter(){
    counter = DEFAULT
    render()
}

function increaseCounter(){
     if( counter < 10){
        counter++;
        render();
    } else{
        console.warn('Το μέγιστο όριο είναι το 10!')
    }
    // counter++;
    // render()
}

//View
function render(){
    console.log("H render() ektelesthke!Νέα τιμη counter: " + counter);
    const counterEl = document.querySelector('#counter')
    counterEl.textContent = counter
    styleCounter(counterEl)
}

function styleCounter(counterEl){
    counterEl.classList.remove('color-green', 'color-red', 'color-black')

    if(counter ===  10) {
        counterEl.classList.add('color-blue')
    } else {
        counterEl.classList.add(counter > 0 ? 'color-green' : counter < 0 ?
        'color-red': 'color-black')
    }
    
    
}


