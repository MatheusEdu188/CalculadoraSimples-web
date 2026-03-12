const btnNumero = document.querySelectorAll('.btn-numero');
const display = document.getElementById("calculo");
const apagar = document.getElementById("apagar-display");

const btnOp = document.querySelectorAll(".btn-op");

let calculo = "";


btnNumero.forEach(btnNum => {
    btnNum.addEventListener("click", ()=>{
        let valor = btnNum.dataset.value;

        
        calculo += valor;
        display.value = calculo;
        
        console.log(calculo);
        
    })
})


btnOp.forEach(btn=>{
    btn.addEventListener("click", ()=>{
        let valor = btn.dataset.value;

        if(valor === '='){
            calculo = eval(calculo).toString();
            display.value = calculo;
            console.log(calculo);
        }else{
            calculo += valor;
            display.value = calculo;
        }
        
        
    })
})


apagar.addEventListener("click", ()=>{
    calculo = "";
    display.value = calculo;
})



