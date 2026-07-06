/* Universidad Corporativa - Framework v1.0 */

document.addEventListener("DOMContentLoaded", () => {
    iniciarLoader();
    iniciarReloj();
    iniciarMenu();
    iniciarHeaderPremium();
    cargarModulo("home");
});

function iniciarLoader(){
    const loader=document.getElementById("loader");
    if(!loader) return;
    setTimeout(()=>{
        loader.style.opacity="0";
        loader.style.transition=".5s";
        setTimeout(()=>loader.remove(),500);
    },1000);
}

function iniciarReloj(){
    const reloj=document.getElementById("hora");
    if(!reloj) return;
    const actualizar=()=>reloj.textContent=new Date().toLocaleTimeString("es-PE");
    actualizar();
    setInterval(actualizar,1000);
}

function iniciarMenu(){
    const items=document.querySelectorAll("#sidebar li");
    items.forEach(item=>{
        item.addEventListener("click",()=>{
            items.forEach(i=>i.classList.remove("active"));
            item.classList.add("active");
            if(item.dataset.module) cargarModulo(item.dataset.module);
        });
    });

    const menu=document.getElementById("menu-toggle");
    const sidebar=document.getElementById("sidebar");
    if(menu && sidebar){
        menu.addEventListener("click",()=>sidebar.classList.toggle("open"));
    }

    const dark=document.getElementById("dark-toggle");
    if(dark){
        dark.addEventListener("click",()=>document.body.classList.toggle("dark"));
    }
}

function iniciarHeaderPremium(){
    const bell=document.getElementById("notification-toggle");
    const panel=document.getElementById("notification-panel");
    if(bell && panel){
        bell.addEventListener("click",()=>panel.classList.toggle("show"));
    }

    const profile=document.getElementById("user-profile");
    const menu=document.getElementById("user-menu");
    if(profile && menu){
        profile.addEventListener("click",()=>menu.classList.toggle("show"));
    }

    const search=document.getElementById("global-search");
    if(search){
        search.addEventListener("input",e=>console.log("Buscar:",e.target.value));
    }
}

async function cargarModulo(nombre){
    const contenedor=document.getElementById("content");
    if(!contenedor) return;
    contenedor.innerHTML="<h2>Cargando módulo...</h2>";
    try{
        const respuesta=await fetch("modules/"+nombre+".html");
        if(!respuesta.ok) throw new Error();
        contenedor.innerHTML=await respuesta.text();
        animarContadores();
        animarBarras();
    }catch{
        contenedor.innerHTML="<h2>No se pudo cargar el módulo.</h2>";
    }
}

function animarContadores(){
    document.querySelectorAll(".counter").forEach(el=>{
        const objetivo=parseInt(el.dataset.target||0);
        let actual=0;
        const paso=Math.max(1,Math.ceil(objetivo/50));
        const t=setInterval(()=>{
            actual+=paso;
            if(actual>=objetivo){actual=objetivo;clearInterval(t);}
            el.textContent=actual;
        },20);
    });
}

function animarBarras(){
    document.querySelectorAll(".progress-bar").forEach(bar=>{
        requestAnimationFrame(()=>{
            bar.style.width=bar.dataset.width||"75%";
        });
    });
}
