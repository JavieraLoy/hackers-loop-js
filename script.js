//Parte A: Las Funciones Asíncronas (Promesas)
const conectarAlServidor= ()=> new Promise((resolve)=>{
    setTimeout(() => {
        resolve("Conexión establecida con el servidor Proxy...");
    }, 2000);

});

const bypasearFirewall= ()=> new Promise((resolve,reject)=>{
    const posibleFalla= (Math.random() > 0.2);
    setTimeout(() => {
        if(posibleFalla){
            resolve("Firewall vulnerado. Acceso a puertos logrado.");
        }else{
            reject("ERROR: Firewall detectó la intrusión. IP Bloqueada.");
        }   
    }, 3000);
});

const inyectarPayload= ()=> new Promise((resolve,reject)=>{
    const posibleError= (Math.random() > 0.3);
    setTimeout(() => {
        if(posibleError){
            resolve("Payload inyectado. Obteniendo privilegios de Admin...");
        }else{
            reject("ERROR: Antivirus detectó el Payload.");
        } 
    }, 2000);

});

const descargarActivos= () => new Promise((resolve,reject)=>{
    const probaFallo= (Math.random() > 0.4);
    setTimeout(() => {
        if(probaFallo){
            resolve("¡ÉXITO! Datos confidenciales descargados.");
        }else{
            reject("ERROR: Conexión interrumpida durante la descarga.");
        }  
    }, 4000);
});

//Parte B: El Flujo Principal (DOM y Encadenamiento)
const overlay= document.getElementById("overlay");
const botonHack= document.getElementById("btnHack");
const listaLogs= document.getElementById("logList");

function mostrarOverlay(mostrar) {
    overlay.classList.toggle('d-none', !mostrar);
    overlay.classList.toggle('d-flex', mostrar);
}

botonHack.addEventListener("click",()=>{
    listaLogs.textContent= "";
    mostrarOverlay(true);
    conectarAlServidor() 
    .then((msg) => {
        agregarLog(msg);
        return bypasearFirewall(); 
    })
    .then((msg) => {
        agregarLog(msg);
        return inyectarPayload(); 
    })
    .then((msg) => {
        agregarLog(msg);
        return descargarActivos(); 
    })
    .then((msg) => {
        agregarLog(msg); 
    })
    .catch((error) => {
        const li = document.createElement("li");
        li.textContent = error;
        li.classList.add("log-error"); 
        listaLogs.appendChild(li);
    })
    .finally(() => {
        mostrarOverlay(false);
    });

});
function agregarLog(mensaje) {
    const li = document.createElement("li");
    li.textContent = mensaje;
    listaLogs.appendChild(li);
}




