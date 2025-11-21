function gerar() {
    let num = document.getElementById('num')
    let tab = document.getElementById('tab')
    if (num.value == '') {
        alert('Digite um número')
    } else {
        let n = Number(num.value)
        let c = 1
        tab.innerHTML = ''
        while (c <= 10) {
            let item = document.createElement('option')
            item.text = `${n} x ${c} = ${n*c}`
            tab.appendChild(item)
            item.value = `tab${c}`
            c++
        }
        } 
    }
