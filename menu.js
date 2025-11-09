let btnmenu = document.getElementById('btn-menu')

let menu = document.getElementById('menu-mobile')

let overlay = document.getElementById('overlay-menu')

btnmenu.addEventListener('click', () =>{
        menu.classList.add('abrir-menu')
})

menu.addEventListener('click', () =>{
        menu.classList.remove('abrir-menu')
})

overlay.addEventListener('click', () =>{
        menu.classList.remove('abrir-menu')
})

function telefone_mask() {

        let telefone = document.getElementById("telefone")
    
        telefone.addEventListener("input", () => {
            let TELEFONE = document.getElementById("telefone").value
            TELEFONE = TELEFONE.slice(0, 15)
            document.getElementById("telefone").value = TELEFONE
            if (TELEFONE[0] != "(") {
                if (TELEFONE[0] != undefined) {
                    document.getElementById("telefone").value = "(" + TELEFONE[0];
                }
            }
    
        })
    
        telefone.addEventListener("input", () => {
            let TELEFONE = document.getElementById("telefone").value
            TELEFONE = TELEFONE.slice(0, 15)
            document.getElementById("telefone").value = TELEFONE
            if (TELEFONE[3] != ")") {
                if (TELEFONE[3] != undefined) {
                    document.getElementById("telefone").value = TELEFONE.slice(0, 3) + ")" + TELEFONE[3];
                }
            }
    
        })
    
        telefone.addEventListener("input", () => {
            let TELEFONE = document.getElementById("telefone").value
            TELEFONE = TELEFONE.slice(0, 15)
            document.getElementById("telefone").value = TELEFONE
            if (TELEFONE[4] != " ") {
                if (TELEFONE[4] != undefined) {
                    document.getElementById("telefone").value = TELEFONE.slice(0, 4) + " " + TELEFONE[4];
                }
            }
    
        })
    
        telefone.addEventListener("input", () => {
            let TELEFONE = document.getElementById("telefone").value
            TELEFONE = TELEFONE.slice(0, 15)
            document.getElementById("telefone").value = TELEFONE
            if (TELEFONE[10] != "-") {
                if (TELEFONE[10] != undefined) {
                    document.getElementById("telefone").value = TELEFONE.slice(0, 10) + "-" + TELEFONE[10];
                }
            }
    
        })
    
    
    }

    document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('darkToggle');
    const sun = document.getElementById('sunIcon');
    const moon = document.getElementById('moonIcon');
    const logoImg = document.querySelector('.logo img'); 
    const logoFooter = document.querySelector('.logo-footer img'); 
    let animating = false;
    let isDark = false;

    btn.addEventListener('click', () => {
        if (animating) return;
        animating = true;

        const current = isDark ? moon : sun;
        const next = isDark ? sun : moon;

        current.style.transform = 'translate(-50%,-50%) rotate(180deg)';
        current.style.transition = 'transform 1s ease';

        setTimeout(() => {
            next.style.transition = 'none';
            next.style.transform = 'translate(-240%,-240%) rotate(180deg)';
            next.style.opacity = '1';
            current.style.opacity = '0';

            document.body.classList.toggle('dark-mode');
            isDark = !isDark;

            next.style.transition = 'transform 1s ease';
            next.style.transform = 'translate(-50%,-50%) rotate(360deg)';

            if (isDark) {
                logoImg.src = 'gaymex.png';
            } else {
                logoImg.src = 'logobe.png';
            }

            if (isDark) {
                logoFooter.src = 'gaymex.png';
            } else {
                logoFooter.src = 'logobe.png';
            }

            setTimeout(() => {
                next.style.transform = 'translate(-50%,-50%) rotate(0)';
                animating = false;
            }, 260);
        }, 260);
    });
});


const check = document.getElementById("check");
check.addEventListener("change", () =>
    document.body.classList.toggle("darkzin", check.checked)
);