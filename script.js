document.getElementById('btnConverter').addEventListener('click', () => {
    const input = document.getElementById('temperatura').value.trim()

    if(!input) {
        alert ("Valor Inválido!")
     return
    }
    
    const valorUser = Number(input)
    const resultado = document.getElementById('resultado')

    const Fahrenheit = (valorUser * 1.8) + 32
    const Kelvin = valorUser + 273
    
    const paragrafo = document.createElement('p')
    paragrafo.innerHTML = `
            Celsius: ${valorUser}°C <br>
            Fahrenheit: ${Fahrenheit}°F <br>
            Kelvin: ${Kelvin}°K <br>`


    if(valorUser < 0) {
        paragrafo.innerHTML += `🥶 Muito frio`
        
    }

   else if (valorUser >= 0 && valorUser <= 20) {

        paragrafo.innerHTML += `❄️ Frio`
        
    }
   else if (valorUser >=21 && valorUser <= 30) {
        
        paragrafo.innerHTML += `😊 Agradável`
    } 
    else {
       
        paragrafo.innerHTML += `🔥 Muito quente`
    }       

    document.getElementById('temperatura').value = ""
    resultado.innerHTML = ""
    resultado.appendChild(paragrafo)
   


})